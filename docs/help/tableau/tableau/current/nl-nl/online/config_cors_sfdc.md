---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8a43228d33f86d13a74a92e049d85052f8894b1b1f9187351d0ea85c0a7ac4f
title: CORS configureren in Salesforce.com voor Einstein Discovery-integratie in Tableau Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/config_cors_sfdc.md
canonical_url: https://help.tableau.com/current/online/nl-nl/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e85a60c6f262aa81908ea78e30ada34b2e15b350cd08afa47e429c91652b31ee
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# CORS configureren in Salesforce.com voor Einstein Discovery-integratie in Tableau Cloud

In versie 2021.1.0 is de mogelijkheid toegevoegd om Einstein Discovery-voorspellingen te integreren in Tableau Dashboards. U kunt dit doen met behulp van de Einstein Discovery-dashboarduitbreiding. Een vereiste hiervoor is het configureren van Cross-Origin Resource Sharing (CORS) in de Salesforce-organisatie die Tableau CRM host en het model en de voorspellingen omvat die zullen worden gebruikt.

In deze procedure wordt uitgelegd hoe een beheerder in een Salesforce.com-organisatie deze configuratie zou uitvoeren. Meer informatie over CORS vindt u in de Salesforce-documentatie, [Salesforce CORS-toelatingslijst configureren](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Configureer CORS voor Einstein Discovery.

**Opmerking:** in deze procedure wordt het proces in Salesforce Lightning beschreven. Als u de traditionele interface gebruikt, kan de navigatie anders zijn. De configuratie is echter hetzelfde.

1. Meld u aan bij uw Salesforce.com-ontwikkelaarsaccount, klik rechtsboven op uw gebruikersnaam en selecteer vervolgens Configuratie.
    
    ![Een tandwielpictogram met knopinfo en de tekst Instellingen.](/tableau/current/nl-nl/online/nl-nl/Img/config_oauth_einstein_cxapp_setup.png)
2. Zoek in de linkernavigatiekolom naar "cors" en selecteer CORS.
    
    ![Zoekveld met CORS ingevoerd als een zoekterm en het CORS-zoekresultaat dat wordt weergegeven.](/tableau/current/nl-nl/online/nl-nl/Img/config_cors_einstein_search.png)
3. Klik in CORS in de sectie Lijst met toegestane oorsprong op Nieuw.
    
    ![CORS-configuratievenster met de Lijst met toegestane oorsprong en een cursor die de knop Nieuw aanwijst.](/tableau/current/nl-nl/online/nl-nl/Img/config_cors_einstein_new.png)
4. Voer in CORS-lijst met toegestane oorsprong bewerken de URL van Tableau Cloud in, beginnend met "https://".
    
    ![CORS-configuratievenster waarin een oorspronkelijk URL-patroon is ingevoerd en een cursor die de knop Opslaan aanwijst.](/tableau/current/nl-nl/online/nl-nl/Img/config_cors_einstein_allow_list.png)
    
    Voor meer informatie over het URL-patroon raadpleegt u de Salesforce-ontwikkelaarsdocumentatie: [https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend_code_cors.htm)
5. Klik op Opslaan.