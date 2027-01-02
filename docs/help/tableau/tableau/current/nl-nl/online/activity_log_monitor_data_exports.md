---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76dd2cb350fa2629bc24e8c60ea10d927be66396482678c1a1f4ee672b46ef66
title: Data-export monitoren met behulp van het activiteitenlogboek
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/activity_log_monitor_data_exports.md
canonical_url: https://help.tableau.com/current/online/nl-nl/activity_log_monitor_data_exports.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 645919753d68fbacd5d148f3c89aeb1d21b80700e19fe8f6a6d095e80e6bb110
description: Identify which users exported data by monitoring Activity Log events.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data-export monitoren met behulp van het activiteitenlogboek

Het monitoren van hoe de data van uw bedrijf worden gebruikt, is een belangrijk onderdeel van uw werk als beheerder. Met het activiteitenlogboek kunt u de export van data in real time bekijken, zodat u de databeveiliging en naleving kunt handhaven.

In dit onderwerp wordt beschreven hoe beheerders verschillende gebeurtenistypen kunnen gebruiken om te zien welke gebruikers data hebben geëxporteerd, zoals:

- **Gepubliceerde inhoud downloaden:** dit verwijst naar het downloaden van werkmappen, databronnen en flows die op uw Tableau Cloud-site zijn gepubliceerd.
- **Toegang krijgen tot of exporteren van data uit gepubliceerde inhoud:** dit verwijst naar het exporteren van data uit gepubliceerde weergaven of dashboards. U kunt bijvoorbeeld een afbeelding van de weergave downloaden in de .png-indeling of data exporteren als een bestand met door komma's gescheiden waarden (.csv).

## Vereisten

Om het exporteren van data te kunnen monitoren, moeten de data in uw activiteitenlogboek een gestructureerde indeling hebben waarop query's kunnen worden uitgevoerd. Zorg ervoor dat aan de volgende vereisten wordt voldaan voordat u verdergaat:

- **Configuratie van het activiteitenlogboek:** stel het activiteitenlogboek in op het schrijven van logbestanden naar uw AWS S3-bucket.
- **Data importeren:** importeer de logbestanden die door het activiteitenlogboek zijn gegenereerd in een monitortool, zoals Splunk of Amazon EventBridge. U kunt ze ook importeren in een clouddatawarehouse zoals Snowflake of Google BigQuery. Het doel is om uw data in een indeling te krijgen die u eenvoudig kunt analyseren en waarop u eenvoudig query's kunt uitvoeren.

