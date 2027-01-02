---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df70867effbb0293a9e51045529d078623240145f9d223df60488cd348b3f581
title: Tableau Server - Resourcelimietenbeheer
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c9d03209891a58e9908cfe76a968963c0f4a266e9fa90c5220c5f1e5e8b84b3
description: Understand the Tableau Server Resource Limits Manager process.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Resourcelimietenbeheer

Dit proces is geïntroduceerd in Tableau Server-versie 2022.1.

Met Resourcelimietenbeheer van Tableau Server wordt het resourcegebruik van Backgrounder bijgehouden in relatie tot de ingestelde resourcelimieten. Zo weet u zeker dat de resourcelimieten correct worden toegepast.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van de  Resource Limits Manager is alleen zichtbaar in TSM&nbsp;CLI.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Logboeken gegenereerd door de  Resource Limits Manager  bevinden zich in <code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\allegro</code>.</p><ul><li>De configuratielogboeken worden opgenomen in de Backgrounder-logboeken.</li><li>De logboeken over het resourceverbruik worden opgenomen in de Vizportal-logboeken.</li></ul><p>Zie <a href="https://help.tableau.com/current/server/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</p></td></tr></tbody></table>

Resourcelimietenbeheer wordt automatisch en standaard geïnstalleerd op het eerste knooppunt van Tableau Server. Wij raden af om meer processen toe te voegen of dit te configureren op extra knooppunten van Tableau Server.

Het maximale geheugengebruik is ingesteld op 512 MB.

**Wat gebeurt er als Resourcelimietenbeheer faalt?**

De resourcelimieten worden niet langer toegepast, maar de taken worden nog steeds uitgevoerd met behulp van de beschikbare Backgrounder-resources. Het gedrag zal vergelijkbaar zijn met het scenario waarin er geen vaste resourcelimieten zijn.

U kunt de status bekijken met de tsm-opdracht tsm status -v