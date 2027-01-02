---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e24235c57a09717eb533a0a629c362cbe95a8af55b1a4dc7887b0e9f13a72bfc
title: Tableau - Statistische service
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server_process_statistical_service.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server_process_statistical_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1e2ba2a699c39cd846e331e2f9540b7ccd9c5cb62017efeb9ca1f45b75b47be
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau - Statistische service

De statistische service van Tableau beheert de statistische engine voor Data uitleggen en prognosemodelleringsfuncties op Tableau Server. Deze service is beschikbaar in Tableau Server vanaf versie 2022.1 tot en met versie 2023.1.x.

**Opmerking:** De statistische service is in versie 2023.3.0 buiten gebruik gesteld en wordt niet langer weergegeven op de statuspagina of in de uitvoer van de opdracht tsm status.

## Serverconfiguratie

De statistische service van Tableau wordt automatisch geïnstalleerd op elk knooppunt waarop VizQL is geïnstalleerd.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Statistical Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van het Tableau Statistical Service-proces is zichtbaar op de statuspagina en kan worden bekeken via de TSM CLI. Zie <a href="https://help.tableau.com/current/server/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Tableau Statistical Service bevinden zich in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>statsservice</code>. Zie <a href="https://help.tableau.com/current/server/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

## Impact als de statistische service van Tableau uitvalt

Als de statistische service van Tableau niet meer werkt, is Data uitleggen niet meer beschikbaar en worden weergaven met berekeningen met de prognosefuncties MODEL\_PERCENTILE en MODEL\_QUANTILE niet weergegeven.

## Prestaties

Als Data uitleggen of prognosemodelleringsfuncties op Tableau Server vaker worden gebruikt, kunt u baat hebben bij het installeren van extra instanties van de statistische service van Tableau op knooppunten waarop VizQL wordt uitgevoerd. Zie [Knooppunten configureren](https://help.tableau.com/current/server/nl-nl/config_nodes.htm) voor meer informatie over het configureren van de topologie van een Tableau Server\-knooppunt.

## Logboekbestanden

De statistische service maakt twee sets logboekbestanden aan:

- `control_statsservice*.log`: deze logboeken bevatten informatie over het starten en inschakelen van de service.
- `stdout_statsservice_*.log`: deze logboeken bevatten informatie over de status en fouten.

Zie [Tableau Server-logboeken en locaties van logboekbestanden](https://help.tableau.com/current/server/nl-nl/logs_loc.htm) voor meer informatie.