**Opmerking:** het proces voor het importeren van de data in uw activiteitenlogboek naar een datastore wordt in dit onderwerp niet behandeld. Raadpleeg [Activiteitenlogboek instellen](https://help.tableau.com/current/online/nl-nl/activity_log_setup.htm) en de documentatie voor uw gekozen dataplatform voor gedetailleerde instructies.

## Redenen om het exporteren van data te monitoren

Met het activiteitenlogboek kunt u het exporteren van data voor de volgende scenario's monitoren:

- **Verbeterde beveiliging en naleving:** stel vast of gevoelige informatie zonder toestemming is geëxporteerd. Zo zorgt u ervoor dat aan het interne beveiligingsbeleid en aan de externe wettelijke vereisten wordt voldaan, zoals GxP, AVG en HIPAA.
- **Datagovernance:** als u weet wie welke data exporteert, kunt u uw data-assets beter beheren. Met meer inzicht kunt u gevallen van datareplicatie, misbruik of onbedoelde wildgroei aan data opsporen. Zo weet u zeker dat uw beleid voor datagovernance wordt nageleefd.
- **Inzicht in gebruikersgedrag:** door patronen voor het exporteren van data te analyseren, kunt u zien hoe gebruikers met uw data omgaan. En dan kunt u beslissingen nemen over het beleid voor toegang tot data, gebieden identificeren waar extra training nodig is of manieren vinden om data gemakkelijker vindbaar te maken.

## Begrip van de exportgebeurtenissen in het activiteitenlogboek

We hebben nu besproken waarom het belangrijk is om het exporteren van data te monitoren en nu gaan we kijken hoe gebruikersacties in het activiteitenlogboek worden weergegeven. In dit gedeelte leert u de specifieke acties herkennen die gebruikers op een site uitvoeren en de bijbehorende gebeurtenissen in het activiteitenlogboek.

Afhankelijk van hoe de data zijn geëxporteerd, hebt u mogelijk een eindpuntfilter nodig voor het gebeurtenistype.

### Downloaden vanuit actiemenu's

In deze tabel ziet u hoe downloadacties die zijn uitgevoerd in Tableau Cloud-inhoudsmenu's worden weergegeven in het activiteitenlogboek.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 30%;"><col></colgroup><tbody><tr><th>Gebruikersinteractie</th><th>Naam van gebeurtenis in activiteitenlogboek</th><th>Eindpuntnaam (endpointName)</th></tr><tr><td>Werkmap downloaden</td><td><a href="https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>N.v.t.</td></tr><tr><td>Databron downloaden</td><td><a href="https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm#hist-download-datasource" class="xref">hist_download_datasource</a></td><td>N.v.t.</td></tr><tr><td>Flow downloaden</td><td><a href="https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm#hist-download-flow" class="xref">hist_download_flow</a></td><td>N.v.t.</td></tr></tbody></table>

**Voorbeeld**

Zien welke gebruikers een werkmap hebben geëxporteerd:

1. Open de monitortool die u hebt ingesteld, zoals Splunk of Amazon EventBridge.
2. Filter op `endpointName = hist_download_workbook`.

![Er wordt een vervolgkeuzemenu weergegeven met opties om een werkmap te bewerken, delen, downloaden en verplaatsen.](/tableau/current/nl-nl/online/nl-nl/Img/export_from_action_menu.png)

### Exporteren vanuit weergaven

In deze tabel ziet u hoe exportacties die zijn uitgevoerd op weergaven worden weergegeven in het activiteitenlogboek. Zie [Weergaven en werkmappen downloaden](https://help.tableau.com/current/pro/desktop/nl-nl/export.htm) in de Help van Tableau Desktop en webauthoring voor meer informatie over specifieke exportindelingen.

**Opmerking:** het activiteitenlogboek registreert geen exports (zoals PNG, CSV of PDF) die zijn gestart met behulp van de Tableau REST API.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 30%;"><col></colgroup><tbody><tr><th>Gebruikersinteractie</th><th>Naam van gebeurtenis in activiteitenlogboek</th><th>Eindpuntnaam (endpointName)</th></tr><tr><td>Samenvattingsdata exporteren</td><td><a href="https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm#hist-export-summary-data" class="xref">hist_export_summary_data</a></td><td>N.v.t.</td></tr><tr><td>Onderliggende data exporteren</td><td><a href="https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm#hist-export-underlying-data" class="xref">hist_export_underlying_data</a></td><td>N.v.t.</td></tr><tr><td>Werkmap exporteren*</td><td><a href="https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>N.v.t.</td></tr><tr><td>Exporteren naar afbeelding</td><td><a href="https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-image-server</td></tr><tr><td>Exporteren naar kruistabel*</td><td><a href="https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-excel-server</td></tr><tr><td>Exporteren naar CSV*</td><td><a href="https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-csvserver</td></tr><tr><td>Exporteren naar PDF*</td><td><a href="https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-pdf-server</td></tr><tr><td>Exporteren naar PowerPoint*</td><td><a href="https://help.tableau.com/current/online/nl-nl/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.power-point-export-server</td></tr></tbody></table>

\*Er wordt een bevestigingsvenster weergegeven voor deze downloadindeling. Als gebruikers doorgaan, wordt er een `getSessionTempFile`\-eindpunt vastgelegd in de logboeken. Er wordt geen waarde vastgelegd als gebruikers het dialoogvenster sluiten zonder te bevestigen.

**Voorbeeld**

Gebruikers zoeken die naar CSV hebben geëxporteerd:

1. Open de monitortool die u hebt ingesteld, zoals Splunk of Amazon EventBridge.
2. Filter op de volgende waarden:
    
    1. `eventType = vizql_http_request`.
    2. `endpointName = executeCommand.tabsrv.export-crosstab-to-csvserver`.
    3. `endpointName = getSessionTempFile`.

![Een vervolgkeuzemenu bevat opties voor bestandsindelingen, zoals afbeelding, data of PDF.](/tableau/current/nl-nl/online/nl-nl/Img/export_from_view.png)