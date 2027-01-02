---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 757df70eed636158f30c303d22b610f9f2a661e9b9b6be9a48eff5ff0ce0b5e1
title: Tableau Server Datenserver
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/server_process_data-server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 250ef33f19124c6c4ad8142c8107981b305c426f110bda64b8f6950cd4b0eb40
description: Understand the Tableau Server Data Server process for published data sources.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server Datenserver

Der Datenserver verwaltet Verbindungen zu veröffentlichten Datenquellen auf Tableau Server. Um den Datenserver hoch verfügbar zu machen, konfigurieren Sie einen oder mehrere Datenserver-Prozesse für die Ausführung auf mehreren Knoten des Clusters.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des Data Server-Prozesses ist auf der Seite „Status“ sichtbar. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Data Server-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>dataserver</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Was geschieht, wenn ein Datenserver-Prozess fehlschlägt? Abfragen, die über den Datenserver-Prozess ausgeführt werden, schlagen fehl und führen zu einer fehlgeschlagenen Ansichtswiedergabe, Extraktaktualisierung oder einer Warnung. Nachfolgende Anforderungen, einschließlich einer Wiederholung des fehlerhaften Vorgangs, sollten erfolgreich ausgeführt werden, solange ein funktionsfähiger Datenserver für die Annahme von umgeleiteten Anforderungen verfügbar ist.

Tableau Server ist nicht vom Datenserver abhängig. Ohne einen ausgeführten Datenserver verlieren jedoch Arbeitsmappen auf dem Server die Möglichkeit, eine Abfrage oder eine Verbindung mit veröffentlichten Datenquellen durchzuführen. Jede Ansicht, die keinen Datenserver für eine ihrer Datenquellen verwendet, funktioniert weiterhin ordnungsgemäß.