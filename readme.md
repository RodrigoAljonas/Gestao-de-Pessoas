# Gestão de Pessoas: especificação e guia de desenvolvimento

## 1. Objetivo

Aplicação web com cadastro e login de usuários. Depois de entrar, o usuário cadastra, consulta, edita e exclui pessoas. Cada pessoa tem ID, CPF, nome, telefone e e-mail.

## 2. Tecnologias

| Camada | Tecnologia |
|---|---|---|
| Interface | HTML, CSS, JavaScript |
| Banco e autenticação | Supabase |
| Versionamento | Git e GitHub |
| Hospedagem | Vercel |

## 3. Decisões de projeto

- **Acesso por usuário:** cada pessoa cadastrada pertence ao usuário que a criou. A coluna `user_id` guarda esse dono e recebe automaticamente o id de quem está logado (`auth.uid()`).
- **CPF único:** o banco recusa dois registros com o mesmo CPF.
- **Campos obrigatórios:** todos, exceto `id` e `user_id`, que são preenchidos pelo sistema.
- **Dados sensíveis:** o CPF fica marcado como sensível no painel, para não aparecer em texto aberto na grade.
- **Confirmação de e-mail:** ativada no Supabase, para que cada conta seja validada antes do primeiro acesso.

## 4. Regras de acesso (RLS)

RLS ativado na tabela `pessoas`. Quatro políticas, todas aplicadas ao papel `authenticated`:

| Política | Operação | Regra |
|---|---|---|
| Usuario ve apenas suas pessoas | SELECT | `auth.uid() = user_id` |
| Usuario cadastra apenas em seu nome | INSERT | `auth.uid() = user_id` (WITH CHECK) |
| Usuario edita apenas suas pessoas | UPDATE | `auth.uid() = user_id` (USING e WITH CHECK) |
| Usuario exclui apenas suas pessoas | DELETE | `auth.uid() = user_id` |

Em resumo: um usuário só enxerga, cria, altera e apaga linhas em que o `user_id` é o dele.

## 5. Fluxo do usuário

1. Cria conta com e-mail e senha
2. Confirma o e-mail pelo link recebido
3. Faz login
4. Vê a lista de pessoas que cadastrou
5. Cadastra, consulta, edita ou exclui pessoas
