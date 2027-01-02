---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd2564cab0829a54fffd904b9567f4b3b96fe685d410b023273a9fa428efb01a
title: Configurar OAuth para Dropbox
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/config_oauth_dropbox.md
canonical_url: https://help.tableau.com/current/server/pt-br/config_oauth_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d198b65dc41075e4aa909f632352aa50f1aa1c9bd91ce31108df81f9a5ef2f34
description: Set up OAuth authentication for Dropbox data sources on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Configurar OAuth para Dropbox

Este tópico descreve como configurar fontes de dados do Dropbox para autenticação OAuth. Execute as etapas para cada instância do Tableau Server.

A configuração do OAuth para Dropbox consiste nas seguintes tarefas:

1. Crie um novo aplicativo no console do aplicativo do portal do desenvolvedor do Dropbox.
2. Usar as informações obtidas como parte da criação do novo aplicativo conectado para configurar o servidor.
3. (Opcional) Configure o OAuth específico do site.

## Etapa 1: criar um novo aplicativo

1. Faça login no console do desenvolvedor do Dropbox e escolha **Consolte do aplicativo**.
2. Clique no botão **Criar aplicativo**.
3. Configure e nomeie seu aplicativo e escolha o botão **Criar aplicativo**.
4. Depois que o aplicativo for criado, navegue até a guia Permissões e verifique se a permissão files.content.read está selecionada.
5. Navegue até a guia **Configurações** e adicione um URI de redirecionamento usando o endereço de Internet do seu Tableau Server.
6. Adicione o seguinte texto ao final do URI: auth/add\_oauth\_token. Por exemplo:
7. https://your\_server\_url.com/auth/add\_oauth\_token
8. Copie a chave do aplicativo, o segredo do aplicativo e o URI de redirecionamento na guia **Configurações**.

## Etapa 2: configurar o Tableau Server para Dropbox

No computador do Tableau Server, abra o bash shell e execute os comandos tsm a seguir:

`tsm configuration set -k oauth.dropbox.redirect_uri -v <your_authorized_redirect_uri>`

`tsm configuration set -k oauth.dropbox.client_id -v <your_app_key>`

`tsm configuration set -k oauth.dropbox.client_secret -v <your_app_secret>`

`tsm pending-changes apply`

Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server/pt-br/cli_pending-changes.htm#pending-changes-apply).

## Configurar Oauth personalizado para um site

Você pode configurar um OAuth para Dropbox personalizado para um site.

Considere configurar um cliente OAuth personalizado para 1) substituir um cliente OAuth se configurado para o servidor ou 2) ativar o suporte para conexão segura a dados que requerem clientes OAuth exclusivos.

Quando um cliente OAuth personalizado é configurado, a configuração no nível do site tem precedência sobre qualquer configuração do lado do servidor, e todas as novas credenciais OAuth criadas usam o cliente OAuth no nível do site por padrão. Nenhuma reinicialização do Tableau Server é necessária para que as configurações tenham efeito.

**Importante:** as credenciais OAuth existentes estabelecidas antes da configuração do cliente OAuth personalizado podem ser usadas temporariamente, mas tanto os administradores do servidor quanto os usuários devem atualizar suas credenciais salvas para ajudar a garantir o acesso ininterrupto aos dados.

### 1: preparar a ID do cliente OAuth, a chave secreta do cliente e a URL de redirecionamento

Antes de configurar o cliente OAuth personalizado, você precisa das informações listadas abaixo. Depois de preparar essas informações, você pode registrar o cliente OAuth personalizado para o site.

- **ID do cliente OAuth e valor do segredo do cliente:** primeiro registre o cliente OAuth com o provedor de dados (conector) para recuperar a ID do cliente e o valor do segredo gerado para o Tableau Server.
- **URL de redirecionamento:** observe a URL de redirecionamento correto. Você precisará disso durante o processo de registro na **Etapa 2** abaixo.
    
    https://<your\_server\_name>.com/auth/add\_oauth\_token
    
    Por exemplo, https://example.com/auth/add\_oauth\_token

### 2: registre a ID do cliente OAuth e a chave secreta do cliente

Siga o procedimento descrito abaixo para registrar o cliente OAuth personalizado no site.

1. Entre no site do Tableau Server usando suas credenciais de administrador acesse a página de Configurações.
2. No Registro de clientes OAuth, clique no botão Adicionar cliente OAuth.
3. Insira as informações necessárias, incluindo as informações da **Etapa 1** acima:
    
    1. Para Tipo de conexão, selecione o conector, cujo cliente OAuth personalizado você deseja configurar.
    2. URL da instância OAuth é necessária se vários clientes OAuth estiverem sendo registrados. Caso contrário, é opcional.
    3. Para ID do cliente, Segredo do cliente e URL de redirecionamento, insira as informações que você preparou na **Etapa 1** acima.
    4. Clique no botão Adicionar cliente OAuth para concluir o processo de registro.
    
    ![Um formulário para a criação de um cliente OAuth, incluindo campos para tipo de conexão, URL da instância OAuth, ID do cliente, segredo do cliente e URL de redirecionamento.](/tableau/current/pt-br/server/pt-br/Img/oauth_custom.png)
4. (Opcional) Repita a etapa 3 para todos os conectores compatíveis.
5. Clique no botão Salvar na parte inferior ou superior da página Configurações para salvar as alterações.

### 3: validar e atualizar as credenciais salvas

Para ajudar a garantir o acesso ininterrupto aos dados, você (e os usuários do site) deve excluir as credenciais salvas anteriormente e adicioná-las novamente para usar o cliente OAuth personalizado para o site.

1. Navegue até a página Minhas configurações da conta.
2. Em Credenciais salvas para fontes de dados, faça o seguinte:
    
    1. Clique em Excluir ao lado das credenciais salvas existentes para o conector, cujo cliente OAuth personalizado você configurou na **Etapa 2** acima.
    2. Ao lado do nome do conector, clique em Adicionar e siga as instruções para 1) conectar-se ao cliente OAuth personalizado configurado na **Etapa 2** acima e 2) salvar as credenciais mais recentes.

### 4: notificar os usuários para atualizarem as credenciais salvas

Certifique-se de notificar os usuários do seu site para atualizar suas credenciais salvas para o conector, cujo cliente OAuth personalizado você configurou na **Etapa 2** acima. Os usuários do site podem usar o procedimento descrito em [Atualizar credenciais salvas](https://help.tableau.com/current/server/pt-br/manage_stored_credentials.htm#oauth_update_credentials) para atualizar as credenciais salvas.

## Proxy de encaminhamento para autenticação OAuth

Para obter mais informações sobre como configurar um proxy de encaminhamento com autenticação OAuth para o Tableau Server (somente Windows), consulte [Configurar um proxy de encaminhamento para autenticação OAuth](https://help.tableau.com/current/pro/desktop/pt-br/config_proxy_oauth.htm#server) na Ajuda do Tableau.