# Gestão de Pessoas: especificação e guia de desenvolvimento

## 1. Objetivo

Aplicação web com cadastro e login de usuários. Depois de entrar, o usuário cadastra, consulta, edita e exclui pessoas, e pode exportar a lista. Cada pessoa tem ID, nome, CPF, telefone, e-mail, data de nascimento e sexo.

## 2. Funcionalidades

**Conta**
- Criar conta com nome, e-mail e senha (mínimo de 6 caracteres).
- Confirmação do e-mail

**Pessoas**
- Cadastrar uma pessoa com nome, CPF, telefone, e-mail, nascimento e sexo.
- Editar uma pessoa em uma janela própria (`<dialog>`).
- Excluir uma pessoa, com pedido de confirmação.
- A lista mostra CPF e telefone formatados e calcula a idade a partir do nascimento.

**Busca e filtros**
- Busca por nome, CPF, telefone ou e-mail. CPF e telefone só entram na busca quando o termo digitado é um número.
- Filtros de idade mínima, idade máxima e sexo, combinados com a busca.
- Botão para limpar todos os filtros.

**Exportação** (menu "Exportar" no cabeçalho)
- **PDF:** abre a impressão do navegador com a lista de pessoas, sem formulários e sem botões. Escolha "Salvar como PDF".
- **Excel:** baixa o arquivo `pessoas.csv` (separador `;`, abre direto no Excel). Exporta o que está na tela, respeitando a busca e os filtros.

## 3. Tecnologias

| Camada    | Tecnologia |
|---|---|
| Interface | HTML, CSS, JavaScript (sem framework) |
| Banco e autenticação | Supabase |
| Versionamento | Git e GitHub |
| Hospedagem | Vercel |

## 4. Estrutura do projeto

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Páginas e formulários: tela inicial (criar conta e entrar), área de pessoas e janela de edição |
| `css/style.css` | Estilos, incluindo a versão para impressão (PDF) e a adaptação para celular |
| `js/app.js` | Toda a lógica: autenticação, CRUD de pessoas, busca, filtros e exportação |
| `readme.md` | Esta documentação (especificação) |
| `roteiro-de-testes.md` | Roteiro de testes manuais, para verificar a especificação |

## 5. Decisões de projeto

- **Acesso por usuário:** cada pessoa cadastrada pertence ao usuário que a criou. A coluna `user_id` guarda esse dono e recebe automaticamente o id de quem está logado (`auth.uid()`).
- **CPF único:** o banco recusa dois registros com o mesmo CPF.
- **Campos obrigatórios:** todos, exceto `id` e `user_id`, que são preenchidos pelo sistema.
- **Dados sensíveis:** o CPF fica marcado como sensível no painel, para não aparecer em texto aberto na grade.
- **Confirmação de e-mail:** ativada no Supabase, para que cada conta seja validada antes do primeiro acesso.

## 6. Dados

Tabela `pessoas`, com as colunas que o sistema usa:

| Coluna | Descrição |
|---|---|
| `id` | Identificador, gerado pelo banco |
| `nome` | Nome da pessoa |
| `cpf` | CPF (único) |
| `telefone` | Telefone |
| `email` | E-mail da pessoa |
| `data_nascimento` | Data de nascimento; a idade é calculada na tela |
| `sexo` | `Masculino` ou `Feminino` |
| `user_id` | Dono do registro, preenchido com `auth.uid()` |

## 7. Regras de acesso (RLS)

RLS ativado na tabela `pessoas`. Quatro políticas, todas aplicadas ao papel `authenticated`:

| Política | Operação | Regra |
|---|---|---|
| Usuario ve apenas suas pessoas | SELECT | `auth.uid() = user_id` |
| Usuario cadastra apenas em seu nome | INSERT | `auth.uid() = user_id` (WITH CHECK) |
| Usuario edita apenas suas pessoas | UPDATE | `auth.uid() = user_id` (USING e WITH CHECK) |
| Usuario exclui apenas suas pessoas | DELETE | `auth.uid() = user_id` |

Em resumo: um usuário só enxerga, cria, altera e apaga linhas em que o `user_id` é o dele.

## 8. Fluxo do usuário

1. Cria conta com nome, e-mail e senha
2. Confirma o e-mail pelo link recebido
3. Faz login (ou entra sozinho ao confirmar o e-mail)
4. Cadastra, busca, filtra, edita ou exclui pessoas
5. Vê a lista de pessoas que cadastrou
6. Exporta a lista em PDF ou Excel
7. Sai da conta
