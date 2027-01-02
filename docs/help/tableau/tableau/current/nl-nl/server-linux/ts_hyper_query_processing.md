---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 786c8c42d8364f095f6c82fff889bac975d442700baa11d0c3ccf5ecb5aa929d
title: Hyper Query Processing (Bèta)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_hyper_query_processing.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_hyper_query_processing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f32ebfca82328fb2a46b81a6725d3a87e4ab1c5b0f048235b20d3d63f9d11f85
description: Understand and enable Hyper Query Processing (Beta) for the CDP connector.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hyper Query Processing (Bèta)

**Opmerking:** omdat Hyper Query Processing een bètaversie is, kan de naam nog veranderen voordat het product algemeen wordt uitgebracht.

De CDP-connector (Customer Data Platform) wordt nu aangestuurd door de Hyper Query Processing-engine. Deze connector ondersteunt interactieve analyse met snelle verwerking van dataquery's en vereenvoudigt het maken van verbindingen met data voor snellere dataverkenning. De Hyper Query Processing-engine versnelt de querytijd bij het opvragen van Customer Data Platform-data uit Tableau met liveverbindingen en Tableau-data-extracten.

> [!IMPORTANT]
> 
> **Bètafunctie:** de bètafunctie van Hyper Query Processing biedt extra functionaliteit zonder kosten. U kunt deze service naar eigen goeddunken uitproberen. Elk gebruik van de bètaservice is onderworpen aan de toepasselijke voorwaarden voor bètaservices, die beschikbaar zijn op [Overeenkomsten en voorwaarden](https://www.salesforce.com/company/legal/agreements/) (in het Engels).

## Hyper Query Processing inschakelen in Tableau Server

Voer de volgende stappen uit om Hyper Query Processing in te schakelen.

1\. Maak verbinding met Salesforce CDP.

2\. Volg de instructies op het scherm om het hyper-jdbc-stuurprogramma te installeren.

`-Salesforce-cdp-hyper-beta-1.15.0.jar` of download het .jar-bestand [hier](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases).

3\. Verplaats het gedownloade bestand naar een van de volgende directorypaden, afhankelijk van uw systeem.

Windows - `C:\Program Files\Tableau\Drivers`

macOS - `/Users/[user]/Library/Tableau/Drivers`

4\. Nadat u het stuurprogramma naar het juiste pad hebt verplaatst, maakt u opnieuw verbinding. Uw Customer Data Platform-connector is klaar voor gebruik in Tableau Server.

**Opmerking:** de ondersteuning van Hyper Query Processing is een bètaversie. Deze ondersteuning is beschikbaar voor Tableau Server. Tableau Desktop en Tableau Online worden vanaf december 2022 ondersteund. Deze datums zijn onder voorbehoud.

### Zie ook

- Tableau Help: [Tableau Server verbinden met Customer Data Platform](https://help.tableau.com/current/server-linux/nl-nl/config_oauth_sfdc_cdp.htm) (in het Engels)
- Help voor Salesforce: [Tableau instellen in Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_US) (in het Engels)
- Help voor Salesforce: [Customer Data Platform inschakelen in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_US) (in het Engels)
- Help voor Salesforce: [Data van Customer Data Platform gebruiken in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_US) (in het Engels)