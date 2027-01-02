---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5991c1692c20e1a04648b55d5d759a7b8b48d62943897977a2a16fd2ac603e26
title: OneDrive e SharePoint Online
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_onedrive.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_onedrive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0bf9821244331ed635855226ca9659af1443adfbd07cb59d39da89190af3c6e
description: Connect Tableau to OneDrive and SharePoint Online document libraries and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# OneDrive e SharePoint Online

Este artigo descreve como conectar o Tableau aos dados da biblioteca de documentos do OneDrive e do SharePoint Online e como configurar a fonte de dados.

A partir da versão 2024.2 do Tableau, o conector do OneDrive e do SharePoint Online oferece suporte a conexões personalizadas e específicas do locatário. Para versões anteriores (2024.1 e anteriores), a conexão do aplicativo no lado da Microsoft precisa ser configurada como multilocatário para que as conexões com o Tableau funcionem corretamente.

## Antes de começar

Depois de começar, conclua as seguintes tarefas:

1. Tenha o endereço de e-mail e senha da conta Microsoft.
2. Adicione permissão delegada para Microsoft Graph API ao Azure AD.
3. Conceda o consentimento do Tableau para usar as seguintes permissões da interface de programação de aplicativo (API) para acessar arquivos no OneDrive e suas bibliotecas de documentos do SharePoint Online:
    - `Files.Read.All`
    - `Sites.Read.All`
    - `User.Read`
    - `offline_access`
4. Localize e registre a URL da sua instância OAuth (endpoint) e o ID do seu locatário.
    - Se você ainda não tiver a ID de locatário, entre em contato com o administrador do Microsoft Entra. Para obter mais informações técnicas, consulte [Encontre o URI do documento de configuração OpenID do seu aplicativo](https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols-oidc#find-your-apps-openid-configuration-document-uri) na Ajuda da Microsoft.
    - Para obter informações sobre como determinar seu domínio (endpoint), consulte [Pontos de extremidade de autenticação do Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity-platform/authentication-national-cloud#azure-ad-authentication-endpoints).
    - O formato usado pelo Tableau é `https://[endpoint]/[tenantID]`. Por exemplo:  
        `https://login.microsoftonline.com/common`  
        `https://login.microsoftonline.com/690b6114-8fc7-4554-b27b-acc18e6fc5cd`

## Recomendação

Configurar um cliente OAuth personalizado para usar as políticas de TI da sua empresa

Você pode controlar totalmente sua configuração OAuth de acordo com suas próprias políticas de TI com um cliente OAuth personalizado. A opção de usar seu próprio cliente OAuth faz com que você não fique preso aos ciclos de lançamento do Tableau e à agenda de rotação do cliente OAuth do Tableau. Para obter informações sobre como configurar seu próprio cliente OAuth, consulte [Configurar o Azure AD para OAuth](https://help.tableau.com/current/server/pt-br/config_oauth_azure_ad.htm#custom) na documentação do Tableau Server e [Conexões OAuth](https://help.tableau.com/current/online/pt-br/protected_auth.htm) na documentação do Tableau Cloud.

## Fazer a conexão e configurar a fonte de dados

**Observação**: os tipos de arquivo compatíveis para uso no Tableau são Excel, .csv/text e JSON.

1. Inicie o Tableau e, em Conectar, selecione OneDrive e **SharePoint** **Online**. A caixa de diálogo URL da instância do OAuth será aberta e você poderá fazer o seguinte:
    1. Para usar a autenticação OAuth comum, deixe a URL como padrão (https://login.microsoftonline.com/common).
    2. Para usar uma URL personalizada para autenticação, insira a URL que você configurou para o Microsoft OAuth.  
        ![Caixa de diálogo URL da instância Oauth](/tableau/current/pt-br/pro/desktop/pt-br/Img/onedrive_oauth_url.png)
2. Na guia aberta pelo Tableau no navegador padrão, faça o seguinte:
    1. Insira seu endereço de e-mail e, em seguida, selecione Próximo.
    2. Insira a sua senha e selecione Fazer logon.
    3. Selecione Sim para conceder acesso do Tableau aos seus arquivos do OneDrive e dos arquivos de biblioteca de documento do SharePoint Online.
    4. Feche o painel do navegador quando for notificado.
    5. Pesquise ou selecione o arquivo para se conectar e, em seguida, selecione **Conectar**. O arquivo pode ser de uma das três categorias:
        - OneDrive (arquivos pessoais): arquivos de sua propriedade
        - OneDrive (compartilhado com você): arquivos compartilhados com você por outro proprietário
            
            **Observação:** o OneDrive (compartilhado com você) não está disponível para contas OneDrive Pessoais.
        - Sites do SharePoint: arquivos em bibliotecas de documentos do SharePoint Online aos quais você tem acesso
3. Na página da fonte de dados, faça o seguinte:
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Para iniciar sua análise, selecione a guia da planilha.

Observação: o Tableau não é compatível tabelas dinâmicas no OneDrive ou bibliotecas de documentos do SharePoint Online.

## Usar o Interpretador de dados para limpar seus dados

Se o Tableau detectar que pode ajudar a otimizar sua fonte de dados para análise, você receberá um aviso para usar o Interpretador de dados. O Interpretador de dados pode detectar subtabelas que você pode usar e remover a formatação exclusiva que possa causar problemas posteriormente na sua análise. Para obter informações sobre a limpeza de dados, consulte [Limpar dados do Excel, CSV, PDF e do Planilhas Google com o Interpretador de dados](https://help.tableau.com/current/pro/desktop/pt-br/data_interpreter.htm)

O Interpretador de dados no Tableau Prep oferece suporte apenas a conexões Microsoft Excel diretas. O Interpretador de Dados não está atualmente disponível para arquivos do Excel armazenados em unidades de nuvem. Para obter mais informações, consulte "Conectar-se a Microsoft Excel dados e limpe com o Interpretador de dados" no tópico [Conectar-se a dados](https://help.tableau.com/current/prep/pt-br/prep_connect.htm?#considerations-when-using-builtin-connectors) na Ajuda do Tableau Prep.

## Solucionar problemas do OneDrive e do SharePoint Online

### Conexão a várias contas

Ao usar a criação na Web ou publicar na Web, não é possível usar várias contas do OneDrive na mesma pasta de trabalho. Você pode ter várias conexões de contas no Desktop.

### Criação na Web com o Internet Explorer 11 e o Edge

No Internet Explorer 11 e no Edge, não é possível acessar um servidor usando uma conexão não segura (http). Use uma conexão segura (https) ou altere para outro navegador.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.