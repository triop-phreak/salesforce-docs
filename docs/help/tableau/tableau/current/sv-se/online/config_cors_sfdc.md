---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87946e4003002c328af6c2906d0213e5add9474c0db4be10fc54786c0b50dd1f
title: Konfigurera CORS i Salesforce.com för Einstein Discover-integrering i Tableau Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/config_cors_sfdc.md
canonical_url: https://help.tableau.com/current/online/sv-se/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b7760c783e52af67cfe68f3a983530ebcac265e5df2cab4250626f2be8de93e
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera CORS i Salesforce.com för Einstein Discover-integrering i Tableau Cloud

I version 2021.1.0 lades möjligheten till att integrera Einstein Discovery-förutsägelser i Tableau-instrumentpaneler. Du kan göra det med hjälp av Einstein Discovery-tillägget för instrumentpaneler. Ett förhandskrav för detta är att du konfigurerar Cross-Origin Resource Sharing (CORS) i den Salesforce-organisation som har Tableau CRM och inkluderar den modell och de förutsägelser som ska användas.

Den här proceduren förklarar hur en administratör i en Salesforce.com-organisation skulle utföra den här konfigurationen. Mer information om CORS finns i Salesforce-dokumentationen [Configure Salesforce CORS Allowlist (Konfigurera godkännandelista för CORS)](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm).

## Konfigurera CORS för Einstein Discovery.

**Obs!** Den här proceduren dokumenterar processen i Salesforce Lightning. Om du använder det traditionella gränssnittet kan navigeringen se annorlunda ut, men konfigurationen är densamma.

1. Logga in på ditt utvecklarkonto för Salesforce.com, klicka på ditt användarnamn i det övre högra hörnet och välj Installation.
    
    ![En kugghjulsikon med verktygstipset Konfiguration.](/tableau/current/sv-se/online/sv-se/Img/config_oauth_einstein_cxapp_setup.png)
2. I den vänstra navigationskolumnen söker du efter ”cors” och väljer CORS .
    
    ![Sökfält med CORS inskrivet som sökord och CORS som sökresultat.](/tableau/current/sv-se/online/sv-se/Img/config_cors_einstein_search.png)
3. In CORS, i avsnittet Lista över tillåtna ursprung, klicka på Ny.
    
    ![Konfigurationsfönster för CORS som visar listan över tillåtna ursprung och en markör som hovrar över knappen Ny.](/tableau/current/sv-se/online/sv-se/Img/config_cors_einstein_new.png)
4. I Redigera CORS-lista över tillåtna ursprung anger du URL:en för Tableau Cloud, som startar med "https://".
    
    ![Konfigurationsfönster för CORS som visar inskrivet URL-mönster och en markör som hovrar över knappen Spara.](/tableau/current/sv-se/online/sv-se/Img/config_cors_einstein_allow_list.png)
    
    Mer information om URL-mönster finns i Salesforce-dokumentationen för utvecklare: [https://developer.salesforce.com/docs/atlas.sv-se.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.sv-se.chatterapi.meta/chatterapi/extend_code_cors.htm)
5. Klicka på Spara.