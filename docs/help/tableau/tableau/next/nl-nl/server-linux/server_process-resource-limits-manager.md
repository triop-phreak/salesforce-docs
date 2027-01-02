---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61ee08bc42c119cfd36ed8af4f8f2c4783b2436a6913dee783426ffa252d2061
title: Tableau Server - Resourcelimietenbeheer
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ddf5c4a2df46ed1ab8cb20164a42cf51bc877c0a79bbbd7ab4834c479cf871b8
description: Understand the Tableau Server Resource Limits Manager process.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Resourcelimietenbeheer

Dit proces is geïntroduceerd in Tableau Server-versie 2022.1.

Met Resourcelimietenbeheer van Tableau Server wordt het resourcegebruik van Backgrounder bijgehouden in relatie tot de ingestelde resourcelimieten. Zo weet u zeker dat de resourcelimieten correct worden toegepast.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van de  Resource Limits Manager is alleen zichtbaar in TSM&nbsp;CLI.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Logboeken gegenereerd door de  Content Exploration Service bevinden zich in <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>allegro</code>.</p><ul><li>De configuratielogboeken worden opgenomen in de Backgrounder-logboeken</li><li>De logboeken over het resourceverbruik worden opgenomen in de Vizportal-logboeken.</li></ul><p>Zie <a href="https://help.tableau.com/v0.0/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</p></td></tr></tbody></table>

Resourcelimietenbeheer wordt automatisch en standaard geïnstalleerd op het eerste knooppunt van Tableau Server. Wij raden af om meer processen toe te voegen of dit te configureren op extra knooppunten van Tableau Server.

Het maximale geheugengebruik is ingesteld op 512 MB.

**Wat gebeurt er als Resourcelimietenbeheer faalt?**

De resourcelimieten worden niet langer toegepast, maar de taken worden nog steeds uitgevoerd met behulp van de beschikbare Backgrounder-resources. Het gedrag zal vergelijkbaar zijn met het scenario waarin er geen vaste resourcelimieten zijn.

U kunt de status bekijken met de tsm-opdracht tsm status -v