---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cceddf3fdf668a0d236fa7a11e4ee61972d909893d6fdafce82aa1c24e4dee9b
title: Tableau Server VizQL Data Service
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea30ef3ac949f01ff655921ce43c8914b5138872481b8098441f0875362195b9
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server VizQL Data Service

VizQL Data Service (VDS) is een API waarmee u via programmatische query's in plaats van visualisaties toegang krijgt tot gepubliceerde databronnen in Tableau.

Voor een maximale beschikbaarheid van VizQL Data Service, configureert u een of meer VizQL Data Service-processen zodanig dat deze op meerdere knooppunten van het cluster kunnen worden uitgevoerd.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van het VizQL Data Service-proces is zichtbaar op de statuspagina tenzij de service is uitgeschakeld. Zie <a href="https://help.tableau.com/v0.0/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces VizQL Data Service bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizqldataservice</code>. Zie <a href="https://help.tableau.com/v0.0/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Wat gebeurt er als een VizQL Data Service-proces mislukt? Query's die via het VizQL Data Service-proces worden uitgevoerd, mislukken, waardoor alle programmatische query's geen directe toegang meer hebben tot gepubliceerde databronnen in toepassingen van klanten, geautomatiseerde workflows, enzovoort. De gebruikersinterface van Tableau Server en het maken van visualisaties zijn voor hun functioneren niet afhankelijk van VizQL Data Service.

Het standaard VizQL Data Service-proces dat op een knooppunt wordt uitgevoerd, is één. Voor hoge beschikbaarheid is het nodig om redundante VizQL Data Service- en VizData Service-instanties te configureren. Als er meerdere VizQL Data Service-processen actief zijn, zal het uitvallen van één enkel proces resulteren in het mislukken van alle query's en het verlies van queryresultaten op het moment van de storing. Toekomstige aanvragen worden doorgestuurd naar de andere werkende VizQL Data Service-processen op het Tableau Server-cluster.