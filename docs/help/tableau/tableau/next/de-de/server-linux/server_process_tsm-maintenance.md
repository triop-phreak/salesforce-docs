---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f49ea1c4e835c123a503f4d24906e1de5b8f218121c8da282ee6097885b34cd3
title: |-
  Tableau Server 
  TSM-Wartungsdienste
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdb02fd1c183e71a8914d66169a27ab605b9b835089c85f50c93080a4eb6887d
description: Understand the Tableau Server TSM Maintenance Services.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server TSM-Wartungsdienste

Es gibt drei TSM-Wartungsdienste, die auf jedem Knoten des Clusters installiert sind: Datenbankwartung, Sicherung / Wiederherstellung und Standortimport / -export.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozesse</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Site Import/Export und Backup/Restore</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status der TSM-Wartungsdienste ist auf der Statusseite nicht sichtbar. Verwenden Sie die CLI von TSM, um den Status anzuzeigen. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Die vom Prozess  Service Manager generierten Protokolle befinden sich in <code> <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code></code> und in den Verzeichnissen <code>databasemaintenance</code>, <code>backuprestore</code> und <code>siteimportexport </code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Diese Dienste bleiben angehalten, es sei denn, eine bestimmte Wartungsaufgabe, für die sie benötigt werden, wird vom Administrator initiiert. Für diese Dienste ist keine zusätzliche Konfiguration mit hoher Verfügbarkeit erforderlich. Diese Dienste werden nur für Wartungsaufgaben wie Sicherung und Wiederherstellung verwendet und sollten nicht die Funktionsweise von Tableau Server für die Endbenutzer beeinträchtigen.