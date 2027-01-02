---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4710264b2d0d675c5e264165e27627cb5fbd9cede7d82e6b79dae1295adda5de
title: Tableau Server Datenserver
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server_process_data-server.md
canonical_url: https://help.tableau.com/current/server/de-de/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c483665dd6d39d7491d0dcef91446e5c7c9ac389b026e6318cc1868eb574096f
description: Understand the Tableau Server Data Server process for published data sources.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server Datenserver

Der Datenserver verwaltet Verbindungen zu veröffentlichten Datenquellen auf Tableau Server. Um den Datenserver hoch verfügbar zu machen, konfigurieren Sie einen oder mehrere Datenserver-Prozesse für die Ausführung auf mehreren Knoten des Clusters.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des Data Server-Prozesses ist auf der Seite „Status“ sichtbar. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Data Server-Prozess generierte Protokolle befinden sich unter <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>dataserver</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Was geschieht, wenn ein Datenserver-Prozess fehlschlägt? Abfragen, die über den Datenserver-Prozess ausgeführt werden, schlagen fehl und führen zu einer fehlgeschlagenen Ansichtswiedergabe, Extraktaktualisierung oder einer Warnung. Nachfolgende Anforderungen, einschließlich einer Wiederholung des fehlerhaften Vorgangs, sollten erfolgreich ausgeführt werden, solange ein funktionsfähiger Datenserver für die Annahme von umgeleiteten Anforderungen verfügbar ist.

Tableau Server ist nicht vom Datenserver abhängig. Ohne einen ausgeführten Datenserver verlieren jedoch Arbeitsmappen auf dem Server die Möglichkeit, eine Abfrage oder eine Verbindung mit veröffentlichten Datenquellen durchzuführen. Jede Ansicht, die keinen Datenserver für eine ihrer Datenquellen verwendet, funktioniert weiterhin ordnungsgemäß.