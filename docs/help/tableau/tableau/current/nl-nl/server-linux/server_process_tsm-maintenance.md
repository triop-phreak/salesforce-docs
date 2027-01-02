---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4c4a6cf8e9d2fbb876e971ab8e02f7e7e6580d4ce5f4626bd136c67317e3544
title: Tableau Server - TSM-onderhoudsservices
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ad19d5ec27b836eb845d16e3e935e6223ad4b4417262d9a3be0f86264edcb39
description: Understand the Tableau Server TSM Maintenance Services.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - TSM-onderhoudsservices

Er zijn drie TSM-onderhoudsservices die op elk knooppunt van het cluster zijn geïnstalleerd: Databaseonderhoud, Back-up maken en herstellen en Site-import/-export.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processen</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Backup/Restore en Site Import/Export.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van de TSM-onderhoudsservices is niet zichtbaar op de statuspagina. Gebruik de TSM&nbsp;CLI om de status te bekijken. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces Service Manager bevinden zich in<code> <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code></code>, in de directory's <code>databasemaintenance</code>, <code>backuprestore</code> en <code>siteimportexport </code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

Deze services blijven gestopt, tenzij de beheerder een specifieke onderhoudstaak start waarvoor ze nodig zijn. Voor deze services is geen aanvullende configuratie voor hoge beschikbaarheid vereist. Deze services worden alleen gebruikt voor onderhoudstaken zoals back-up maken en herstellen en mogen geen invloed hebben op de werking van Tableau Server voor de eindgebruikers.