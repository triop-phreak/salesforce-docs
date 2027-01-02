---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ec7b5e810c604f778957272a078b81fd0dcf56a5898b3a22add0f0eea4786ab
title: Configurar OAuth externos para Impala
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/config_oauth_impala.md
canonical_url: https://help.tableau.com/current/online/pt-br/config_oauth_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c009f9e8a82cf3b103783b6a598617fa95b5b48646ef482a14db8e28bc1a715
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

![](/tableau/current/pt-br/online/pt-br/Img/impala_oauth_connect.png)