const SUPABASE_URL = 'https://hwehrvaknwzttuideseh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_NVOGx0XR7TGiYoO5GETuOQ_Mve2foWD';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

console.log('Cliente Supabase criado:', supabaseClient);

// Seção: aguarda a confirmação do e-mail
let verificacaoConfirmacao = null;

function aguardarConfirmacao() {
    // A cada 3 segundos, verifica se a sessão apareceu (ou seja, se o e-mail foi confirmado)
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

// Seçao: Cadastro de usuarios
const formCadastro = document.getElementById('form-cadastro');
const mensagem = document.getElementById('mensagem');

formCadastro.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const email = document.getElementById('cadastro-email').value;
    const senha = document.getElementById('cadastro-senha').value;

    // Pede ao Supabase para criar o usuario e aguarda a resposta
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

// Seçao: login de usuarios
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

// Seçao: Consulta de pessoas 
const areaPessoas = document.getElementById('area-pessoas');
const listaPessoas = document.getElementById('lista-pessoas');

async function carregarPessoas() {

    const { data, error } = await supabaseClient
    .from('pessoas')
    .select('*')
    .order('nome');

    if (error) {
        mensagem.textContent = 'Erro ao carregar pessoas' + error.message;
        return
    }

    todasPessoas = data;
    renderizarPessoas(data);
}
// Seção: busca de pessoas
let todasPessoas = [];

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

// Cadastro e ediçao de pessoas
const formPessoa = document.getElementById('form-pessoa');

formPessoa.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const idPessoa = document.getElementById('pessoa-id').value;
    const pessoaNome = document.getElementById('pessoa-nome').value;
    const pessoaCpf = document.getElementById('pessoa-cpf').value;
    const pessoaTelefone = document.getElementById('pessoa-telefone').value;
    const pessoaEmail = document.getElementById('pessoa-email').value;
    const pessoaNascimento = document.getElementById('pessoa-nascimento').value;
    const pessoaSexo = document.getElementById('pessoa-sexo').value;
    // Dados que serao salvos
    const dados = {
        nome: pessoaNome,
        cpf: pessoaCpf,
        telefone: pessoaTelefone,
        email: pessoaEmail,
        data_nascimento: pessoaNascimento,
        sexo: pessoaSexo
    };

    let error;

    if (idPessoa == '') {
        const resposta = await supabaseClient
            .from('pessoas')
            .insert(dados);
        error = resposta.error;
    } else {
         const resposta = await supabaseClient
            .from('pessoas')
            .update(dados)
            .eq('id', idPessoa);
        error = resposta.error;
    }
    
    if (error) {
        mensagem.textContent = 'Erro ao salvar: ' + error.message;
    } else {
        mensagem.textContent = "Dados salvos com sucesso";
        evento.target.reset();
        document.getElementById('pessoa-id').value = '';
        document.getElementById('botao-pessoa').textContent = 'Cadastrar pessoa';
        document.getElementById('botao-cancelar').style.display = 'none';
        mostrarBotaoSalvar(true);
        carregarPessoas();

    }
});

    // Cancela a ediçao e volta ao modo de cadastro
document.getElementById('botao-cancelar').addEventListener('click', () => {
    formPessoa.reset();
    document.getElementById('pessoa-id').value = '';
    document.getElementById('botao-pessoa').textContent = 'Cadastrar pessoa';
    mostrarBotaoSalvar(true);
    document.getElementById('botao-cancelar').style.display = 'none';
});



async function preencherEdicao(id) {
    // Busca só a pessoa com esse id
    const { data, error } = await supabaseClient
        .from('pessoas')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        mensagem.textContent = 'Erro ao buscar pessoa: ' + error.message;
        return;
    }

    // Preenche os campos com os dados atuais
    document.getElementById('pessoa-id').value = data.id;
    document.getElementById('pessoa-nome').value = data.nome;
    document.getElementById('pessoa-cpf').value = data.cpf;
    document.getElementById('pessoa-telefone').value = data.telefone;
    document.getElementById('pessoa-email').value = data.email;
    document.getElementById('pessoa-nascimento').value = data.data_nascimento;
    document.getElementById('pessoa-sexo').value = data.sexo;

    // Modo edição: começa mostrando só o Cancelar
    document.getElementById('botao-pessoa').textContent = 'Salvar alterações';
    mostrarBotaoSalvar(false);
    document.getElementById('botao-cancelar').style.display = 'inline-block';

    // Ao mudar qualquer campo, aparece o Salvar
    document.querySelectorAll('#form-pessoa input, #form-pessoa select').forEach((Campo) => {
        Campo.addEventListener('input', () => mostrarBotaoSalvar(true), { once: true });
        Campo.addEventListener('change', () => mostrarBotaoSalvar(true), { once: true });
    });
}


    //Mostra ou esconde os botoes conforme o modo
function mostrarBotaoSalvar(mostrar) {
    document.getElementById('botao-pessoa').style.display = mostrar ? 'inline-block' : 'none';
}


//  Excluir Pessoas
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
        mensagem.textContent = 'Pessoa excluida com sucesso';
        carregarPessoas();
    }
}

// Formatar CPF e Telefone
function somenteNumeros(texto){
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
