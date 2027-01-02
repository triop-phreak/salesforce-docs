---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c3cbb504dda7f95a313d1b641a1eeb682804ab7f0384b85b3c4bd5725102050
title: Amazon Athena
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_amazonathena.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_amazonathena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b0736b6f132864a4703b586c1415f11c90b182ca60c0a05ce1c4e787eefe71b
description: Connect Tableau to Amazon Athena data and set up the data source, including OAuth options.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Amazon Athena

Este artigo descreve como conectar o Tableau aos dados do Amazon Athena e como configurar a fonte de dados.Para obter informações sobre como usar o OAuth/OIDC com o Amazon Athena, consulte [Configurar o Amazon Athena IAM OAuth](https://help.tableau.com/current/pro/desktop/pt-br/amazon_athena_idp.htm).

**Observação:** para se conectar ao Amazon Athena, você precisa que as portas 443 (ssl) e 444 estejam abertas.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Nome do servidor que hospeda o banco de dados ao qual deseja se conectar.O formato deve ser o seguinte: athena.\[region (região)\].amazonaws.com.Por exemplo: `athena.us-east-1.amazonaws.com`
- Nome do diretório de preparo S3.Por exemplo, `s3://aws-athena-query-results-123456785678-us-eastexample-2/`
- Chaves de acesso (ID da chave de acesso e chave de acesso secreta) do Amazon Web Services (AWS) .Para obter mais informações, consulte [Chaves de acesso](http://docs.aws.amazon.com/general/latest/gr/aws-sec-cred-types.html#access-keys-and-secret-access-keys) no site da Web do AWS.
- (Opcional) Instrução de SQL Inicial para execução sempre que o Tableau se conecta

> [!TIP]
> 
> **Dica:** para oferecer suporte a vários usuários e grupos de trabalho, você pode adicionar um grupo de trabalho no campo do servidor.Por exemplo: `athena.us-east-1.amazonaws.com:443;Workgroup=Name`

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e em Conectar, selecione Amazon Athena.Para obter uma lista completa de conexões de dados, selecione Mais em A um servidor.Em seguida, execute estes procedimentos:
    
    1. Insira o nome do servidor.
    2. Insira o nome do diretório de teste S3.
    3. Insira a ID da chave de acesso do AWS no campo Nome de usuário.
    4. Insira a chave de acesso secreta do AWS no campo Senha.
    5. (Opcional) Selecione SQL inicial para especificar um comando SQL a ser executado no início de cada conexão quando você abre a pasta de trabalho, atualiza uma extração, faz logon no Tableau Server ou publica no Tableau Server. Para obter mais informações, consulte [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm).
    6. Selecione Fazer logon.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Em **Conexões**, selecione a fonte de dados padrão.
    2. Selecione o catálogo e o banco de dados com o qual deseja trabalhar.
    3. Arraste uma ou mais tabelas até a área de trabalho.
    4. Selecione a guia de planilha para iniciar a sua análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

> [!TIP]
> 
> **Dica**: se você só vê o padrão **Catálogo de dados da AWS** no menu suspenso Catálogo, pode adicionar a linha `MetadataRetrievalMethod=ProxyAPI` para um arquivo athena.properties para contornar o problema.Para obter mais informações, consulte [Personalizar conexões JDBC usando um arquivo de propriedades](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file).

## Personalizar conexões JDBC

O Amazon Athena usa uma conexão JDBC, que pode ser personalizada usando um arquivo de propriedades.Para obter mais informações, consulte [Personalizar conexões JDBC usando um arquivo de propriedades](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file) na Comunidade do Tableau.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.

- [Conecte-se aos dados do S3 com o conector da Amazon Athena no Tableau 10.3](https://www.tableau.com/pt-br/about/blog/2017/5/connect-your-s3-data-amazon-athena-connector-tableau-103-71105) (e posteriores) - Publicação no blog do Tableau com links para os recursos da Amazon Athena.
- [Tableau Desktop falha ao conectar-se ao Amazon Athena por meio do Proxy com código de erro 37CE01A3](https://kb.tableau.com/articles/Issue/Tableau-Desktop-Fails-To-Connect-to-Amazon-Athena-through-Proxy-With-Error-Code-37CE01A3?lang=pt-br) - Artigo da Base de dados de conhecimento do Tableau com etapas para solucionar o problema.

## Outros artigos nesta seção