---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d80c9950affd7af895ce70b04d3776c7092e8aaf0d9bcbead71b04fb7059603a
title: Tableau Server - Dataserver
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/server_process_data-server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a03f7c304933ac62747dae779f4b5155c62533d8642ae1a866b8b63d4a27a99
description: Understand the Tableau Server Data Server process for published data sources.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Dataserver

De Data Server beheert verbindingen met gepubliceerde databronnen op Tableau Server. Voor een maximale beschikbaarheid van Data Server configureert u een of meer Data Server-processen zodanig dat deze op meerdere knooppunten van het cluster kunnen worden uitgevoerd.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status van het proces  Data Server is zichtbaar op de statuspagina. Zie <a href="https://help.tableau.com/v0.0/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Data Server bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>dataserver</code>. Zie <a href="https://help.tableau.com/v0.0/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Wat gebeurt er als een Data Server-proces mislukt? Query's die via het Data Server-proces worden uitgevoerd mislukken. Dit resulteert in een mislukte weergave, mislukte extractvernieuwing of melding. Vervolgaanvragen, inclusief het opnieuw uitvoeren van de mislukte bewerking, zouden moeten slagen, zolang er een werkende Data Server beschikbaar is om de omgeleide aanvragen te accepteren.

De werking van Tableau Server is niet afhankelijk van Data Server. Als Data Server niet actief is, kunnen werkmappen op de server echter geen query's uitvoeren of verbinding maken met gepubliceerde databronnen. Elke weergave die geen Data Server gebruikt voor een van de databronnen, werkt nog steeds goed.