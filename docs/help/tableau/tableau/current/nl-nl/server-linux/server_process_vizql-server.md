---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1ce35d053cefe7a518d7b56aad0275b59a6540003fa14b5822d270cc61fd24b
title: Tableau Server - VizQL Server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_vizql-server.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_vizql-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82f870b58159bae48eee856bf1a3bd1caa597021c432b32b728465ba67f3c42a
description: De VizQL Server laadt en rendert weergaven, berekent en voert query's uit
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - VizQL Server

De VizQL Server laadt en rendert weergaven, berekent en voert query's uit. Om een hoge beschikbaarheid voor het VizQL Server-proces te bereiken, configureert u een of meer instanties die op meerdere knooppunten worden uitgevoerd.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>VizQL Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van het VizQL Server-proces is zichtbaar op de statuspagina. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het VizQL Server-proces bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizqlserver</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Wat gebeurt er als een VizQL Server-proces mislukt? Als er maar één VizQL Server-proces is en dit mislukt, kan Tableau Server geen weergaven meer renderen. Voor hoge beschikbaarheid is het nodig om redundante VizQL-processen te configureren. Een vrij typische configuratie bestaat uit twee tot vier VizQL Server-processen op elk knooppunt.

Hiermee wordt tegelijkertijd voldaan aan de behoefte aan hoge beschikbaarheid en schaalbaarheid. Als er meerdere VizQL Server-processen actief zijn, zal het uitvallen van één enkel proces resulteren in het mislukken van alle aanvragen en het verlies van sessiedata op het moment van de storing. Toekomstige verzoeken worden doorgestuurd naar de andere werkende VizQL Server-processen op het Tableau Server-cluster.

## VizQL Server-geheugenbewaking

**Belangrijk:** als best practice raden we u aan de instellingen op de standaardwaarden te laten staan, tenzij u hiertoe opdracht krijgt van de technische ondersteuning van Tableau.

Vanaf versie 2026.2.0 monitort VizQL Server het geheugengebruik en worden inactieve sessies indien nodig afgesloten.

### Hoe VizQL Server het geheugengebruik bewaakt

In Tableau Server versie 2026.2.0 en hoger is de sleutel `[native_api.close_old_sessions_if_memory_pressure_high](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#close_old_sessions_if_memory_pressure_high)` ingesteld op `true`. Als deze instelling is ingeschakeld, controleert VizQL Server het geheugengebruik telkens wanneer een nieuwe sessie wordt gemaakt. Als het geheugengebruik de drempelwaarde overschrijdt die is gedefinieerd door `native_api.max_memory_pressure_percentage`, worden de oudste inactieve sessies gesloten om het geheugengebruik te verminderen. Hoe hoger het geheugengebruik, hoe agressiever oude inactieve sessies worden gesloten. Sessies die actief in gebruik zijn waarbij de gebruiker interactie heeft met een weergave, worden nooit gesloten. Het terugclaimen van geheugen gebeurt op de achtergrond en vertraagt of blokkeert het maken van nieuwe sessies niet.

De VizQL-monitoring van het geheugengebruik is afhankelijk van verschillende, op elkaar inwerkende configuratiesleutels:

| Configuratiesleutel | Type | Standaard | Beschrijving |
| --- | --- | --- | --- |
| `native_api.memory_limit_enabled` | Tekenreeks | `true` | Bepaalt of geheugenbewaking plaatsvindt. Als dit is ingesteld op `false`, vindt er geen geheugenbewaking plaats. |
| `native_api.close_old_sessions_if_memory_pressure_high` | Tekenreeks | `true` | Bepaalt of oude, inactieve sessies worden gesloten als het geheugen vol is. |
| `native_api.max_memory_pressure_percentage` | Geheel getal | `90` | Het geheugengebruikspercentage waarmee het proactief opnieuw claimen van sessies begint. (De vergelijkingsbasis is de limiet van het procesgeheugen, die wordt geregeld door `native_api.memory_limit_per_process_gb` of `native_api.memory_limit_per_process_percentage`). |
| `native_api.goal_memory_pressure_percentage` | Geheel getal | `80` | Het percentage doelgeheugengebruik dat wordt geprobeerd te behalen bij opnieuw claimen. Moet kleiner zijn dan `max_memory_pressure_percentage`. |
| `native_api.memory_limit_per_process_gb` | Geheel getal | `0` | Een absolute geheugenlimiet in gigabytes per proces. |
| `native_api.memory_limit_per_process_percentage` | Geheel getal | `70` | Een percentage van het totale fysieke geheugen om de geheugenlimiet van het proces te berekenen. Alleen gebruikt als `native_api.memory_limit_per_process_gb` == 0. |
|   |   |   |   |