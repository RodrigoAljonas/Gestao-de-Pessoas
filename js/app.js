const SUPABASE_URL = 'https://hwehrvaknwzttuideseh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_NVOGx0XR7TGiYoO5GETuOQ_Mve2foWD';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

console.log('Cliente Supabase criado:', supabaseClient);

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

    // Esconde os Formularios e mostra a Lista de pessoas
    document.getElementById('area-cadastro').style.display = 'none';
    document.getElementById('area-login').style.display = 'none';
    areaPessoas.style.display = 'block';

    carregarPessoas();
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

    // Limpa a tabela para nao duplicar
    listaPessoas.innerHTML = '';

    // Criar uma linha nova na tabela para cada pessoa recebida
    data.forEach((pessoa) => {
        listaPessoas.innerHTML += `
      <tr>
        <td>${pessoa.id}</td>
        <td>${pessoa.nome}</td>
        <td>${pessoa.cpf}</td>
        <td>${pessoa.telefone}</td>
        <td>${pessoa.email}</td>
      </tr>
    `;
    })
}

// Cadastrar uma pessoa

const formPessoa = document.getElementById('form-pessoa');

formPessoa.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const pessoaNome = document.getElementById('pessoa-nome').value;
    const pessoaCpf = document.getElementById('pessoa-cpf').value;
    const pessoaTelefone = document.getElementById('pessoa-telefone').value;
    const pessoaEmail = document.getElementById('pessoa-email').value;

    const { error } = await supabaseClient
        .from('pessoas')
        .insert({
            nome: pessoaNome,
            cpf: pessoaCpf,
            telefone: pessoaTelefone,
            email: pessoaEmail
        });
    
    if (error) {
        mensagem.textContent = 'Erro: já existe uma pessoa cadastrada com este CPF: ' + error.message;
    } else {
        mensagem.textContent = "Pessoa cadastrada com sucesso";
        evento.target.reset();
        carregarPessoas();

    }
});


