---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73cc928fa4f8d59d1e647d591c9742fecccc2003871dbd701f853aa40c2d58db
title: Indizierungs- und Suchserver
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/server_process_index-and-search.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/server_process_index-and-search.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 656d70c2062d6ce8dc7cc80c0d272175de95324fe687cc5015493c2e8e934b73
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Zum Hauptinhalt springen](#main-content)

# Indizierungs- und Suchserver

Der auf OpenSearch basierende Tableau Server-Indizierungs- und Suchserverprozess übernimmt die schnelle Suche, Filterung, den Abruf und die Anzeige von Inhaltsmetadaten auf Ihrer Tableau Server\-Site. Ab Tableau Server Version 2023.3 ersetzt der Indizierungs- und Suchserver den Such- und Durchsuchungsprozess vollständig.

## Serverkonfiguration

Der Indizierungs- und Suchserver wird automatisch auf dem Anfangsknoten installiert.

### Konfiguration mit mehreren Knoten

Um den Indizierungs- und Suchserver für hohe Verfügbarkeit zu konfigurieren, konfigurieren Sie den Prozess auf mehreren Knoten. Wir empfehlen Ihnen, eine ungerade Anzahl von Indizierungs- und Suchserverinstanzen zu konfigurieren. Auf Tableau Server-Clustern mit drei oder mehr Knoten empfehlen wir, den Indizierungs- und Suchserver auf mindestens drei verschiedenen Knoten zu konfigurieren.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Index and Search Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des   Index and Search Server ist auf der Statusseite sichtbar und kann mithilfe der TSM-CLI angezeigt werden. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Index and Search Server generierte Protokolle befinden sich unter <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>indexandsearchserver</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

**Was passiert, wenn der Indizierungs- und Suchserver ausfällt?**

Wenn der Indizierungs- und Suchserver ausfällt, können sich die Benutzer zwar weiterhin bei Tableau Server anmelden, die verschiedenen Inhaltstypen (z. B. Arbeitsmappen, Projekte, Datenquellen und Ansichten) werden jedoch nicht auf der Startseite, der Suchleiste oder der Seite „Erkunden“ angezeigt. Vorhandene Arbeitsmappen und Ansichten sollten weiterhin zugänglich und voll funktionsfähig sein, wenn über eine mit Lesezeichen versehene URL darauf zugegriffen wird. Der Inhalt fehlt in Wirklichkeit nicht. Stattdessen wird der Inhalt nicht in den Suchergebnissen zurückgegeben, sondern erst nach einem Neustart des Indizierungs- und Suchservers Ein fehlgeschlagener Indizierungs- und Suchserver wird automatisch neu gestartet. Solange der Computer ansonsten funktionsfähig ist, wird der Dienst neu gestartet.

Falls mehrere Indizierungs- und Suchserver konfiguriert sind und auf mehreren Knoten ausgeführt werden, wenn der Fehler auftritt, werden an einen fehlgeschlagenen Indizierungs- und Suchserver gesendete Anforderungen ebenfalls fehlschlagen. Nachfolgende Anforderungen werden jedoch zu den funktionierenden Indizierungs- und Suchserver-Instanzen weitergeleitet. Jede Indizierungs- und Suchserver-Instanz führt eine Indizierung für alle Knoten im Cluster durch. Solange also eine Indizierungs- und Suchserver-Instanz ausgeführt wird, werden weiterhin Ergebnisse für alle Knoten zurückgegeben.

## Leistungsanpassung

Die Heap-Größe des Indizierungs- und Suchservers kann mit dem Befehl `tsm set configuration` mit der Option `indexandsearchserver.vmopts` konfiguriert werden. Weitere Informationen finden Sie unter [indexandsearchserver.vmopts](https://help.tableau.com/v0.0/server-linux/de-de/cli_configuration-set_tsm.htm#indexandsearchserver)

## Neuindexierung

Während der Wiederherstellung initiiert der Wiederherstellungsprozess eine vollständige Neuindexierung der von Tableau Server verwalteten Inhalte und externen Assets. Dieser Neuindexierungsprozess verbraucht CPU-Ressourcen, was sich während der Sicherung und Wiederherstellung bemerkbar machen kann.