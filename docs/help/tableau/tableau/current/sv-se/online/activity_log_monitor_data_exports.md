---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a065a660ad373970c85a3e97ce2231761119dd68a3da9ccf8f59b7f556eaf1e8
title: Övervaka dataexporter med hjälp av aktivitetsloggen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/activity_log_monitor_data_exports.md
canonical_url: https://help.tableau.com/current/online/sv-se/activity_log_monitor_data_exports.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 721250bb563e6c3a4f1508ec1d5cf3dd02924dd291699b3adfe364bcf66d6d4a
description: Identify which users exported data by monitoring Activity Log events.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Övervaka dataexporter med hjälp av aktivitetsloggen

Att övervaka hur företagets data används är en viktig del av att vara administratör. Med hjälp av aktivitetsloggen kan du se dataexporter i realtid för att upprätthålla datasäkerhet och efterlevnad.

I det här avsnittet beskriver vi hur administratörer kan använda olika händelsetyper för att se vilka användare som har exporterat data, inklusive följande:

- **Ladda ner publicerat innehåll:** Avser nedladdningen av arbetsböcker, datakällor och flöden som har publicerats på Tableau Cloud-platsen.
- **Åtkomst till eller export av data från publicerat innehåll:** Avser export av data från publicerade vyer eller instrumentpaneler. Du kan till exempel ladda ner en bild av vyn i .png-format eller exportera data som en fil med kommaseparerade värden (.csv).

## Förutsättningar

Dina aktivitetsloggdata måste vara i ett strukturerat och sökbart format för att du ska kunna övervaka dataexporter. Kontrollera att följande krav är uppfyllda innan du fortsätter:

- **Konfiguration av aktivitetslogg:** Konfigurera aktivitetsloggen för att skriva loggfiler till AWS S3-bucketen.
- **Dataimport:** Importera loggfilerna som genereras av aktivitetsloggen till ett övervakningsverktyg, som Splunk eller Amazon EventBridge. Alternativt kan du importera dem till ett molndatalager som Snowflake eller Google BigQuery. Målet är att överföra dina data till ett format som du enkelt kan fråga och analysera.

