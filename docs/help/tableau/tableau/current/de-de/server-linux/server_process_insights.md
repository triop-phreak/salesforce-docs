---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4361012bf97e5dd0472442afb6ecc52497052dbcc589c99146a92aca5213ac0f
title: Erkenntnissedienst
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_insights.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 490435a5c2dbcf62c19e3ba76f0a529f96431f20d96f3f25665a26c9fad89d1c
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Zum Hauptinhalt springen](#main-content)

# Erkenntnissedienst

**Version:** Hinzugefügt in Version 2026.3.0.

Der Erkenntnissedienst unterstützt Tableau -Erkenntnisse in Tableau Server.Er generiert Erkenntnisse, indem er Daten über den VizQL-Datendienst (Headless BI) abfragt.In Tableau Server wird er von der Funktion „Erkenntnisse“ von Tableau Agent in Dashboards verwendet.Er arbeitet mit dem Zeitreihendienst zusammen, der auf demselben Knoten ausgeführt werden muss.

Der Erkenntnissedienst ist verfügbar, wenn Sie über eine Server+-Lizenz verfügen.Der VizQL-Datendienst muss ebenfalls bereitgestellt sein.

## Serverkonfiguration

Der Erkenntnissedienst wird automatisch auf dem Primärknoten installiert.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Insights Service (<code>insightsservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des   Insights Service ist auf der Statusseite sichtbar und kann mithilfe der TSM-CLI angezeigt werden.Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Insights Service generierte Protokolle befinden sich unter <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>insightsservice</code>.Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.Die Protokolldatei heißt „insightsservice_&lt;nodeid&gt;.log“ und rotiert bei 100&nbsp;MB, wobei 5&nbsp;Sicherungen aufbewahrt werden.</td></tr></tbody></table>

## Auswirkungen, wenn der Erkenntnissedienst fehlschlägt

Wenn der Dienst unerwartet stoppt, startet Tableau Server ihn automatisch neu.Sollte er mehr als dreimal innerhalb von 60 Sekunden fehlschlagen, wird er deaktiviert und nicht automatisch neu gestartet.Ein Prozess, der noch ausgeführt wird, aber nicht mehr reagiert, wird nicht automatisch neu gestartet.Während der Dienst ausgefallen ist, sind nur Erkenntnisse nicht verfügbar; der Rest von Tableau Server funktioniert weiterhin, obwohl `tsm status` den Erkenntnissedienst als nicht ausgeführt anzeigt.Anforderungen, die zum Zeitpunkt des Fehlers in Bearbeitung waren, geben einen Fehler zurück und werden nicht wiederholt.

## Topologie und Konfiguration

Für den Erkenntnissedienst gibt es die folgenden Topologieanforderungen:

- Auf demselben Knoten erforderlich: Jeder Knoten, auf dem der Erkenntnissedienst ausgeführt wird, muss auch den Zeitreihendienst (`timeseriesservice`) und den VizQL-Datendienst (`vizqldataservice`) ausführen.Für den VizQL-Datendienst wiederum ist der Visualisierungsdatendienst (`vizdataservice`) auf diesem Knoten erforderlich.TSM erzwingt dies, wenn Sie die Topologie ändern, und fügt einen fehlenden erforderlichen Dienst automatisch hinzu.

- Empfohlene Colocation: Keine zusätzlichen Dienste zuzüglich zu den oben als erforderlich aufgeführten Diensten.
- Sollte einen Knoten nicht gemeinsam nutzen mit: Keine Einschränkungen.
- Anzahl der Instanzen: In der Standardeinstellung wird 1 Instanz auf dem Primärknoten ausgeführt (bei einer Aktualisierung wird sie dem ersten Knoten hinzugefügt, auf dem der VizQL-Datendienst ausgeführt wird).Der Dienst ist optional und unterstützt mehrere Instanzen; es gilt das Standardlimit von 8 Instanzen eines Prozesses pro Knoten.

## Hochverfügbarkeit

Der standardmäßige Erkenntnissedienst ist eine einzelne Instanz, die auf dem Primärknoten ausgeführt wird.Um den Erkenntnissedienst hochverfügbar zu machen, konfigurieren Sie jeweils 1 Instanz auf mindestens zwei Knoten.Auf jedem dieser Knoten müssen auch der Zeitreihendienst, der VizQL-Datendienst und der Visualisierungsdatendienst ausgeführt werden.

Es wird empfohlen, Instanzen auf zusätzlichen Knoten hinzuzufügen, anstatt mehrere Instanzen auf einem einzigen Knoten auszuführen.

Wenn mehrere Prozesse des Erkenntnissedienstes ausgeführt werden, wirkt sich der Ausfall eines einzelnen Prozesses nicht auf die anderen Instanzen aus, und neue Anforderungen können an die verbleibenden fehlerfreien Instanzen weitergeleitet werden.Anforderungen, die auf der fehlgeschlagenen Instanz in Bearbeitung waren, geben einen Fehler zurück und werden nicht erneut versucht.

## Empfehlungen zu Leistung und Skalierung

Der Erkenntnissedienst ist schlank und verfügt über keine Einstellungen, mit denen er von einem Administrator optimiert werden könnte. Der begrenzende Faktor ist die VizQL Server-CPU, nicht der Erkenntnissedienst.Wenn Erkenntnisse langsam sind, überwachen und skalieren Sie die Kapazität von VizQL Server und VizQL-Datendienst, bevor Sie Instanzen des Erkenntnissedienstes hinzufügen.