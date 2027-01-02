---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9832b8111f20b90636b702de2f1007219b8b4a85989a9fcbc3516b9845c86c5b
title: Tableau Server Collections Service
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_collections-service.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_collections-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8fb4fc1b86cb2343c4cb976637ccee0e584fc7af5ffdbe302a22919f0b5a67ec
description: Understand the Tableau Server Collections Service that powers collections and favorites.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server Collections Service

Der Tableau Server Collections Service wurde in Tableau Server, Version 2021.2, hinzugefügt. Der Collections Service unterstützt das Sammlungsfeature. Er stellt Informationen über Sammlungen bereit und stellt eine Verbindung mit dem Content Exploration-Service her, um Metadaten über Sammlungen und Elemente innerhalb von Sammlungen abzurufen. Der Collections Service unterstützt auch das Favoritenfeature.

## Serverkonfiguration

Der Collections Service wird automatisch auf dem ersten Knoten installiert, auf dem der Anwendungsserver (vizportal) installiert ist.

### Konfiguration mit mehreren Knoten

Für eine hohe Verfügbarkeit und bessere Leistung wird empfohlen, auf jedem Knoten, auf dem der Anwendungsserver (vizportal) ausgeführt wird, eine Instanz des Collections Service zu installieren.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Collections Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des Collections Service kann auf der Statusseite und über die Befehlszeile mit dem Befehl<code> tsm status -v</code> abgerufen werden. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Collections Service-Prozess generierte Protokolle befinden sich unter <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>collections</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

## Auswirkungen, wenn der Collections Service nicht ordnungsgemäß ausgeführt wird

Wenn der Collections Service anhält, sollte er automatisch neu gestartet werden, solange der Computer selbst ansonsten fehlerfrei ist.

### Eine Instanz des Collections Service

Wenn Sie eine einzelne Instanz des Collections Service konfiguriert haben und diese Instanz fehlschlägt, sind Sammlungen und Favoriten nicht verfügbar.

### Mehrere Instanzen des Collections Service

Wenn Sie über eine Installation von Tableau Server mit mehreren Knoten verfügen und Instanzen des Collections Service auf mehreren Knoten konfiguriert haben, sind Sammlungen und Favoriten für einige Benutzer möglicherweise nicht verfügbar, sollte eine Instanz fehlschlagen.

## Protokolldateien

Der Collections Service erstellt zwei Sätze mit Protokolldateien:

- `control_collections*.log`: Diese Protokolle enthalten Informationen zum Starten und Aktivieren des Services.
- `collections_*.log`: Alle Fehler oder Probleme werden hier protokolliert.

Weitere Informationen finden Sie unter [Speicherorte der Tableau Server-Protokolle und -Protokolldateien](https://help.tableau.com/current/server-linux/de-de/logs_loc.htm).