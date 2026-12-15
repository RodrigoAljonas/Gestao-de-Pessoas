const SUPABASE_URL = 'https://hwehrvaknwzttuideseh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_NVOGx0XR7TGiYoO5GETuOQ_Mve2foWD';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Seção: aguarda a confirmação do e-mail
let emailAguardado = null;

function aguardarConfirmacao(email) {
    emailAguardado = email;

    verificacaoConfirmacao = setInterval(async () => {
        const { data } = await supabaseClient.auth.getSession();

        if (data.session && data.session.user.email === emailAguardado) {
            clearInterval(verificacaoConfirmacao);
            mostrarAreaPessoas();
        }
    }, 3000);
}

    //Mostrar Saudacao
async function mostrarSaudacao() {
    const { data } = await supabaseClient.auth.getUser();
    const nome = data.user?.user_metadata?.nome;

    if (nome) {
        const saudacao = document.getElementById('saudacao');
        saudacao.textContent = `Olá, ${nome}`;
        saudacao.style.display = 'block';
    }
}

// Mostrar a Area de pessoas
function mostrarAreaPessoas() {
    document.getElementById('area-cadastro').style.display = 'none';
    document.getElementById('area-login').style.display = 'none';
    document.getElementById('botao-sair').style.display = 'inline-block';
    document.getElementById('menu-exportar').style.display = 'block';
    areaPessoas.style.display = 'block';
    mostrarSaudacao();
    carregarPessoas();
}


//logout
document.getElementById('botao-sair').addEventListener('click', async () => {
    await supabaseClient.auth.signOut();

    document.getElementById('menu-exportar').style.display = 'none';
    todasPessoas = [];
    pessoasExibidas = [];
    listaPessoas.innerHTML = '';

    document.getElementById('area-pessoas').style.display = 'none';
    document.getElementById('saudacao').style.display = 'none';
    document.getElementById('area-cadastro').style.display = 'block';
    document.getElementById('area-login').style.display = 'block';
    document.getElementById('botao-sair').style.display = 'none';
    mensagem.textContent = 'Você saiu da conta';
});

// Seção: cadastro de usuários
const formCadastro = document.getElementById('form-cadastro');  
const mensagem = document.getElementById('mensagem');

formCadastro.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    await supabaseClient.auth.signOut();

    const email = document.getElementById('cadastro-email').value;
    const senha = document.getElementById('cadastro-senha').value;
    const nome = document.getElementById('cadastro-nome').value;

    const { error } = await supabaseClient.auth.signUp({
        email: email,
        password: senha,
        options: {
            data: { nome: nome }
        }
    });
    

    if (error) {
        mensagem.textContent = 'Erro ao cadastrar: ' + error.message;
    } else {
        mensagem.textContent = 'Conta criada! Confirme seu e-mail antes de entrar.';
        aguardarConfirmacao(email);
    }
});

// Seção: login de usuários
const formLogin = document.getElementById('form-login');

formLogin.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const email = document.getElementById('login-email').value;
    const senha = document.getElementById('login-senha').value;

    const { error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: senha
    });

    if (error) {
        mensagem.textContent = 'Erro ao entrar: ' + error.message;
    } else {
        mensagem.textContent = 'Login realizado com sucesso';
        mostrarAreaPessoas();
    }
});

// Seção: consulta de pessoas
const areaPessoas = document.getElementById('area-pessoas');
const listaPessoas = document.getElementById('lista-pessoas');
let todasPessoas = [];
let pessoasExibidas = [];

async function carregarPessoas() {
    const { data, error } = await supabaseClient
        .from('pessoas')
        .select('*')
        .order('nome');

    if (error) {
        mensagem.textContent = 'Erro ao carregar pessoas: ' + error.message;
        return;
    }

    todasPessoas = data;
    renderizarPessoas(data);
}

