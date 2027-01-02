---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c187c32b8ac0bdf3db161f953a64293f08958fc53a846eccbb12e917c9985e54
title: Externe OAuth configureren voor Impala
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/config_oauth_impala.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/config_oauth_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72290fae8bfb7ae5fce8dbccd991f13a014b726553860dbf6a08924ca4f4d7f8
description: Configure external OAuth 2.0/OIDC identity federation for Impala in Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Externe OAuth configureren voor Impala

Vanaf Tableau 2025.3 voor Tableau Desktop en Tableau Server, en 2026.1 voor Tableau Cloud, kunt u OAuth 2.0/OIDC gebruiken om een federatierelatie tot stand te brengen tussen identiteiten van een externe identiteitsprovider en Impala.

Afhankelijk van de identiteitsprovider zijn er verschillende stappen nodig om de integratie te configureren.Dit is een algemeen overzicht.

## IDP op Impala configureren

Zie [OAuth-verificatie configureren](https://docs.cloudera.com/cdp-private-cloud-base/7.1.9/impala-secure/topics/impala-oauth.html "Link naar de Cloudera-documentatie voor het configureren van OAuth op Impala.") in de Cloudera-documentatie voor informatie over het configureren van uw IdP in Impala.

## De IDP configureren

1. Maak OAuth-clients op de IDP voor Tableau Desktop en Tableau Server of Tableau Cloud.De Tableau Desktop\-client moet [`PKCE`](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) inschakelen en `http://localhost`\-omleidingen gebruiken.
2. Maak de Tableau OAuth-configuratiebestanden.Zie [OAuth Configuration and Usage](https://tableau.github.io/connector-plugin-sdk/docs/oauth) (OAuth-configuratie en -gebruik) op [github](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth-documentatie op GitHub") voor informatie over hoe u dit kunt doen. Relevante voorbeelden vindt u [hier](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "OAuth-voorbeelden op GitHub.").Voorbeelden voor andere IDP's zijn van harte welkom.
    
    1. Zorg ervoor dat u het voorvoegsel '`custom_`' gebruikt voor OAuth Config-ID's van Tableau.
        
        **Opmerking:** OAuth-configuratie-ID's mogen maximaal 36 tekens lang zijn.Langere ID's genereren niet altijd een fout, maar werken niet.
    2. Als uw IDP de dynamische poort voor localhost ondersteunt, schakelt u `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL` uit.Als uw IDP dit niet ondersteunt, voeg dan verschillende localhost callback-URL's toe aan de toelatingslijst in het configuratiebestand en in de IDP.
3. Installeer op de pagina met site-instellingen de nieuwe Tableau OAuth-configuratiebestanden in de map `OAuthConfigs` die is gekoppeld aan elke toepassing op desktophosts (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) en op elke Tableau Server\- en Tableau Cloud\-site die OAuth gaat gebruiken.Zie [Aangepaste OAuth-configuraties op Tableau Desktop](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) en [OAuth-clients op siteniveau](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients) voor meer informatie.

## Verbinding maken met Impala

De gebruiker moet Aanmelden met OAuth selecteren, en de eerder geïnstalleerde OAuth-provider selecteren.

![](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/impala_oauth_connect.png)