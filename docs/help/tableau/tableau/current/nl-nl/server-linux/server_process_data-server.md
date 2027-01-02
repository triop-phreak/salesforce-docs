---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 645378806eb741b91b3f5a5d36cd5bb299920decd65c8883bba2c17baea86d4f
title: Tableau Server - Dataserver
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_data-server.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9879cb4c7bf9d4a972ab696d58a776b2ad9d99dde88b9336fa2275f59775186e
description: Understand the Tableau Server Data Server process for published data sources.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Dataserver

De Data Server beheert verbindingen met gepubliceerde databronnen op Tableau Server. Voor een maximale beschikbaarheid van Data Server configureert u een of meer Data Server-processen zodanig dat deze op meerdere knooppunten van het cluster kunnen worden uitgevoerd.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status van het proces  Data Server is zichtbaar op de statuspagina. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Data Server bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>dataserver</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Wat gebeurt er als een Data Server-proces mislukt? Query's die via het Data Server-proces worden uitgevoerd mislukken. Dit resulteert in een mislukte weergave, mislukte extractvernieuwing of melding. Vervolgaanvragen, inclusief het opnieuw uitvoeren van de mislukte bewerking, zouden moeten slagen, zolang er een werkende Data Server beschikbaar is om de omgeleide aanvragen te accepteren.

De werking van Tableau Server is niet afhankelijk van Data Server. Als Data Server niet actief is, kunnen werkmappen op de server echter geen query's uitvoeren of verbinding maken met gepubliceerde databronnen. Elke weergave die geen Data Server gebruikt voor een van de databronnen, werkt nog steeds goed.