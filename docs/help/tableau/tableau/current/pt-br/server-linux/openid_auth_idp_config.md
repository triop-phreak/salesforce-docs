---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 311184bd8d34934c85627e68860ca0a748d77e610b45283e07d7e89e43b7bac1
title: Configurar o provedor de identidades para o OpenID Connect
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc810057e8a562ca30a1647f8affe0de095814743d3313ccd792441e7fbf600a
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Pular para o conteúdo principal](#main-content)

# Configurar o provedor de identidades para o OpenID Connect

Este tópico fornece informações sobre a configuração de um provedor de identidade (IdP) para usar o OpenID Connect (OIDC) com Tableau Server . Esta é uma etapa contida em um processo de várias etapas. Os tópicos a seguir fornecem informações sobre a configuração e uso de OIDC com Tableau.

1. Visão geral do [OpenID Connect](https://help.tableau.com/current/server-linux/pt-br/openid_auth.htm)
2. Configurar o provedor de identidades para o OpenID Connect (você está aqui)
3. [Configurar o Tableau Server para OpenID Connect](https://help.tableau.com/current/server-linux/pt-br/openid_auth_server_config.htm)
4. [Como fazer logon no Tableau Server usando o OpenID Connect](https://help.tableau.com/current/server-linux/pt-br/openid_auth_signing_in.htm)

Antes de poder usar o OpenID Connect com o Tableau Server , é preciso ter uma conta com um provedor de identidade (IdP) e um projeto ou aplicativo com o IdP. Ao configurar o Tableau Server TCM , é preciso fornecer as seguintes informações:

- **ID do cliente:** é o identificador que o IdP atribuiu ao seu aplicativo.
- **Segredo do cliente:** este é um token usado pelo Tableau para verificar a autenticidade da resposta do IdP. Este valor é um segredo e deve ser mantido em segurança.
- **URL de configuração:** esta URL especifica a localização do documento de descoberta de configuração do provedor que contém os metadados do provedor OpenID.

#### URL de redirecionamento

Alguns IdPs precisarão de uma URL de redirecionamento para o site do o Tableau Server .

É possível criar manualmente a URL para o IdP com a seguinte sintaxe:

`<protocol>://<host>/vizportal/api/web/v1/auth/openIdLogin`

Por exemplo, `https://tableau.example.com/vizportal/api/web/v1/auth/openIdLogin`.

#### Algoritmo de assinatura

O Tableau Cloud oferece suporte a RS256 (RSA usando SHA-256).

#### Exemplo do processo IdP

O procedimento a seguir oferece uma descrição das etapas que você segue com o provedor. Como exemplo, o procedimento discute o uso do Google como um provedor. Entretanto, cada provedor tem alguma diferença no fluxo; portanto, os detalhes das etapas (e a ordem delas) podem variar dependendo do seu provedor.

1. Registre-se no site do desenvolvedor e faça logon. Por exemplo, para o Google, você pode ir ao console de desenvolvedores (Google Developers Console) nesta URL: [https://console.developers.google.com](https://console.developers.google.com)
2. Crie um novo projeto, aplicativo ou conta de parte confiante.
3. No painel do desenvolvedor, siga as etapas para obter uma ID de cliente do OAuth 2.0 e segredo do cliente. Guarde esses valores para uso posterior.
    
    **Observação**: guarde o segredo do cliente em um local seguro.
4. No site do desenvolvedor, localize a URL do endpoint que o IdP usa para a descoberta do OpenID Connect. Por exemplo, o Google usa a URL [https://accounts.google.com/.well-known/openid-configuration](https://accounts.google.com/.well-known/openid-configuration). Guarde essa URL para uso posterior.
    
    Como alternativa, se o IdP tiver fornecido um documento de descoberta estática, copie o arquivo em um diretório local do Tableau Server para mais tarde.