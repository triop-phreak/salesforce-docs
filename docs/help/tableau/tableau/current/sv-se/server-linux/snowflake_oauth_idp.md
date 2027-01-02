---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47d699258faea8323007b09eb14c224c58b4556fe7f0dfd272baa5eb4061cda3
title: Extern OAuth för Snowflake
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/snowflake_oauth_idp.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/snowflake_oauth_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6fcabdf71cd528d83e089a852221c339620940bea06322721e8645458d9793e
description: Configure external OAuth to federate identity from an IdP to Snowflake.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Extern OAuth för Snowflake

Från och med Tableau 2024.3 kan du använda OAuth 2.0/OIDC för att federera identitet från en extern identitetsprovider till Snowflake.

Beroende på identitetsprovider finns det olika steg som måste genomföras för att konfigurera integreringen. Detta är en översikt på hög nivå som är avsedd att vägleda din konfiguration utan att tillhandahålla den nödvändiga information som du hittar i din identitetsproviders dokumentation. Det förutsätts att du är bekant med att konfigurera OAuth och förstår de tekniska uppgifter som krävs för att ställa in autentisering med en extern identitetsprovider.

## Konfigurera identitetsprovidern på Snowflake

Mer information om hur du konfigurerar din identitetsprovider finns i [External OAuth overview](https://docs.snowflake.com/en/user-guide/oauth-ext-overview) i Snowflakes hjälpsystem (på engelska).

## Konfigurera identitetsprovidern på Tableau

1. Skapa OAuth-klienter på IdP:n för Tableau Desktop och för Tableau Cloud eller Tableau Server. Desktop-klienten aktiverar [PKCE](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) och använder `http://localhost`\-omdirigeringar.
2. Skapa Tableau OAuth-konfigurationsfilen. Information om hur du gör detta finns i [OAuth Configuration and Usage](https://tableau.github.io/connector-plugin-sdk/docs/oauth) på [github](https://tableau.github.io/connector-plugin-sdk/docs/oauth) och exempel finns [här](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth) (på engelska). Vi tar gärna emot ytterligare exempel för andra identitetsprovider.
    
    - Se till att lägga till prefixet ”custom\_” i ID:na för Tableau OAuth-konfigurationen.
        
        **Obs!** ID:n för Oauth-konfigurationer är begränsade till 36 tecken. ID:n som är längre än så kanske inte genererar några fel, men de fungerar inte.
    - Om identitetsprovidern har stöd för en dynamisk localhost-port inaktiverar du `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`. Om din IdP inte har stöd för detta ska du lägga till flera URL:er för localhost-återanrop i godkännandelistan i konfigurationsfilen samt på IdP:n.
3. Installera den nya OAuth-konfigurationsfilen för Tableau i mappen OAuthConfigs för varje associerat program på värddatorerna (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) och på alla Tableau Server- och Tableau Cloud-platser som ska använda OAuth via sidan med platsinställningar. Mer information finns i [Anpassade OAuth-konfigurationer på Tableau Desktop](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) och [Oauth-klienter på platsnivå](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients) (på engelska).

## Ansluta till Snowflake

När du ansluter måste du välja OAuth och den OAuth-konfiguration som har installerats tidigare.

![](/tableau/current/sv-se/server-linux/sv-se/Img/snowflake_connect_oauth.png)

## Okta

Om du använder Okta är det bättre att använda en ”custom authorization server” (anpassad auktoriseringsserver) i stället för ”org authorization server” (organisationens auktoriseringsserver). De anpassade auktoriseringsservrarna är mer flexibla. En anpassad auktoriseringsserver skapas som standard, som kallas ”standard”. Auktoriserings-URL:en bör se ut så här:

`https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize`

![okta-instrumentpanel](/tableau/current/sv-se/server-linux/sv-se/Img/athena_okta.png)