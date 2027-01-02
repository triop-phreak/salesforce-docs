---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cef5fc4f8e9026c74e7bd43cb47db7518afbe9e46fe0d6031f82f34439461ac0
title: CORS configureren in Salesforce.com voor Einstein Discovery-integratie in Tableau Server
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/config_cors_sfdc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7be7eaab29fdf3f3c13f0a47c1966e771dccd5975112116a6ae4e9074f04959e
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[Doorgaan naar hoofdinhoud](#main-content)

# CORS configureren in Salesforce.com voor Einstein Discovery-integratie in Tableau Server

In versie 2021.1.0 is de mogelijkheid toegevoegd om Einstein Discovery-voorspellingen te integreren in Tableau Dashboards. U kunt dit doen met behulp van de Einstein Discovery-dashboarduitbreiding. Een vereiste hiervoor is het configureren van Cross-Origin Resource Sharing (CORS) in de Salesforce-organisatie die Tableau CRM host en het model en de voorspellingen omvat die zullen worden gebruikt.

In deze procedure wordt uitgelegd hoe een beheerder in een Salesforce.com-organisatie deze configuratie zou uitvoeren. Meer informatie over CORS vindt u in de Salesforce-documentatie, [Salesforce CORS-toelatingslijst configureren](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Configureer CORS voor Einstein Discovery.

**Opmerking:** in deze procedure wordt het proces in Salesforce Lightning beschreven. Als u de traditionele interface gebruikt, kan de navigatie anders zijn. De configuratie is echter hetzelfde.

1. Meld u aan bij uw Salesforce.com-ontwikkelaarsaccount, klik rechtsboven op uw gebruikersnaam en selecteer vervolgens Configuratie.
    
    ![Een tandwielpictogram met knopinfo en de tekst Instellingen.](/tableau/next/nl-nl/server-linux/nl-nl/Img/config_oauth_einstein_cxapp_setup.png)
2. Zoek in de linkernavigatiekolom naar "cors" en selecteer CORS.
    
    ![Zoekveld met CORS ingevoerd als een zoekterm en het CORS-zoekresultaat dat wordt weergegeven.](/tableau/next/nl-nl/server-linux/nl-nl/Img/config_cors_einstein_search.png)
3. Klik in CORS in de sectie Lijst met toegestane oorsprong op Nieuw.
    
    ![CORS-configuratievenster met de Lijst met toegestane oorsprong en een cursor die de knop Nieuw aanwijst.](/tableau/next/nl-nl/server-linux/nl-nl/Img/config_cors_einstein_new.png)
4. Voer in CORS-lijst met toegestane oorsprong bewerken de URL van de Tableau-server in, beginnend met "https://".
    
    ![CORS-configuratievenster waarin een oorspronkelijk URL-patroon is ingevoerd en een cursor die de knop Opslaan aanwijst.](/tableau/next/nl-nl/server-linux/nl-nl/Img/config_cors_einstein_allow_list.png)
    
    Voor meer informatie over het URL-patroon raadpleegt u de Salesforce-ontwikkelaarsdocumentatie: [https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend_code_cors.htm)
5. Klik op Opslaan.