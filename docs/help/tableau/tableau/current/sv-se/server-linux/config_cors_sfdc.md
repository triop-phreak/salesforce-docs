---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89bef798be4ea172c5e736451d69895a49fc593b3b68fb9e809dcd6bf2333c16
title: Konfigurera CORS i Salesforce.com för Einstein Discover Integration i Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/config_cors_sfdc.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa9551a18899933d96c0de5d8409b925807cd12fde2c2cc8260bebddbfe81106
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera CORS i Salesforce.com för Einstein Discover Integration i Tableau Server

I version 2021.1.0 lades möjligheten till att integrera Einstein Discovery-förutsägelser i Tableau-instrumentpaneler. Du kan göra det med hjälp av Einstein Discovery-tillägget för instrumentpaneler. Ett förhandskrav för detta är att du konfigurerar Cross-Origin Resource Sharing (CORS) i den Salesforce-organisation som har Tableau CRM och inkluderar den modell och de förutsägelser som ska användas.

Den här proceduren förklarar hur en administratör i en Salesforce.com-organisation skulle utföra den här konfigurationen. Mer information om CORS finns i Salesforce-dokumentationen [Configure Salesforce CORS Allowlist (Konfigurera godkännandelista för CORS)](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Konfigurera CORS för Einstein Discovery.

**Obs!** Den här proceduren dokumenterar processen i Salesforce Lightning. Om du använder det traditionella gränssnittet kan navigeringen se annorlunda ut, men konfigurationen är densamma.

1. Logga in på ditt utvecklarkonto för Salesforce.com, klicka på ditt användarnamn i det övre högra hörnet och välj Installation.
    
    ![En kugghjulsikon med verktygstipset Konfiguration.](/tableau/current/sv-se/server-linux/sv-se/Img/config_oauth_einstein_cxapp_setup.png)
2. I den vänstra navigationskolumnen söker du efter ”cors” och väljer CORS .
    
    ![Sökfält med CORS inskrivet som sökord och CORS som sökresultat.](/tableau/current/sv-se/server-linux/sv-se/Img/config_cors_einstein_search.png)
3. In CORS, i avsnittet Lista över tillåtna ursprung, klicka på Ny.
    
    ![Konfigurationsfönster för CORS som visar listan över tillåtna ursprung och en markör som hovrar över knappen Ny.](/tableau/current/sv-se/server-linux/sv-se/Img/config_cors_einstein_new.png)
4. I Redigera CORS-lista över tillåtna ursprung, anger du URL:en för din Tableau-server som startar med https://.
    
    ![Konfigurationsfönster för CORS som visar inskrivet URL-mönster och en markör som hovrar över knappen Spara.](/tableau/current/sv-se/server-linux/sv-se/Img/config_cors_einstein_allow_list.png)
    
    Mer information om URL-mönster finns i Salesforce-dokumentationen för utvecklare: [https://developer.salesforce.com/docs/atlas.sv-se.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.sv-se.chatterapi.meta/chatterapi/extend_code_cors.htm)
5. Klicka på Spara.