function renderizarPessoas(pessoas) {
    listaPessoas.innerHTML = '';
    pessoasExibidas = pessoas;

    pessoas.forEach((pessoa) => {
        listaPessoas.innerHTML += `
      <tr>
        <td data-label="ID">${pessoa.id}</td>
        <td data-label="Nome">${pessoa.nome}</td>
        <td data-label="CPF">${formatarCpf(pessoa.cpf)}</td>
        <td data-label="Telefone">${formatarTelefone(pessoa.telefone)}</td>
        <td data-label="Nascimento">${formatarData(pessoa.data_nascimento)}</td>
        <td data-label="Idade">${calcularIdade(pessoa.data_nascimento)}</td>
        <td data-label="Sexo">${pessoa.sexo}</td>
        <td data-label="Email">${pessoa.email}</td>
        <td data-label="Ações">
            <button onclick="preencherEdicao(${pessoa.id})">Editar</button>
            <button onclick="excluirPessoa(${pessoa.id})">Excluir</button>
        </td>
      </tr>
    `;
    });
}

// Seção: busca e filtros de pessoas
function aplicarFiltros() {
    const termo = document.getElementById('busca-pessoa').value.toLowerCase();
    // CPF e telefone só entram na busca se o termo for um número (com ou sem pontuação)
    const termoNumerico = /^[\d\s.()+-]+$/.test(termo) ? somenteNumeros(termo) : '';
    const idadeMin = document.getElementById('filtro-idade-min').value;
    const idadeMax = document.getElementById('filtro-idade-max').value;
    const sexo = document.getElementById('filtro-sexo').value;

    const filtradas = todasPessoas.filter((pessoa) => {
        const idade = calcularIdade(pessoa.data_nascimento);

        const bateBusca =
            pessoa.nome.toLowerCase().includes(termo) ||
            (termoNumerico !== '' && somenteNumeros(pessoa.cpf).includes(termoNumerico)) ||
            (termoNumerico !== '' && somenteNumeros(pessoa.telefone).includes(termoNumerico)) ||
            pessoa.email.toLowerCase().includes(termo);

        const bateIdadeMin = idadeMin === '' || idade >= Number(idadeMin);
        const bateIdadeMax = idadeMax === '' || idade <= Number(idadeMax);
        const bateSexo = sexo === '' || pessoa.sexo === sexo;

        return bateBusca && bateIdadeMin && bateIdadeMax && bateSexo;
    });

    renderizarPessoas(filtradas);
}

document.getElementById('busca-pessoa').addEventListener('input', aplicarFiltros);
document.getElementById('filtro-idade-min').addEventListener('input', aplicarFiltros);
document.getElementById('filtro-idade-max').addEventListener('input', aplicarFiltros);
document.getElementById('filtro-sexo').addEventListener('change', aplicarFiltros);

document.getElementById('botao-limpar-filtros').addEventListener('click', () => {
    document.getElementById('busca-pessoa').value = '';
    document.getElementById('filtro-idade-min').value = '';
    document.getElementById('filtro-idade-max').value = '';
    document.getElementById('filtro-sexo').value = '';
    renderizarPessoas(todasPessoas);
});

// Seção: data de nascimento não pode ser futura
function dataDeHoje() {
    const agora = new Date();
    agora.setMinutes(agora.getMinutes() - agora.getTimezoneOffset());
    return agora.toISOString().slice(0, 10);
}

function limitarNascimento() {
    const hoje = dataDeHoje();
    document.getElementById('pessoa-nascimento').max = hoje;
    document.getElementById('editar-nascimento').max = hoje;
}

function nascimentoFuturo(valor) {
    if (valor > dataDeHoje()) {
        mensagem.textContent = 'A data de nascimento não pode ser no futuro';
        return true;
    }
    return false;
}

limitarNascimento();

// Seção: cadastro de pessoas
const formPessoa = document.getElementById('form-pessoa');

formPessoa.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    if (nascimentoFuturo(document.getElementById('pessoa-nascimento').value)) return;

    const dados = {
        nome: document.getElementById('pessoa-nome').value,
        cpf: document.getElementById('pessoa-cpf').value,
        telefone: document.getElementById('pessoa-telefone').value,
        email: document.getElementById('pessoa-email').value,
        data_nascimento: document.getElementById('pessoa-nascimento').value,
        sexo: document.getElementById('pessoa-sexo').value
    };

    const { error } = await supabaseClient
        .from('pessoas')
        .insert(dados);

    if (error) {
        mensagem.textContent = 'Erro ao cadastrar: ' + error.message;
    } else {
        mensagem.textContent = 'Pessoa cadastrada com sucesso';
        evento.target.reset();
        carregarPessoas();
    }
});

