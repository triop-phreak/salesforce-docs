---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db56952b2cf942d05b84eb3aafb8b0b03dba9ffcd937396d96308ba6afd8c7d7
title: Amazon Redshift
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_amazonredshift.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_amazonredshift.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7181bd2a8290e4591e9cd631636c45c254f1271eba91900085f73306d8dcea6a
description: Connect Tableau to an Amazon Redshift database and set up the data source, including OAuth.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Amazon Redshift

Este artigo descreve como conectar o Tableau a um banco de dados do Amazon Redshift e configurar a fonte de dados. Para obter instruções sobre como configurar o OAuth com o Amazon Redshift, consulte Configurar o Amazon Redshift IAM OAuth na [Documentação do Tableau Server](https://help.tableau.com/current/server/pt-br/config_oauth_redshift_iam.htm) ou na [Documentação do Tableau Cloud](https://help.tableau.com/current/online/pt-br/config_oauth_redshift_iam.htm). Para obter mais informações sobre como usar a Central de Identidade para autorização, consulte [Configurar OAuth da Central de Identidade do Amazon Redshift IAM](https://help.tableau.com/current/server/pt-br/config_oauth_redshift_iam_idc.htm).

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Nome do servidor e o número da porta que hospeda o banco de dados ao qual deseja se conectar
- Nome do banco de dados
- Autenticação:
    
    - Nome de usuário e senha
    - OAuth usando o Tipo de federação [IAM](https://help.tableau.com/current/server/pt-br/config_oauth_redshift_iam.htm)
        - O provedor OAuth deve ser instalado primeiro
        - Função da IAM
    
    - OAuth usando o Tipo de federação [IAM IDC](https://help.tableau.com/current/server/pt-br/config_oauth_redshift_iam_idc.htm)
        - O provedor OAuth deve ser instalado primeiro
        - IDC Namespace (opcional)
- Você está se conectando a um servidor SSL?
- (Opcional) Instrução de SQL Inicial para execução sempre que o Tableau se conecta

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Faça a conexão com o Redshift

1. Na página Conectar, em Para um servidor, selecione Amazon Redshift.
2. Insira o nome do servidor que hospeda o banco de dados, o número da porta e o nome do banco de dados ao qual você deseja se conectar.
3. Para Autenticação, selecione Nome de usuário e senha ou OAuth como seu tipo de autenticação e, em seguida, preencha os campos de autenticação necessários para sua seleção.
    - Nome de usuário e senha: insira o e nome de usuário e a senha.
    - OAuth:
        - No campo Tipo de Federação, selecione Função IAM ou Central de identidade.
            - Para Função IAM, insira o opcional ARN da função AWS e selecione se você usará Federação de grupo.
            
            **Observação:** o ARN da função AWS será necessário se você estiver usando os plug-ins de autenticação padrão.
            
            - Para Central de identidade, entre no Espaço para nome da Central de identidade.
        - Selecione o Provedor OAuth pré-configurado que você usará.
4. (Opcional) Marque a caixa de seleção Mostrar outros bancos de dados para habilitar a capacidade de procurar outros bancos de dados enquanto permanece conectado ao banco de dados inicial. Ele pode ser usado para se conectar a bancos de dados externos, incluindo compartilhamentos de dados.
    
    **Observação:** esse recurso está disponível a partir da versão 2025.2 e requer o driver Redshift ODBC 2.x. Se publicar no Tableau Cloud, use o Bridge devido a um problema com o driver.
5. Marque a caixa de seleção Exigir SSL para conectar-se a um servidor SSL.
6. (Opcional) Selecione SQL inicial para especificar um comando SQL a ser executado no início de cada conexão quando você abre a pasta de trabalho, atualiza uma extração, faz logon no Tableau Server ou publica no Tableau Server. Para obter mais informações, consulte [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm).
7. (Opcional) Selecione a guia Avançado para inserir parâmetros de driver personalizados, conforme necessário, para modificar a conexão.
8. Clique em Entrar para começar a conexão.

Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.

## Configurar a fontes de dados

Na página Fonte de dados, faça o seguinte:

1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
2. Na lista suspensa Esquema, selecione um esquema ou use a caixa de texto para procurar um pelo nome.
3. Em Tabela, selecione uma tabela ou use a caixa de texto para procurar uma tabela pelo nome.
4. Arraste a tabela para a tela e selecione a guia da planilha para iniciar a análise.
    
    Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

### Personalizar a conexão usando parâmetros de driver

Haverá momentos em que você pode querer modificar a conexão feita com o conector Amazon Redshift. A partir do Tableau 2019.2.1, você poderá fazer isso ao acrescentar parâmetros de driver à cadeia de conexão na caixa de texto Parâmetros de driver personalizado:

**Observação:** não é possível alterar os parâmetros do driver gerados pelo Tableau; você pode anexar somente parâmetros.

Neste exemplo, o agarcia insere parâmetros que permitem autenticação federada usando IDP:

DbUser=agarcia;AutoCreate=1;AuthType=Plugin;plugin\_name=Ping;IAM=1;idp\_host=idp.business-example.com;idp\_port=443;preferred\_role=arn:aws:iam::12345:role/dev;partner\_spid=urn:amazon:webservices;

Neste exemplo, você limita o número de linhas a 1000:

Fetch=1000;

Para obter detalhes sobre os parâmetros de driver, consulte [Opções de configuração do driver ODBC](https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-options.html) no site da Amazon AWS.

## Fazer logon em um Mac

Se você usa o Tableau Desktop em um Mac, quando inserir o nome de servidor com o qual se conectar, use um nome de domínio totalmente qualificado, como mydb.test.ourdomain.lan, em vez de um nome de domínio relativo, como mydb ou mydb.test.

Como alternativa, é possível adicionar o domínio à lista de Domínios de Pesquisa no computador Mac para que, quando você se conectar, seja necessário fornecer apenas um nome de servidor. Para atualizar a lista de Domínios de Pesquisa, vá para Preferências do Sistema > Rede > Avançado e depois abra a guia DNS.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.

- [Otimização do Amazon Redshift e implantação do Tableau Software para obter um melhor desempenho](https://www.tableau.com/pt-br/asset/optimize-tableau-amazon-redshift-deployment-whitepaper) - whitepaper do Tableau (é necessário registro ou logon)
- [Explore as análises de Big Data com o Amazon Redshift](https://www.tableau.com/pt-br/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift) - webinar sob demanda do Tableau (é necessário fazer o registro ou logon)