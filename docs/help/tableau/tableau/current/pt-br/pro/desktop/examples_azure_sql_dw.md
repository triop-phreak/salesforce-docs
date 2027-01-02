---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 696026dfc22b9370681aa937ff0c2bf4dbeb7b1e93b8ac29f72657040b2db768
title: Azure SQL Synapse Analytics
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_azure_sql_dw.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_azure_sql_dw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c9cfe13e024e4ac9aebc471b63825d1d4a096f67b7dd5acbdc54da6be8e35e0
description: Connect Tableau to Azure Synapse Analytics (formerly SQL Data Warehouse) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Azure SQL Synapse Analytics

Este artigo descreve como conectar o Tableau ao Azure Synapse Analytics (antigo Azure SQL Data Warehouse) e configurar a fonte de dados.

**Observação:** certifique-se de que o servidor tenha sido configurado antes de continuar.Para obter mais informações sobre a configuração do servidor, consulte [Configurar o Azure AD para autenticação OAuth e Moderna](https://help.tableau.com/current/server/pt-br/config_oauth_azure_ad.htm).

## Antes de começar

Antes de começar, colete estas informações de conexão:

- O nome de servidor totalmente qualificado que hospeda o banco de dados ao qual você deseja se conectar, por exemplo: myserver-20171113.database.windows.net
- (Opcional) Nome do banco de dados
- Método de autenticação:
    
    - Nome de usuário e senha
    - Senha do Active Directory
    - Azure Active Directory via OAuth (integrado)
        
        **Observação:** para usar essa opção, o administrador do sistema deve ativar o "consentimento do usuário" no locatário do Azure Active Directory da sua organização.Para obter mais informações, consulte a documentação da Microsoft sobre a [configuração do consentimento do usuário](https://docs.microsoft.com/en-us/azure/active-directory/manage-apps/configure-user-consent?tabs=azure-portal).
    - Entidade de serviço do Active Directory.Para obter mais informações sobre este método de autenticação, consulte [Entidades de serviço do Azure](#Azure).
- As credenciais de logon dependem do método de autenticação escolhido e podem incluir o seguinte:
    
    - Nome de usuário e senha
    - Nome de usuário e senha do Active Directory
    - URL de exemplo do Azure Active Directory
    - ClientID de entidade de serviço e segredo do cliente
- Você está se conectando a um servidor SSL?
- Deseja definir o nível de isolamento do banco de dados para ler dados não confirmados?
- (Opcional) Instrução de SQL Inicial para execução sempre que o Tableau se conecta

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e em **Conectar**, selecione **Azure Synapse Analytics**.Para obter uma lista completa de conexões de dados, selecione **Mais**, em **Para um servidor**.Em seguida, execute estes procedimentos:
    1. Insira a URL do servidor ao qual você deseja se conectar.
    2. (Opcional) Insira um nome de banco de dados se desejar se conectar a um banco de dados contido.
    3. Especifique como você deseja entrar no servidor — com um nome de usuário e senha, com um nome de usuário e senha do Active Directory, usando uma entidade principal do Active Directory ou usando um logon integrado do Azure Active Directory via OAuth.
    4. Digite seu nome de usuário e sua senha.Se estiver usando uma Entidade de Serviço, use o ClientID como nome de usuário e o Segredo do Cliente como senha.  
        Ou, se você usar o Azure Active Directory via OAuth, digite uma URL da instância do Azure Active Directory.Consulte a documentação da Microsoft sobre [pontos de extremidades](https://docs.microsoft.com/en-us/azure/active-directory/develop/active-directory-v2-protocols#endpoints) para obter mais detalhes.
        
        **Observação:** se sua organização usar mais de um locatário do Azure Active Directory, a URL da instância do Azure Active Directory deve corresponder ao locatário no qual o banco de dados está configurado.Você pode encontrar a ID do locatário no portal ou no administrador do Azure.
    5. Marque a caixa de seleção Exigir SSL para conectar-se a um servidor SSL.
    6. Especifique se você deseja Ler dados não confirmados.Essa opção permite que o Tableau seja executado no nível de isolamento não comprometido.Consultas longas no Tableau, inclusive atualizações de extrações, podem bloquear o banco de dados e atrasar transações.Selecione essa opção para permitir que as consultas leiam linhas que foram modificadas por outras transações, mesmo quando ainda não tiverem sido confirmadas. Quando essa opção é desmarcada, o Tableau usa o nível de isolamento padrão especificado pelo banco de dados.
    7. (Opcional) Selecione SQL inicial para especificar um comando SQL a ser executado no início de cada conexão quando você abre a pasta de trabalho, atualiza uma extração, faz logon no Tableau Server ou publica no Tableau Server. Para obter mais informações, consulte [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm).
    8. Selecione Fazer logon.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Na lista suspensa Banco de dados, selecione um banco de dados.
    3. Em Tabela, selecione uma tabela ou use o campo de pesquisa para procurar uma tabela pelo nome.
        
        Você também pode especificar um procedimento armazenado no banco de dados.Para obter mais informações sobre procedimentos armazenados, como uma lista de restrições específicas para bancos de dados do SQL Server, consulte [Usar um procedimento armazenado](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_stored_procedures.htm).
    4. Arraste uma tabela para a tela e selecione a guia da planilha para iniciar sua análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

**Observação:** Tableau Desktop não aceita o tipo de dados TIME do Microsoft SQL Server.Os campos desse tipo de dados não são importados e não aparecem no Tableau Desktop.Se incluso no procedimento de armazenamento, os campos do tipo de dados TIME não serão exibidos no Tableau Desktop.Para obter mais informações, consulte [Usar um procedimento armazenado](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_stored_procedures.htm).

## Fazer logon em um Mac

Se você usa o Tableau Desktop em um Mac, quando inserir o nome de servidor com o qual se conectar, use um nome de domínio totalmente qualificado, como mydb.test.ourdomain.lan, em vez de um nome de domínio relativo, como mydb ou mydb.test.

Como alternativa, é possível adicionar o domínio à lista de Domínios de Pesquisa no computador Mac para que, quando você se conectar, seja necessário fornecer apenas um nome de servidor. Para atualizar a lista de Domínios de Pesquisa, vá para Preferências do Sistema > Rede > Avançado e depois abra a guia DNS.

> [!WARNING]
> 
> **Observação:** embora a opção **Azure Active Directory via OAuth** apareça na janela do conector Azure SQL Synapse Analytics, ela não é compatível com MAC.

## Entidades de Serviços do Azure

O Tableau oferece suporte ao uso de uma Entidade de Serviço com conectores do Azure Synapse e do Banco de Dados SQL do Azure.Uma Entidade de Serviço do Azure é uma identidade de segurança que facilita o acesso do usuário aos recursos do Azure por meio de serviços hospedados, aplicativos como o Tableau e ferramentas automatizadas.Ela emprega restrições baseadas em funções para gerenciar o acesso aos recursos, permitindo que os usuários regulem o nível de acesso e quais recursos podem ser acessados.Originárias do Azure Active Directory, as entidades de serviços utilizam controles de acesso baseados em funções.Eles podem ser usados para autenticar aplicativos do Tableau ao se conectar ao Azure Synapse ou aos bancos de dados SQL do Azure.

Para criar uma Entidade de Serviço para uso com autenticação no Microsoft Entra (anteriormente conhecido como Azure Active Directory), [siga estas instruções](https://learn.microsoft.com/pt-br/entra/identity-platform/howto-create-service-principal-portal) da Microsoft.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.