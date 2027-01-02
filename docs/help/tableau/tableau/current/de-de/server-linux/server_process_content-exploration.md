---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89a9b01a44084b2a9864487ae85abd4a5842bd1fd3d8449063dfe29d90326b36
title: Neuer Server Content Exploration-Service
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_content-exploration.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_content-exploration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c351959b098e1f9ebd643f23adea4e833c33da709c486a58bf75eb96197e9c1c
description: Understand the Tableau Server Content Exploration Service for indexing content.
---
[Zum Hauptinhalt springen](#main-content)

# Neuer Server Content Exploration-Service

Der Tableau Server Content Exploration Service erweitert die Such- und Browse-Funktionen und ist für die Indexierung aller Inhalte in Tableau Server verantwortlich. Dieser Service ist ab der Tableau Server-Version 2021.1 verfügbar und zum Browsen und Durchsuchen externer Ressourcen wie Datenbanken und Tabellen erforderlich. Datenbanken und Tabellen sind nur verfügbar, wenn [Tableau Catalog](https://help.tableau.com/current/server-linux/de-de/dm_catalog_enable.htm)aktiviert ist.

Der Content Exploration Service ist sowohl für die schnelle als auch für die gefilterte Suche anwendbar. Dieser Service basiert nicht auf SOLR, sondern hängt zur Ausführung seiner Funktionen von Elastic Search ab.

## Serverkonfiguration

Der Content Exploration Service wird automatisch auf dem Anfangsknoten installiert.

### Konfiguration mit mehreren Knoten

Für eine hohe Verfügbarkeit und bessere Leistung wird empfohlen, mindestens eine Instanz des Content Exploration Service auf jedem Knoten zu installieren, auf dem der Anwendungsserver ausgeführt wird.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Content Exploration Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des  Content Exploration Service ist auf der Statusseite sichtbar und kann mithilfe der TSM-CLI angezeigt werden. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Content Exploration Service generierte Protokolle befinden sich unter <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>contentexploration</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

**Was passiert, wenn der Content Exploration Service fehlschlägt?**

Wenn der Content Exploration-Service nicht mehr funktionierte, würden keine Suchanfragen mehr für den von ihm bereitgestellten Inhaltstyp in den Suchergebnissen erscheinen. Wenn mehrere Instanzen des Dienstes installiert sind, werden nachfolgende Anfragen an eine fehlerfreie Instanz weitergeleitet.

Ein fehlerhafter Content Exploration Service wird automatisch neu gestartet. Solange der Computer ansonsten funktionsfähig ist, wird der Dienst neu gestartet.

## Leistungsanpassung

Der Content Exploration-Service kann basierend auf dem verfügbaren Speicher auf dem Knoten nach Bedarf skaliert werden. Es gibt jedoch standardmäßig eine Speicherzuweisung, die die maximale Speichermenge festlegt, die vom Service verwendet werden kann. Auch wenn es in der Regel nicht empfohlen wird, diese Einstellung zu ändern, wenn Sie Leistungsprobleme aufgrund einer unzureichenden Speicherzuweisung feststellen, können Sie die folgenden Befehle ausführen, um die Einstellungen für die maximale Speicherzuweisung zu ändern.

Rufen Sie zunächst die aktuelle maximale Speicherzuweisung auf, indem Sie den folgenden Befehl ausführen:

`tsm configuration get -k contentexploration.vmopts`

Führen Sie den folgenden set-Befehl aus, um die maximale Speicherzuweisung zu ändern,indem Sie den Wert -Xmx aktualisieren und anschließend die ausstehenden Änderungen anwenden. Ändern Sie keine anderen Optionen:

tsm configuration set -k contentexploration.vmopts -v "-Xmx**<new value>**m -XX:+ExitOnOutOfMemoryError -Dspring.profiles.active=monolith"

Beispiel:

tsm configuration set -k contentexploration.vmopts -v "-Xmx**1024**m -XX:+ExitOnOutOfMemoryError -Dspring.profiles.active=monolith"

`tsm pending-changes apply`

## Protokolldateien

Der Content Exploration Service erstellt zwei Sätze mit Protokolldateien:

- `control_contentexploration*.log`: Diese Protokolle enthalten Informationen zum Starten und Aktivieren des Services.
- `contentexploration_*.log`: Alle Fehler oder Probleme werden hier protokolliert.

Weitere Informationen finden Sie unter [Speicherorte der Tableau Server-Protokolle und -Protokolldateien](https://help.tableau.com/current/server-linux/de-de/logs_loc.htm).

## Suchgenauigkeit

Es gibt mehrere Möglichkeiten zum Einsatz des Content Exploration Service, um sicherzustellen, dass durchsuchbare Inhalte auf dem neuesten Stand gehalten werden:

- Wenn von Tableau Server oder Tableau Cloud verwaltete Inhalte, einschließlich Berechtigungen, geändert werden, indexiert der Content Exploration Service die relevanten Dokumente neu, um die Suchindizes auf dem neuesten Stand zu halten.
- Eine vom System generierte Hintergrundaufgabe überprüft in regelmäßigen Abständen, ob alle Inhalte ordnungsgemäß synchronisiert und alle gefundenen Diskrepanzen neu indexiert sind.

## Neuindexierung

Während der Wiederherstellung initiiert der Wiederherstellungsprozess eine vollständige Neuindexierung der von Tableau Server verwalteten Inhalte und externen Assets. Dieser Neuindexierungsprozess verbraucht CPU-Ressourcen, was sich während der Sicherung und Wiederherstellung bemerkbar machen kann.