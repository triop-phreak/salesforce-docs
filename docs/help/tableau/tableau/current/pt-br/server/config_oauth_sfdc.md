---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fc7092f727ede3e1412477623809ed689917d3e9a57b9dd562fde7239cee093
title: Alterar o OAuth do Salesforce.com para credenciais salvas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/config_oauth_sfdc.md
canonical_url: https://help.tableau.com/current/server/pt-br/config_oauth_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3374e0589f1615f1b8ba978af57db06af1f0ca0867bef7f6abcaa8995b81b6cc
description: Configure Salesforce.com OAuth with saved client ID and secret credentials on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Alterar o OAuth do Salesforce.com para credenciais salvas

Por padrão, o conector Salesforce.com usa chaves gerenciadas para tokens do OAuth gerados para o Tableau Server pelo provedor de dados e compartilhados por todos os usuários no mesmo site. Você pode configurar o Tableau Server com a ID do cliente salvo e o segredo do cliente. Há três cenários em que você pode querer fazer isso:

- Conector do Salesforce — Se você estiver usando o conector do Salesforce, você pode configurar o Tableau Server com uma ID e segredo do cliente OAuth, para que o conector possa usar credenciais salvas.
- **Gravar no CRM Analytics —** Se você estiver gravando dados de fluxo do Tableau Prep no Salesforce CRM Analytics (versão 2022.3 e posterior), configure o Tableau Server com uma ID de cliente OAuth e um segredo, para que o fluxo possa ser executado no Tableau Server usando credenciais salvas.
- Einstein Discovery — Se você está integrando as extensões do Einstein Discovery com o Tableau Server, você precisa fazer essa ID do cliente e a configuração secreta. A capacidade de integrar Einstein Discovery e Tableau Server foi adicionada na versão 2021.1.0. Para obter mais informações, consulte [Configurar a Integração de Einstein Discovery](https://help.tableau.com/current/server/pt-br/config_einstein_extensions.htm)

Este tópico descreve como configurar as fontes de dados do Salesforce.com e as extensões do Einstein Discovery para as credenciais salvas do OAuth. Execute essas etapas para cada instância do Tableau Server.

Para obter mais informações sobre as chaves gerenciadas e as credenciais salvas, consulte [Conexões OAuth](https://help.tableau.com/current/server/pt-br/protected_auth.htm).

**Observações:** 

- O conector do Salesforce requer chave gerenciada (padrão), OAuth em todo o servidor ou OAuth específico do site.
- Para usar credenciais salvas para um site, o OAuth em todo o servidor deve ser configurado primeiro.
- O OAuth em todo o servidor pode ser usado se o OAuth em todo o site estiver configurado.
- Se estiver usando OAuth específico do site, cada site deve ser configurado individualmente.
- Para oferecer suporte a prompts de conexão em tempo real, conexões de edição e criação na Web, converta as chaves gerenciadas em credenciais salvas para evitar erros.

### Resumo das etapas

Configure o OAuth seguindo estas etapas gerais:

1. Configure a integração de aplicativo criando um aplicativo cliente externo (recomendado) ou um aplicativo conectado (obsoleto) no Salesforce.
2. Use as informações que você obteve na etapa 1 para configurar o Tableau Server.
3. (Opcional) Configure o OAuth específico do site.

## Etapa 1: configurar a integração de aplicativo no Salesforce

Para habilitar a integração do Tableau com o Salesforce, habilite primeiro a integração de aplicativo no Salesforce. É altamente recomendável usar aplicativos clientes externos. Você pode usar aplicativos conectados do Salesforce se eles estiverem disponíveis.

### Aplicativo cliente externo do Salesforce (recomendado)

A partir da Spring '26, os aplicativos clientes externos do Salesforce são a próxima geração de aplicativos conectados e são recomendados para habilitar a integração do Tableau com o Salesforce.

1. Entre com sua conta de desenvolvedor de Salesforce.com, clique no nome do usuário no canto superior direito da página e selecione Configuração.
2. No painel de navegação à esquerda, em Aplicativos, selecione Gerenciador de aplicativos.
3. No Gerenciador de aplicativos do Lightning Experience, clique em Novo aplicativo cliente externo.
4. No Gerenciador de aplicativos clientes externos, configure a chave do cliente, o segredo do cliente e a URL de retorno de chamada necessários na Etapa 2.
5. Clique em Criar.
6. Depois de criar o aplicativo, selecione a guia Configurações.
7. Marque a Chave do consumidor e o Segredo nas configurações do OAuth.

Quando concluir, acesse **Etapa 2: configurar o Tableau Server para Salesforce.com OAuth**.

Para obter mais informações sobre a criação de um aplicativo cliente externo, consulte [Criar um aplicativo cliente externo](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) na Ajuda do Salesforce.

### Aplicativo conectado do Salesforce (obsoleto)

> [!WARNING]
> 
> **Importante:** A partir da versão Spring '26 do Salesforce, a criação de aplicativos conectados é restrita. Você pode continuar a usar aplicativos conectados existentes durante e após a Spring '26, mas o uso de aplicativos clientes externos é altamente recomendado. Para obter mais informações, consulte o seguinte na Ajuda do Salesforce: [Novos aplicativos conectados não podem mais ser criados na Spring '26](https://help.salesforce.com/s/articleView?id=005228017), [Criar um aplicativo cliente externo](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) e [Migração de aplicativo conectado para aplicativo cliente externo.](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

**Observação:**este procedimento documenta o processo no Salesforce Lightning. Se você estiver usando a interface tradicional, a navegação poderá ser diferente, mas a configuração será a mesma.

1. Entre usando sua conta de desenvolvedor de Salesforce.com, clique no nome de usuário no canto superior direito e selecione Configuração.
2. No painel de navegação esquerdo, em Aplicativos, pesquise por “Aplicativos clientes externos” e, em seguida, selecione Configurações de aplicativo cliente externo.
3. Clique em Novo aplicativo conectado.
4. Em Informações Básicas nomeie o aplicativo, toque no campo api para que ele preencha automaticamente no formato correto e insira um e-mail de contato para o aplicativo.
5. Na seção API \[Ativar configurações do OAuth\], selecione Ativar configurações de OAuth.
6. Nas novas configurações de OAuth exibidas, para URL de retorno da chamada, digite o nome de domínio totalmente qualificado do servidor usando o protocolo `https` e acrescente o seguinte texto à URL: `auth/add_oauth_token`.
    
    Por exemplo:
    
    `https://www.your_tableau_server.com/auth/add_oauth_token`
7. Mova os seguintes itens de Escopos de OAuth disponíveis para Escopos de OAuth selecionados:
    
    - Acesse o serviço de URL de identidade (id, perfil, e-mail, endereço, telefone)
    - Gerenciar dados do usuário por meio de APIs (api)
    - Execute solicitações a qualquer momento (refresh\_token, acesso offline)
8. Clique em Salvar.

Depois que você salva o aplicativo, o Salesforce preenche a seção da API com as seguintes IDs que você usará para configurar o Tableau Server:

- Chave do cliente
- Segredo do cliente
- URL de retorno da chamada

## Etapa 2: configurar Tableau Server para Salesforce.com OAuth

Depois de habilitar a integração do Tableau com o Salesforce e obter a chave do cliente, o segredo do cliente e a URL de retorno, você pode configurar conexões de dados e saídas do Tableau Server para Salesforce e o Einstein Discovery.

1. No computador com o Tableau Server, em um prompt de comando, execute os comandos a seguir.
    
    `tsm configuration set -k oauth.salesforce.client_id -v <your_customer_key>`
    
    `tsm configuration set -k oauth.salesforce.client_secret -v <your_customer_secret>`
    
    `tsm configuration set -k oauth.salesforce.redirect_uri -v <your_redirect_URL>`
2. (Opcional) Para alterar o servidor de logon padrão, digite o seguinte comando:
    
    `tsm configuration set -k oauth.salesforce.server_base_url -v <URL>`
3. Insira o comando a seguir para aplicar as alterações:
    
    `tsm pending-changes apply`
    
    Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server/pt-br/cli_pending-changes.htm#pending-changes-apply).

## Configurar Oauth personalizado para um site

Você pode configurar um cliente Salesforce OAuth personalizado para um site.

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

## Gerenciar de tokens de acesso

Depois de configurar o servidor para OAuth, você pode permitir que os usuários gerenciem seus próprios tokens de acesso nas configurações de perfil ou pode gerenciá-los de maneira centralizada. Para obter mais informações, consulte [Permitir tokens de acesso salvos](https://help.tableau.com/current/server/pt-br/allow_saved_tokens.htm).

## Proxy de encaminhamento para autenticação OAuth

Para obter mais informações sobre como configurar um proxy de encaminhamento com autenticação OAuth para o Tableau Server (somente Windows), consulte [Configurar um proxy de encaminhamento para autenticação OAuth](https://help.tableau.com/current/pro/desktop/pt-br/config_proxy_oauth.htm#server) na Ajuda do Tableau.