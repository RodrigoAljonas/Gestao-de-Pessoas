# 🧪 Roteiro de testes: Gestão de Pessoas

Roteiro de testes manuais para verificar se o sistema cumpre a especificação do [readme.md](readme.md).

## 📊 Resumo

| Grupo | Testes | Resultado |
|---|:---:|:---:|
| 1. Conta: criar e confirmar | 4 | ✅ 4 OK |
| 2. Entrar e sair | 5 | ✅ 5 OK |
| 3. Cadastrar pessoa | 6 | ✅ 6 OK |
| 4. Editar pessoa | 4 | ✅ 4 OK |
| 5. Excluir pessoa | 3 | ✅ 3 OK |
| 6. Busca e filtros | 9 | ✅ 9 OK |
| 7. Exportação | 2 | ✅ 2 OK |
| 8. Aparência e telas | 4 | ✅ 4 OK |
| **Total** | **37** | **✅ 37 OK** |



## 👥 Dados usados nos testes

Todos fictícios. Foram usadas 4 pessoas para os testes de busca e filtros:

| Nome | CPF | Telefone | Nascimento | Idade | Sexo |
|---|---|---|---|---|---|
| Zeca Teste | 111.111.111-11 | (11) 98765-4321 | 14/03/1990 | 36 | Masculino |
| Bia Teste | 222.222.222-22 | (11) 3333-4444 | 20/06/1985 | 41 | Feminino |
| Carlos Teste | 333.333.333-33 | (11) 95555-6666 | 05/01/2000 | 26 | Masculino |
| Abel Teste | 444.444.444-44 | (11) 94444-3333 | 31/12/1960 | 65 | Masculino |

---

## 1. Conta: criar e confirmar

| # | Teste | Como fazer | Esperado | Obtido | Status |
|---|---|---|---|---|---|
| 1.1 | Criar conta válida | Em "Criar conta", informar nome, e-mail e senha com 6 ou mais caracteres e clicar em "Cadastrar" | "Conta criada! Confirme seu e-mail antes de entrar." | A mensagem apareceu exatamente assim | ✅ OK |
| 1.2 | Confirmar o e-mail | Abrir o link recebido por e-mail, com a aplicação aberta em outra aba | A aplicação entra sozinha e mostra a área de pessoas | Em até 3 segundos a área de pessoas apareceu e a tela inicial sumiu | ✅ OK |
| 1.3 | Senha curta | Criar conta com menos de 6 caracteres na senha | "Erro ao cadastrar: …" e a conta não é criada | "Erro ao cadastrar: Password should be at least 6 characters."; nenhuma conta criada | ✅ OK |
| 1.4 | Campos obrigatórios | Enviar o cadastro sem nome ou sem e-mail | O navegador bloqueia o envio | Nos dois casos o envio foi bloqueado | ✅ OK |

## 2. Entrar e sair

| # | Teste | Como fazer | Esperado | Obtido | Status |
|---|---|---|---|---|---|
| 2.1 | Login válido | Em "Entrar", informar e-mail e senha corretos | "Login realizado com sucesso"; a tela inicial some e surge a área de pessoas | Mensagem exata, área de pessoas visível, tela inicial escondida | ✅ OK |
| 2.2 | Saudação | Observar o topo da área de pessoas | "Olá, " seguido do nome do cadastro | "Olá, Ana Teste" | ✅ OK |
| 2.3 | Senha errada | Entrar com a senha errada | "Erro ao entrar: …" e continua na tela inicial | "Erro ao entrar: Invalid login credentials"; ficou na tela inicial | ✅ OK |
| 2.4 | Botões do cabeçalho | Observar o cabeçalho antes e depois do login | "Exportar" e "Sair" só aparecem depois do login, lado a lado | Escondidos antes; depois, visíveis e na mesma linha | ✅ OK |
| 2.5 | Sair | Clicar em "Sair" | "Você saiu da conta"; a lista some e a tela inicial volta | Mensagem exata; tela inicial de volta; área de pessoas escondida | ✅ OK |

## 3. Cadastrar pessoa

| # | Teste | Como fazer | Esperado | Obtido | Status |
|---|---|---|---|---|---|
| 3.1 | Cadastro válido | Preencher todos os campos e clicar em "Cadastrar pessoa" | "Pessoa cadastrada com sucesso"; formulário limpo; pessoa na lista | Mensagem exata, formulário limpo, pessoa na lista | ✅ OK |
| 3.2 | Formatação | Observar CPF e telefone na lista | `000.000.000-00` e `(00) 00000-0000` | CPF `111.111.111-11`, telefone `(11) 98765-4321`, nascimento `14/03/1990` | ✅ OK |
| 3.3 | Idade | Observar a idade na lista | Idade calculada a partir do nascimento | Nascimento 14/03/1990, em 15/12/2026: idade 36 (esperada 36) | ✅ OK |
| 3.4 | CPF repetido | Cadastrar outra pessoa com o mesmo CPF | "Erro ao cadastrar: …" e o registro não é criado | "Erro ao cadastrar: duplicate key value violates unique constraint …"; a lista continuou com 1 pessoa | ✅ OK |
| 3.5 | Campos obrigatórios | Enviar com um campo em branco | O navegador bloqueia o envio | Sem nome e sem sexo, o envio foi bloqueado | ✅ OK |
| 3.6 | Ordem da lista | Cadastrar pessoas com nomes fora de ordem | Lista em ordem alfabética por nome | Abel, Bia, Carlos, Zeca | ✅ OK |

## 4. Editar pessoa

