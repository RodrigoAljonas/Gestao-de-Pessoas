const SUPABASE_URL = 'https://hwehrvaknwzttuideseh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_NVOGx0XR7TGiYoO5GETuOQ_Mve2foWD';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

console.log('Cliente Supabase criado:', supabaseClient);

// Seção: aguarda a confirmação do e-mail
let verificacaoConfirmacao = null;

function aguardarConfirmacao() {
    verificacaoConfirmacao = setInterval(async () => {
        const { data } = await supabaseClient.auth.getSession();

        if (data.session) {
            clearInterval(verificacaoConfirmacao);
            mostrarAreaPessoas();
        }
    }, 3000);
}

function mostrarAreaPessoas() {
    document.getElementById('area-cadastro').style.display = 'none';
    document.getElementById('area-login').style.display = 'none';
    areaPessoas.style.display = 'block';
    carregarPessoas();
}

// Seção: cadastro de usuários
const formCadastro = document.getElementById('form-cadastro');
const mensagem = document.getElementById('mensagem');

formCadastro.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const email = document.getElementById('cadastro-email').value;
    const senha = document.getElementById('cadastro-senha').value;

    const { error } = await supabaseClient.auth.signUp({
        email: email,
        password: senha
    });

    if (error) {
        mensagem.textContent = 'Erro ao cadastrar: ' + error.message;
    } else {
        mensagem.textContent = 'Conta criada! Confirme seu e-mail antes de entrar.';
        aguardarConfirmacao();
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

// Seção: busca de pessoas
document.getElementById('busca-pessoa').addEventListener('input', (evento) => {
    const termo = evento.target.value.toLowerCase();

    const filtradas = todasPessoas.filter((pessoa) =>
        pessoa.nome.toLowerCase().includes(termo) ||
        somenteNumeros(pessoa.cpf).includes(somenteNumeros(termo)) ||
        somenteNumeros(pessoa.telefone).includes(somenteNumeros(termo)) ||
        pessoa.email.toLowerCase().includes(termo)
    );

    renderizarPessoas(filtradas);
});

// Seção: cadastro de pessoas
const formPessoa = document.getElementById('form-pessoa');

formPessoa.addEventListener('submit', async (evento) => {
    evento.preventDefault();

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

    document.getElementById('modal-editar').showModal();
}

document.getElementById('form-editar').addEventListener('submit', async (evento) => {
    evento.preventDefault();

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