---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f75e3cb77b3851294364d652a833b6afd45257b5fbbae261d70c9f76610fff8
title: Konfigurera extern OAuth för Impala
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/config_oauth_impala.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/config_oauth_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 064fce07aded4bd72dde2927080d54246519d662a9a93580c4f944975df5d59c
description: Configure external OAuth 2.0/OIDC identity federation for Impala in Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera extern OAuth för Impala

Från och med Tableau 2025.3 för Tableau Desktop och Tableau Server samt 2026.1 för Tableau Cloud kan du använda OAuth 2.0/OIDC för att federera identitet från en extern identitetsprovider till Impala.

Beroende på identitetsprovider finns det olika steg som måste genomföras för att konfigurera integreringen.Detta är en översikt.

## Konfigurera identitetsprovidern på Impala

Mer information om hur du konfigurerar identitetsprovidern på Impala finns i [Konfigurera OAuth-autentisering](https://docs.cloudera.com/cdp-private-cloud-base/7.1.9/impala-secure/topics/impala-oauth.html "Länk till Cloudera-dokumentation om att konfigurera OAuth på Impala") (på engelska) i Cloudera-dokumentationen.

## Konfigurera identitetsprovidern

1. Skapa OAuth-klienter på identitetsprovidern för Tableau Desktop och Tableau Server eller Tableau Cloud.Tableau Desktop\-klienten ska aktivera [`PKCE`](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) och använda `http://localhost`\-omdirigeringar.
2. Skapa Tableau OAuth-konfigurationsfilerna.Information om hur du gör detta finns i [OAuth Configuration and Usage](https://tableau.github.io/connector-plugin-sdk/docs/oauth) på [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth-dokumentation på GitHub") och exempel finns [här](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "OAuth-exempel på GitHub.") (på engelska).Vi tar gärna emot exempel för andra identitetsprovider.
    
    1. Se till att lägga till prefixet ”`custom_`” i konfigurations-ID:na för Tableau OAuth.
        
        **Obs!** ID:n för Oauth-konfigurationer är begränsade till 36 tecken.ID:n som är längre än så kanske inte genererar några fel, men de fungerar inte.
    2. Om identitetsprovidern har stöd för en dynamisk localhost-port inaktiverar du `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`.Om din identitetsprovider inte har stöd för detta ska du lägga till flera URL:er för localhost-återanrop i godkännandelistan i konfigurationsfilen och på identitetsprovidern.
3. Installera de nya OAuth-konfigurationsfilerna för Tableau i mappen `OAuthConfigs` för varje associerat program på värddatorerna (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) och på alla Tableau Server\- och Tableau Cloud\-platser som ska använda OAuth via sidan med platsinställningar.Mer information finns i [Anpassade OAuth-konfigurationer på Tableau Desktop](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) och [OAuth-klienter på platsnivå](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients) (på engelska).

## Ansluta till Impala

Användaren måste välja Logga in med OAuth och därefter den OAuth-leverantör som installerats tidigare.

![](/tableau/next/sv-se/pro/desktop/sv-se/Img/impala_oauth_connect.png)