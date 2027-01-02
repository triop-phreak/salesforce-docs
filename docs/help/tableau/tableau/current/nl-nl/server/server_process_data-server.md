---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e430e26cc5ee0d9c23a833f324b898ae808910a53d13373b4fdcb1d5964ebe42
title: Tableau Server - Dataserver
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server_process_data-server.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f57821fb32ea4fac5aa9a373e063a8180c8ea8ca2ba3bc1ed741b9cae77abe9
description: Understand the Tableau Server Data Server process for published data sources.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Dataserver

De Data Server beheert verbindingen met gepubliceerde databronnen op Tableau Server. Voor een maximale beschikbaarheid van Data Server configureert u een of meer Data Server-processen zodanig dat deze op meerdere knooppunten van het cluster kunnen worden uitgevoerd.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status van het proces  Data Server is zichtbaar op de statuspagina. Zie <a href="https://help.tableau.com/current/server/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Data Server bevinden zich in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>dataserver</code>. Zie <a href="https://help.tableau.com/current/server/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Wat gebeurt er als een Data Server-proces mislukt? Query's die via het Data Server-proces worden uitgevoerd mislukken. Dit resulteert in een mislukte weergave, mislukte extractvernieuwing of melding. Vervolgaanvragen, inclusief het opnieuw uitvoeren van de mislukte bewerking, zouden moeten slagen, zolang er een werkende Data Server beschikbaar is om de omgeleide aanvragen te accepteren.

De werking van Tableau Server is niet afhankelijk van Data Server. Als Data Server niet actief is, kunnen werkmappen op de server echter geen query's uitvoeren of verbinding maken met gepubliceerde databronnen. Elke weergave die geen Data Server gebruikt voor een van de databronnen, werkt nog steeds goed.