---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9a767d2ff7a5da9cafe5762be0cf1cf9aeb44766563abac527c3f24f97eedfb
title: Hyper Query Processing (beta)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_hyper_query_processing.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_hyper_query_processing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bd355b44374400e61ab693a8641c99e03a0300b6e02aab6b184ac17bce0bdb8
description: Understand and enable Hyper Query Processing (Beta) for the CDP connector.
---
[Hoppa till huvudinnehåll](#main-content)

# Hyper Query Processing (beta)

**Obs!** Eftersom Hyper Query Processing är en betaversion kan namnet ändras före allmän utgåva.

Customer Data Platform-kopplingen (CDP) drivs nu med Hyper Query Processing-motorn. Den har stöd för interaktiv analys med snabb bearbetning av datafrågor och förenklar upplevelsen med anslutning till data för snabbare datautforskning. Hyper Query Processing-motorn accelererar frågetiden när man söker efter data på kunddataplattformar från Tableau med liveanslutningar och Tableau-dataextrakt.

> [!IMPORTANT]
> 
> **Betafunktion:** Betafunktionen för Hyper Query Processing erbjuder extra funktionalitet utan kostnad. Du kan välja att prova den här tjänsten efter eget gottfinnande. All användning av betatjänsten är föremål för de tillämpliga villkoren för betatjänster som kan läsas i [Avtal och villkor](https://www.salesforce.com/company/legal/agreements/).

## Aktivera Hyper Query Processing i Tableau Server

Slutför stegen nedan för att aktivera Hyper Query Processing.

1\. Anslut till Salesforce CDP

2\. Följ anvisningarna på skärmen för att installera hyper jdbc-drivrutinen.

`-Salesforce-cdp-hyper-beta-1.15.0.jar` eller ladda ner .jar-filen [här](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases).

3\. Flytta den nedladdade filen till någon av följande katalogsökvägar beroende på systemet.

Windows – `C:\Program Files\Tableau\Drivers`

macOS – `/Users/[user]/Library/Tableau/Drivers`

4\. Anslut igen efter att drivrutinen har flyttats till rätt sökväg. Kopplingen till kunddataplattformar är redo att användas i Tableau Server.

**Obs!** Support för Hyper Query Processing befinner sig i ett betastadie. Det finns tillgängligt för Tableau Server. Tableau Desktop och Tableau Online kommer att få stöd från december 2022. Dessa datum kan komma att ändras.

### Se även

- Tableau-hjälp: [Ansluta Tableau Server till kunddataplattformen](https://help.tableau.com/current/server-linux/sv-se/config_oauth_sfdc_cdp.htm)
- Salesforce-hjälpen: [Set Up Tableau in Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_US) (Konfigurera Tableau i Kunddataplattform)
- Salesforce-hjälpen: [Enable Customer Data Platform in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_US) (Aktivera Kunddataplattform i Tableau)
- Salesforce-hjälpen: [Using Customer Data Platform Data in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_US) (Använda data från Kunddataplattform i Tableau)