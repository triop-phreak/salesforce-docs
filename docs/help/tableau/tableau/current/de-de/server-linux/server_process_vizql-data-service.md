---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b227738fcdd6d61d9a7d32d76fa0d367ce1a979b7fa6eae0a63b5f13ead4bac
title: Tableau Server VizQL-Datendienst
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d04154c7ed0dc1743a000410e68bf6081d28e4d022f1360df7b4a06fe2357147
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server VizQL-Datendienst

Der VizQL Data Service (VDS) ist eine API, die Ihnen den Zugriff auf veröffentlichte Datenquellen in Tableau über programmgesteuerte Abfragen statt über Visualisierungen ermöglicht.

Um den VizQL Data Service hoch verfügbar zu machen, konfigurieren Sie einen oder mehrere VizQL Data Service-Prozesse für die Ausführung auf mehreren Knoten des Clusters.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des VizQL Data Service-Prozesses ist auf der Seite „Status“ sichtbar, sofern er nicht deaktiviert ist.. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den VizQL Data Service-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizqldataservice</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Was geschieht, wenn ein VizQL Data Service-Prozess ausfällt? Über den VizQL Data Service-Prozess ausgeführte Abfragen schlagen fehl, was dazu führt, dass alle programmgesteuerten Abfragen den direkten Zugriff auf veröffentlichte Datenquellen in Kundenanwendungen, automatisierten Workflows usw. verlieren. Die Tableau Server-Benutzeroberfläche und die Visualisierungserstellung sind für ihre Funktion nicht vom VizQL Data Service abhängig.

Der standardmäßige VizQL Data Service-Prozess, der auf einem Knoten ausgeführt wird, ist einer. Für eine hohe Verfügbarkeit ist die Konfiguration redundanter VizQL Data Service- und VizData Service-Instanzen erforderlich. Wenn mehrere VizQL Data Service-Prozesse ausgeführt werden, führt der Ausfall eines einzelnen Prozesses zu einem Ausfall aller Abfragen und zum Verlust der Sitzungsdaten zum Zeitpunkt des Fehlers. Zukünftige Abfragen werden an den anderen funktionierenden VizQL Data Service-Prozess weitergeleitet, der im Tableau Server-Cluster läuft.