| # | Teste | Como fazer | Esperado | Obtido | Status |
|---|---|---|---|---|---|
| 4.1 | Abrir a edição | Clicar em "Editar" em uma pessoa | Janela aberta com os dados atuais preenchidos | Janela aberta; nome, CPF, telefone, nascimento e sexo preenchidos | ✅ OK |
| 4.2 | Salvar alteração | Mudar o telefone e clicar em "Salvar alterações" | "Alterações salvas com sucesso"; janela fecha; lista com o novo valor | Mensagem exata; janela fechada; telefone `(11) 90000-0000` na lista | ✅ OK |
| 4.3 | Cancelar | Mudar um campo e clicar em "Cancelar" | A janela fecha e nada muda | Janela fechada; o nome original continuou na lista | ✅ OK |
| 4.4 | CPF repetido na edição | Colocar na pessoa o CPF de outra | "Erro ao salvar: …" e o dado não muda | "Erro ao salvar: duplicate key value violates unique constraint …"; CPF original mantido | ✅ OK |

## 5. Excluir pessoa

| # | Teste | Como fazer | Esperado | Obtido | Status |
|---|---|---|---|---|---|
| 5.1 | Cancelar a exclusão | Clicar em "Excluir" e escolher "Cancelar" | A pessoa continua na lista | A lista continuou com as 4 pessoas | ✅ OK |
| 5.2 | Confirmar a exclusão | Clicar em "Excluir" e confirmar | "Pessoa excluída com sucesso"; a pessoa sai da lista | Mensagem exata; a lista passou de 4 para 3 pessoas | ✅ OK |
| 5.3 | Persistência | Recarregar a lista depois de excluir | A pessoa excluída não volta | A pessoa não voltou; a lista seguiu com 3 | ✅ OK |

## 6. Busca e filtros

| # | Teste | Como fazer | Esperado | Obtido | Status |
|---|---|---|---|---|---|
| 6.1 | Busca por nome | Digitar parte do nome | Só quem tem o texto no nome | "bia" → Bia; "TESTE" (maiúsculas) → as 4 pessoas | ✅ OK |
| 6.2 | Busca por e-mail | Digitar parte de um e-mail | Só quem tem esse e-mail | "zeca@" → Zeca | ✅ OK |
| 6.3 | Busca por CPF | Digitar o CPF com e sem pontos | A pessoa aparece nos dois casos | `111.111.111-11` e `11111111111` → Zeca; parte do CPF `333.333` → Carlos | ✅ OK |
| 6.4 | Busca por telefone | Digitar o telefone com e sem formatação | A pessoa aparece nos dois casos | `(11) 98765-4321` e `11987654321` → Zeca | ✅ OK |
| 6.5 | Sem resultado | Digitar um texto que ninguém tem | "Nenhuma pessoa para mostrar." | 0 pessoas e o aviso exibido | ✅ OK |
| 6.6 | Idade mínima e máxima | Informar mínima, máxima e as duas | Só quem está na faixa | Mín. 40 → Abel e Bia; máx. 30 → Carlos; de 30 a 45 → Bia e Zeca | ✅ OK |
| 6.7 | Filtro de sexo | Escolher "Masculino" e depois "Feminino" | Só quem tem o sexo escolhido | Masculino → Abel, Carlos e Zeca; Feminino → Bia | ✅ OK |
| 6.8 | Filtros combinados | Combinar busca, idade e sexo | Todos os filtros valem ao mesmo tempo | "teste" + mín. 30 + Masculino → Abel e Zeca | ✅ OK |
| 6.9 | Limpar filtros | Clicar em "Limpar filtros" | Campos limpos e lista completa | Campos vazios; as 4 pessoas voltaram | ✅ OK |

> A busca numérica olha CPF **e** telefone: digitar `3333` traz também quem tem esses dígitos no telefone. É o comportamento previsto.

## 7. Exportação

| # | Teste | Como fazer | Esperado | Obtido | Status |
|---|---|---|---|---|---|
| 7.1 | Exportar para Excel | Em "Exportar", clicar em "Excel" | Baixa `pessoas.csv`, com acentos corretos e uma coluna por dado | Arquivo `pessoas.csv` com marca UTF-8 (BOM), separador `;`, 1 linha de cabeçalho e 3 pessoas; colunas ID, Nome, CPF, Telefone, Nascimento, Idade, Sexo e Email | ✅ OK |
| 7.2 | Exportação filtrada | Aplicar um filtro e exportar | O arquivo traz só as pessoas que estão na tela | Com o filtro "Feminino", o arquivo trouxe só a Bia | ✅ OK |

## 8. Aparência e telas

| # | Teste | Como fazer | Esperado | Obtido | Status |
|---|---|---|---|---|---|
| 8.1 | Tela inicial no computador | Abrir a tela inicial em janela larga | Apresentação, cartões "Criar conta" e "Entrar", recursos e "Como começar" | Tudo visível a 1366 px, sem rolagem lateral | ✅ OK |
| 8.2 | Conteúdo some ao entrar | Fazer login | Apresentação, recursos e "Como começar" desaparecem | Os 3 blocos e os cartões de conta ficaram escondidos; voltaram ao sair | ✅ OK |
| 8.3 | Celular | Reduzir a janela até cerca de 375 px | Sem rolagem lateral; campos e botões utilizáveis | Tela inicial e área logada em uma coluna, sem rolagem lateral | ✅ OK |
| 8.4 | Lista no celular | Observar a lista no celular | Cada pessoa em um cartão legível, com "Editar" e "Excluir" | Cartões com rótulos; nome e e-mail compridos quebram linha sem cortar; botões lado a lado | ✅ OK |