// Seção: edição de pessoas em janela modal
async function preencherEdicao(id) {
    const { data, error } = await supabaseClient
        .from('pessoas')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        mensagem.textContent = 'Erro ao buscar pessoa: ' + error.message;
        return;
    }

    document.getElementById('editar-id').value = data.id;
    document.getElementById('editar-nome').value = data.nome;
    document.getElementById('editar-cpf').value = data.cpf;
    document.getElementById('editar-telefone').value = data.telefone;
    document.getElementById('editar-email').value = data.email;
    document.getElementById('editar-nascimento').value = data.data_nascimento;
    document.getElementById('editar-sexo').value = data.sexo;

    limitarNascimento();
    document.getElementById('modal-editar').showModal();
}

document.getElementById('form-editar').addEventListener('submit', async (evento) => {
    evento.preventDefault();

    if (nascimentoFuturo(document.getElementById('editar-nascimento').value)) return;

    const id = document.getElementById('editar-id').value;
    const dados = {
        nome: document.getElementById('editar-nome').value,
        cpf: document.getElementById('editar-cpf').value,
        telefone: document.getElementById('editar-telefone').value,
        email: document.getElementById('editar-email').value,
        data_nascimento: document.getElementById('editar-nascimento').value,
        sexo: document.getElementById('editar-sexo').value
    };

    const { error } = await supabaseClient
        .from('pessoas')
        .update(dados)
        .eq('id', id);

    if (error) {
        mensagem.textContent = 'Erro ao salvar: ' + error.message;
    } else {
        mensagem.textContent = 'Alterações salvas com sucesso';
        document.getElementById('modal-editar').close();
        carregarPessoas();
    }
});

document.getElementById('botao-cancelar-modal').addEventListener('click', () => {
    document.getElementById('modal-editar').close();
});

// Seção: exclusão de pessoas
async function excluirPessoa(id) {
    const confirmar = confirm('Tem certeza que deseja excluir esta pessoa?');
    if (!confirmar) {
        return;
    }

    const { error } = await supabaseClient
        .from('pessoas')
        .delete()
        .eq('id', id);

    if (error) {
        mensagem.textContent = 'Erro ao excluir: ' + error.message;
    } else {
        mensagem.textContent = 'Pessoa excluída com sucesso';
        carregarPessoas();
    }
}

// Seção: formatação de CPF, telefone, data e idade
function somenteNumeros(texto) {
    return texto.replace(/\D/g, '');
}

function formatarCpf(cpf) {
    const n = somenteNumeros(cpf);
    if (n.length !== 11) return cpf;
    return n.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

function formatarTelefone(telefone) {
    const n = somenteNumeros(telefone);
    if (n.length === 11) return n.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    if (n.length === 10) return n.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    return telefone;
}

function formatarData(data) {
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
}

function calcularIdade(dataNascimento) {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);

    let idade = hoje.getFullYear() - nascimento.getFullYear();

    const aindaNaoFezAniversario =
        hoje.getMonth() < nascimento.getMonth() ||
        (hoje.getMonth() === nascimento.getMonth() && hoje.getDate() < nascimento.getDate());

    if (aindaNaoFezAniversario) {
        idade--;
    }

    return idade;
}

//Exportar PDF
document.getElementById('botao-exportar-pdf').addEventListener('click', () => {
    window.print();
});



// Seção: exportação para Excel (CSV)
function exportarExcel() {
    const cabecalho = ['ID', 'Nome', 'CPF', 'Telefone', 'Nascimento', 'Idade', 'Sexo', 'Email'];

    const linhas = pessoasExibidas.map((pessoa) => [
        pessoa.id,
        pessoa.nome,
        formatarCpf(pessoa.cpf),
        formatarTelefone(pessoa.telefone),
        formatarData(pessoa.data_nascimento),
        calcularIdade(pessoa.data_nascimento),
        pessoa.sexo,
        pessoa.email
    ]);

    const conteudo = [cabecalho, ...linhas]
        .map((linha) => linha.map((campo) => `"${String(campo).replace(/"/g, '""')}"`).join(';'))
        .join('\r\n');

    const blob = new Blob(['\uFEFF' + conteudo], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'pessoas.csv';
    link.click();

    URL.revokeObjectURL(url);
}

document.getElementById('botao-exportar-excel').addEventListener('click', exportarExcel);