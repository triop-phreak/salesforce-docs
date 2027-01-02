---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5498c548d62e86ce54bac9573c3a52b95f5583d3be41dbbab428954ff509cdb
title: MonetDB
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_monetdb.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_monetdb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13ac94300db71306ecce370b9b2935f148c9562c40682bbebfdba2acf6465b01
description: Connect Tableau to a MonetDB database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# MonetDB

Este artigo descreve como conectar o Tableau a um banco de dados do MonetDB e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Nome do servidor que hospeda o banco de dados ao qual deseja se conectar
- Nome do banco de dados
- Nome de usuário e senha
- (Opcional) Instrução de SQL Inicial para execução sempre que o Tableau se conecta

Use este conector com o Tableau Desktop em um computador com Windows.

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione MonetDB. Para obter uma lista completa de conexões de dados, selecione Mais em A um servidor. Em seguida, execute estes procedimentos:

1. Insira o nome do servidor que hospeda o banco de dados e o nome do banco de dados ao qual você deseja se conectar.
2. Insira o nome de usuário e a senha.
3. (Opcional) Selecione SQL inicial para especificar um comando SQL a ser executado no início de cada conexão quando você abre a pasta de trabalho, atualiza uma extração, faz logon no Tableau Server ou publica no Tableau Server. Para obter mais informações, consulte [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm).
4. Selecione Fazer logon.
    
    Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.

3. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Na lista suspensa Esquema, selecione um esquema.
    3. Em Tabela, selecione uma tabela ou use a caixa de texto para procurar uma tabela pelo nome.
    4. Arraste uma tabela para a tela e selecione a guia da planilha para iniciar sua análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.