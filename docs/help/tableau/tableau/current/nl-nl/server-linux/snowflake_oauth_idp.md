---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b297e8f3f9ddc293fb8d2880366972bab0660b0b7ff2c177fad37d0495e8a252
title: Externe OAuth voor Snowflake
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/snowflake_oauth_idp.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/snowflake_oauth_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00837184edf41b2ad9a5a2b7fd87eea796390bb76b76b102a4fa9fa5aa065da3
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

![](/tableau/current/nl-nl/server-linux/nl-nl/Img/snowflake_connect_oauth.png)

## Okta

Als u Okta gebruikt, kunt u beter een 'aangepaste autorisatieserver' gebruiken in plaats van de 'org-autorisatieserver'. De aangepaste autorisatieservers zijn flexibeler. Er wordt standaard een aangepaste autorisatieserver gemaakt, die Standaard wordt genoemd. De autorisatie-URL ziet er ongeveer als volgt uit:

`https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize`

![okta-dashboard](/tableau/current/nl-nl/server-linux/nl-nl/Img/athena_okta.png)