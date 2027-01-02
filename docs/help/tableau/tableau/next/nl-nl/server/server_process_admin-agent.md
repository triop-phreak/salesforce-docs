---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 816d0a95c1f4a2f9a88150cc77029593d242d4e34c66b7f0a347ed20d8607bf8
title: Tableau Server - Beheeragent
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/server_process_admin-agent.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/server_process_admin-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: adb4c24f0f7fc9fa8ad71d025ac81d39fed56659f48eb5089534358bc454c64e
description: Understand the Tableau Server Administration Agent process.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Beheeragent

De Beheeragent bewaakt de Coördinatieservice op wijzigingen in de configuratie of topologie en levert nieuwe configuraties aan elke service (configuratie) of implementeert nieuwe services en verwijdert oude (topologie). De Beheeragent controleert ook de status van elke service en rapporteert deze terug aan de Coördinatieservice. Dit proces wordt automatisch geconfigureerd op elk knooppunt van het cluster tijdens de installatie. Er is geen expliciete configuratie vereist of mogelijk.

De beheerder kan ook worden aangeduid als de _TSM-beheeragent._

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Agent</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van het proces  Administration Agent is niet zichtbaar op de statuspagina. Gebruik de TSM CLI om de status te bekijken. Zie <a href="https://help.tableau.com/v0.0/server/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Administration Agent bevinden zich in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabadminagent</code>. Zie <a href="https://help.tableau.com/v0.0/server/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Wat gebeurt er als een Beheeragent-proces mislukt? Alle andere Tableau Server-processen die op hetzelfde knooppunt worden uitgevoerd, worden op de TSM-statuspagina weergegeven als 'niet beschikbaar'. Tableau Server blijft werken zoals verwacht, maar u kunt geen wijzigingen meer aanbrengen in de configuratie/topologie van het cluster. Mislukte Beheeragent-processen worden automatisch opnieuw opgestart, zolang de computer zelf verder in goede staat is. Als de Beheeragent niet op het knooppunt wordt opgestart, kunt u proberen de service handmatig te starten door de volgende opdracht uit te voeren:

`sc start tabadminagent_0`