---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b909d9666d4700cd5e61e6c2624d9ba5429d68a6701b7828d64dc2c0a289f98a
title: Configurar OAuth externos para Impala
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/config_oauth_impala.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/config_oauth_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d89ee8b4ad74d27b18204b5cd328c7811fa71db8ce986f00c4b6ce68abf9c2c
description: Configure external OAuth 2.0/OIDC identity federation for Impala in Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Configurar OAuth externos para Impala

A partir do Tableau 2025.3 para Tableau Desktop e Tableau Server e 2026.1 para Tableau Cloud, você pode usar o OAuth 2.0/OIDC para federar a identidade de um provedor de identidade externo para o Impala.

Dependendo do fornecedor de identidade, existem diferentes passos necessários para configurar a integração.Esta é uma visão geral de alto nível.

## Configurar o IdP no Impala

Para obter informações sobre como configurar seu IdP no Impala, consulte [Configuração da autenticação OAuth](https://docs.cloudera.com/cdp-private-cloud-base/7.1.9/impala-secure/topics/impala-oauth.html "Link para documentos do Cloudera para configuração de OAuth no Impala") na documentação do Cloudera.

## Configurar o IDP

1. Crie clientes OAuth no IDP para Tableau Desktop e Tableau Server ou Tableau Cloud.O Tableau Desktopcliente deve ativar [`PKCE`](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) e usar redirecionamentos de `http://localhost`.
2. Crie o arquivo de configuração do Tableau OAuth.Para obter detalhes sobre como fazer isso, consulte [Configuração e uso do OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth) em [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentação OAuth no GitHub"), e exemplos [aqui](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "Exemplos de OAuth no GitHub.").Aceitamos exemplos para outros IDPs.
    
    1. Certifique-se de prefixar as IDs de configuração do Tableau OAuth com “`custom_`”.
        
        **Observação:** as IDs de configuração do OAuth têm um limite máximo de 36 caracteres.IDs maiores que isso podem não gerar erros, mas não funcionarão.
    2. Se o seu IDP suportar porta localhost dinâmica, desative `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`.Se o seu IDP não for compatível, certifique-se de adicionar várias URLs de retorno de chamada de host local à lista de permissões no arquivo de configuração e no IDP.
3. Instale os novos arquivos de configuração do Tableau OAuth na pasta `OAuthConfigs` associada a cada aplicativo em hosts de desktop (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) e em cada site do Tableau Server e do Tableau Cloud que usará o OAuth, pela página de configurações do site.Para obter mais detalhes, veja [Configurações OAuth personalizadas no Tableau Desktop](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) e [Clientes OAuth em nível de site](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients).

## Conectar ao Impala

O usuário deve selecionar Entrar usando OAuth, e selecione o Provedor OAuth instalado anteriormente.

![](/tableau/current/pt-br/server-linux/pt-br/Img/impala_oauth_connect.png)