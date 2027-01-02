---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7cc8a0366ca83c88d2a782386ec48c38216d3b7d5a80f91c0d57cb517170c9d
title: Externe OAuth voor Snowflake
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/snowflake_oauth_idp.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/snowflake_oauth_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5d04f73c9723d5164d367c7a8da8c770b3447e46676df90d357183313271bb0
description: Configure external OAuth to federate identity from an IdP to Snowflake.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Externe OAuth voor Snowflake

Vanaf Tableau 2024.3 kunt u OAuth 2.0/OIDC gebruiken om de identiteit van een externe identiteitsprovider te federeren naar Snowflake.

Afhankelijk van de identiteitsprovider zijn er verschillende stappen nodig om de integratie te configureren. Dit is een algemeen overzicht om u te helpen bij uw configuratie, maar in dit overzicht staan niet de benodigde details die u in de documentatie van uw identiteitsprovider vindt. Wij gaan ervan uit dat u bekend bent met het configureren van OAuth en dat u de technische details begrijpt die nodig zijn voor het instellen van verificatie met een externe identiteitsprovider.

## IDP op Snowflake configureren

Zie [Overzicht van extern OAuth](https://docs.snowflake.com/en/user-guide/oauth-ext-overview) in het Help-systeem van Snowflake voor informatie over het configureren van uw IDP.

## De IDP op Tableau configureren

1. Maak OAuth-clients op de IdP voor Tableau Desktop en voor Tableau Cloud of Tableau Server. De Desktop-client schakelt [PKCE](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) in en maakt gebruik van `http://localhost`\-omleidingen.
2. Maak het Tableau OAuth-configuratiebestand. Zie [OAuth Configuration and Usage](https://tableau.github.io/connector-plugin-sdk/docs/oauth) (OAuth-configuratie en -gebruik) op [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth) voor informatie over hoe u dit kunt doen. Relevante voorbeelden vindt u [hier](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth). Aanvullende voorbeelden voor andere IDP's zijn van harte welkom.
    
    - Zorg ervoor dat u bij Tableau OAuth-configuratie-ID's het voorvoegsel 'custom\_' gebruikt.
        
        **Opmerking:** OAuth-configuratie-ID's mogen maximaal 36 tekens lang zijn. Langere ID's genereren niet altijd een fout, maar werken niet.
    - Als uw IDP de dynamische poort voor localhost ondersteunt, schakel dan `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL` uit. Als uw IdP dit niet ondersteunt, voeg dan verschillende localhost callback-URL's toe aan de toelatingslijst in het configuratiebestand en in de IdP.
3. Installeer het nieuwe Tableau OAuth-configuratiebestand in de map OAuthConfigs die is gekoppeld aan elke toepassing op desktophosts (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) en op elke Tableau Server- en Tableau Cloud-site die OAuth gaat gebruiken, via de pagina met site-instellingen. Zie [Aangepaste OAuth-configuraties op Tableau Desktop](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) en [OAuth-clients op siteniveau](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients) voor meer informatie.

## Verbinding maken met Snowflake

Wanneer u verbinding maakt, moet u OAuth selecteren en de eerder geïnstalleerde OAuth-configuratie kiezen.

![](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/snowflake_connect_oauth.png)

## Okta

Als u Okta gebruikt, kunt u beter een 'aangepaste autorisatieserver' gebruiken in plaats van de 'org-autorisatieserver'. De aangepaste autorisatieservers zijn flexibeler. Er wordt standaard een aangepaste autorisatieserver gemaakt, die Standaard wordt genoemd. De autorisatie-URL ziet er ongeveer als volgt uit:

`https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize`

![okta-dashboard](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/athena_okta.png)