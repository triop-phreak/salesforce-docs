---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a69e8b41270b5b4f3ad56c91ffaf52cf7e32e701243ae428779f2b548d08115
title: Databricks
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_databricks.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_databricks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3bab5f805bb3fd9a1440f13a06fe37f09883d5b303dfb94b3b12107faba88aa
description: Connect Tableau to a Databricks database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Databricks

Este artigo descreve como conectar o Tableau a um banco de dados do Databricks e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Nome do servidor que hospeda o banco de dados ao qual deseja se conectar
- Caminho HTTP para a fonte de dados
- Método de autenticação:
    - Login do Databricks (recomendado)
    - Token de acesso pessoal
    - Entidade de serviço
- Credenciais de login a serem usadas com o método de autenticação escolhido:
    - Detalhes de login do Databricks (OAuth)
    - Senha do Token de acesso pessoal
    - ID e segredo do cliente da entidade de serviço
- Obtenha detalhes de conexão para um recurso de computação do Databricks.
- (Opcional) Instrução de SQL Inicial para execução sempre que o Tableau se conecta

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e em Conectar, selecione Databricks. Para obter uma lista completa de conexões de dados, selecione Mais, em Para um servidor. Em seguida, execute estes procedimentos:
    
    1. Insira o Nome de host do servidor.
    2. Insira o Caminho HTTP para a fonte de dados.
    3. Selecione o método Autenticação: Login do Databricks (recomendado), Token de acesso pessoal ou Entidade de serviço.
        
        Observação: a autenticação básica usando um nome de usuário e senha do Databricks chegou ao fim em julho de 2024. Para obter mais informações, consulte [Fim da vida útil das senhas gerenciadas pelo Databricks](https://docs.databricks.com/en/security/auth/password-deprecation.html).
    4. Digite as credenciais de logon para o método de autenticação escolhido:
        
        - Para fazer login no Databricks, entre com seu aplicativo OAuth configurado. Para obter mais informações, consulte [Configurar o logon do Databricks no Tableau Server](https://docs.databricks.com/en/integrations/configure-oauth-tableau.html).
        - Para token de acesso pessoal, digite a **Senha** correspondente. (Consulte [Tokens de acesso pessoal](https://docs.databricks.com/aws/en/dev-tools/auth/pat) no site Databricks para obter informações sobre tokens de acesso.)
        - Para a entidade de serviço, forneça uma ID de cliente e um segredo. (Para obter mais informações sobre como gerenciar entidades de serviço do Databricks, consulte [Gerenciar entidades de serviço](https://docs.databricks.com/aws/en/admin/users-groups/manage-service-principals) no site do Databricks.)
    5. (Opcional) Selecione SQL inicial para especificar um comando SQL a ser executado no início de cada conexão quando você abre a pasta de trabalho, atualiza uma extração, faz logon no Tableau Server ou publica no Tableau Server. Para obter mais informações, consulte [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm).
    6. Selecione Fazer logon.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Em Esquema, selecione um esquema ou use a caixa de texto para procurar um esquema pelo nome.
    3. Em Tabela, selecione uma tabela ou use a caixa de texto para procurar uma tabela pelo nome.
    4. Arraste a tabela para a tela e selecione a guia da planilha para iniciar a análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

## Fazer logon em um Mac

Se você usa o Tableau Desktop em um Mac, quando inserir o nome de servidor com o qual se conectar, use um nome de domínio totalmente qualificado, como mydb.test.ourdomain.lan, em vez de um nome de domínio relativo, como mydb ou mydb.test.

Como alternativa, é possível adicionar o domínio à lista de Domínios de Pesquisa no computador Mac para que, quando você se conectar, seja necessário fornecer apenas um nome de servidor. Para atualizar a lista de Domínios de Pesquisa, vá para Preferências do Sistema > Rede > Avançado e depois abra a guia DNS.

## Práticas recomendadas e solução de problemas do Databricks

Para saber mais sobre como otimizar suas pastas de trabalho, conexões e desempenho geral do Tableau, há uma grande variedade de conselhos disponíveis em [Otimizar o desempenho da pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/performance_tips.htm).

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.

- Para obter informações sobre as práticas recomendadas e a solução de problemas ao usar o Tableau com clusters Databricks, consulte [Conectar o Tableau e Databricks](https://docs.databricks.com/user-guide/bi/tableau.html) na documentação do Databricks.