**Obs!** Processen att importera aktivitetsloggdata till ett datalager beskrivs inte i det här avsnittet. Detaljerade anvisningar finns i [Konfigurera aktivitetsloggen](https://help.tableau.com/current/online/sv-se/activity_log_setup.htm) och dokumentationen för den valda dataplattformen.

## Anledningar till att övervaka dataexporter

Du kan använda aktivitetsloggen för att övervaka dataexporter för följande scenarier:

- **Förbättrad säkerhet och efterlevnad:** Identifiera om känslig information har exporterats utan auktorisering. Detta bidrar till att säkerställa att interna säkerhetspolicyer och externa krav på regelefterlevnad uppfylls, till exempel GxP, GDPR eller HIPAA.
- **Datastyrning:** Att veta vem som exporterar vilka data hjälper dig att ha kontroll över datatillgångarna. Med ökad synlighet kan du identifiera datareplikering, missbruk eller oavsiktlig dataspridning. På så sätt kan du se till att datastyrningsprinciperna följs.
- **Förstå användarbeteende:** Genom att analysera dataexportmönster kan du se hur användarna interagerar med dina data. Det kan hjälpa dig att fatta beslut om principer för dataåtkomst och identifiera områden för ytterligare utbildning eller sätt att göra data lättare att hitta.

## Förstå exporthändelser i aktivitetsloggen

Vi har redogjort varför det är viktigt att övervaka dataexporter, men nu ska vi beskriva hur användaråtgärder visas i aktivitetsloggen. Det här avsnittet hjälper dig att identifiera de specifika åtgärder som användare utför på en plats och motsvarande aktivitetslogghändelser.

Du kan behöva ett slutpunktsfilter för händelsetypen, beroende på hur data exporterades.

### Ladda ner från åtgärdsmenyer

Den här tabellen visar hur nedladdningsåtgärder som vidtas i Tableau Cloud-innehållsmenyer visas i aktivitetsloggen.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 30%;"><col></colgroup><tbody><tr><th>Användarinteraktion</th><th>Händelsenamn i aktivitetsloggen</th><th>Slutpunktsnamn (endpointName)</th></tr><tr><td>Ladda ner arbetsbok</td><td><a href="https://help.tableau.com/current/online/sv-se/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>Ej tillämpligt</td></tr><tr><td>Ladda ner datakälla</td><td><a href="https://help.tableau.com/current/online/sv-se/activity_log_schema.htm#hist-download-datasource" class="xref">hist_download_datasource</a></td><td>Ej tillämpligt</td></tr><tr><td>Ladda ner flöde</td><td><a href="https://help.tableau.com/current/online/sv-se/activity_log_schema.htm#hist-download-flow" class="xref">hist_download_flow</a></td><td>Ej tillämpligt</td></tr></tbody></table>

**Exempel**

Så här ser du vilka användare som har exporterat en arbetsbok:

1. Öppna det övervakningsverktyg som du har konfigurerat, till exempel Splunk eller Amazon EventBridge.
2. Filtrera efter `endpointName = hist_download_workbook`.

![En listrutemeny som visar alternativ för att redigera, dela, ladda ner och flytta en arbetsbok.](/tableau/current/sv-se/online/sv-se/Img/export_from_action_menu.png)

### Exportera från vyer

Den här tabellen visar hur exportåtgärder som vidtas i vyer visas i aktivitetsloggen. Mer information om specifika exportformat finns i [Ladda ner vyer och arbetsböcker](https://help.tableau.com/current/pro/desktop/sv-se/export.htm) i hjälpen för Tableau Desktop och webbredigering.

**Obs!** Aktivitetsloggen registrerar inte exporter (t.ex. PNG, CSV eller PDF) som initierats via Tableau REST API.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 30%;"><col></colgroup><tbody><tr><th>Användarinteraktion</th><th>Händelsenamn i aktivitetsloggen</th><th>Slutpunktsnamn (endpointName)</th></tr><tr><td>Exportera sammanfattningsdata</td><td><a href="https://help.tableau.com/current/online/sv-se/activity_log_schema.htm#hist-export-summary-data" class="xref">hist_export_summary_data</a></td><td>Ej tillämpligt</td></tr><tr><td>Exportera underliggande data</td><td><a href="https://help.tableau.com/current/online/sv-se/activity_log_schema.htm#hist-export-underlying-data" class="xref">hist_export_underlying_data</a></td><td>Ej tillämpligt</td></tr><tr><td>Exportera arbetsbok*</td><td><a href="https://help.tableau.com/current/online/sv-se/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>Ej tillämpligt</td></tr><tr><td>Exportera till bild</td><td><a href="https://help.tableau.com/current/online/sv-se/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-image-server</td></tr><tr><td>Exportera till korstabell*</td><td><a href="https://help.tableau.com/current/online/sv-se/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-excel-server</td></tr><tr><td>Exportera till CSV*</td><td><a href="https://help.tableau.com/current/online/sv-se/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-csvserver</td></tr><tr><td>Exportera till PDF*</td><td><a href="https://help.tableau.com/current/online/sv-se/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-pdf-server</td></tr><tr><td>Exportera till PowerPoint*</td><td><a href="https://help.tableau.com/current/online/sv-se/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.power-point-export-server</td></tr></tbody></table>

\*En bekräftelsedialogruta visas för det här nedladdningsformatet. Om användarna fortsätter registreras en `getSessionTempFile`\-slutpunkt i loggarna. Inget värde registreras om användarna stänger dialogrutan utan att bekräfta.

**Exempel**

Så här identifierar du användare som har exporterat till CSV:

1. Öppna det övervakningsverktyg som du har konfigurerat, till exempel Splunk eller Amazon EventBridge.
2. Filtrera efter följande värden:
    
    1. `eventType = vizql_http_request`.
    2. `endpointName = executeCommand.tabsrv.export-crosstab-to-csvserver`.
    3. `endpointName = getSessionTempFile`.

![En listrutemeny som innehåller alternativ för filformat, som bild, data eller PDF.](/tableau/current/sv-se/online/sv-se/Img/export_from_view.png)