---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4211357de0be4cca2fc6004b09af94a0650fe6e9c4aa8c6dcd63258e9cf7223d
title: Tableau Server - TSM-onderhoudsservices
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7002a46d7d82f151d0847b90e8577b013ed8d995d859a86cdd5271503e7ef6b8
description: Understand the Tableau Server TSM Maintenance Services.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - TSM-onderhoudsservices

Er zijn drie TSM-onderhoudsservices die op elk knooppunt van het cluster zijn geïnstalleerd: Databaseonderhoud, Back-up maken en herstellen en Site-import/-export.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processen</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Backup/Restore en Site Import/Export.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van de TSM-onderhoudsservices is niet zichtbaar op de statuspagina. Gebruik de TSM&nbsp;CLI om de status te bekijken. Zie <a href="https://help.tableau.com/current/server/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">De door deze processen gegenereerde logboeken bevinden zich in <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code></code>, in de directory's <code>databasemaintenance</code>, <code>backuprestore</code> en <code>siteimportexport </code>. Zie <a href="https://help.tableau.com/current/server/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Deze services blijven gestopt, tenzij de beheerder een specifieke onderhoudstaak start waarvoor ze nodig zijn. Voor deze services is geen aanvullende configuratie voor hoge beschikbaarheid vereist. Deze services worden alleen gebruikt voor onderhoudstaken zoals back-up maken en herstellen en mogen geen invloed hebben op de werking van Tableau Server voor de eindgebruikers.