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
    }
});
