---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0d96fb4d63c7520746dad7d29c4fc144eb8b15b098d50ca8bc37de603a7ce26
title: MarkLogic
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_marklogic.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_marklogic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 655aa525d726469f15c6bdfe25945264457de51973d3437a5f7afb862cbd178b
description: Connect Tableau to a MarkLogic database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# MarkLogic

Este artigo descreve como conectar o Tableau a um banco de dados do MarkLogic e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Nome do servidor que hospeda o banco de dados ao qual deseja se conectar
- Número da porta para o processo do servidor ODBC
- Nome de usuário e senha
- (Opcional) Instrução de SQL Inicial para execução sempre que o Tableau se conecta

Use este conector com o Tableau Desktop em um computador com Windows.

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione MarkLogic. Para obter uma lista completa de conexões de dados, selecione Mais em A um servidor. Em seguida, execute estes procedimentos:
    
    1. Insira o nome do servidor que hospeda o banco de dados ao qual deseja se conectar.
    2. Insira o número da porta para o processo de servidor ODBC do banco de dados ao qual deseja se conectar.
    3. Insira seu nome de usuário e sua senha.
    4. (Opcional) Selecione SQL inicial para especificar um comando SQL a ser executado no início de cada conexão quando você abre a pasta de trabalho, atualiza uma extração, faz logon no Tableau Server ou publica no Tableau Server. Para obter mais informações, consulte [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm).
    5. Selecione Fazer logon.
        
        Se a conexão for bem-sucedida, verifique se o seu nome de usuário e senha estão corretos e se o número da porta identifica corretamente o banco de dados MarkLogic configurado pelo administrador de banco de dados. Se a conexão continuar falhando, seu computador está com dificuldade para localizar o servidor. Entre em contato com o administrador de banco de dados ou de rede.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Na lista suspensa Esquema, selecione um esquema ou use a caixa de texto para procurar um esquema pelo nome.
    3. Em Tabela, selecione uma tabela ou use a caixa de texto para procurar uma tabela pelo nome.
    4. Arraste a tabela para a tela e selecione a guia da planilha para iniciar a análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.

[Dados não estruturados de visualização do Tableau e MarkLogic](https://www.tableau.com/pt-br/about/blog/tableau-and-marklogic) - leia a publicação no blog do Tableau.