---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1973d3ffb660ec6c70a053335c91ff6f4c01094bafeeb67487a1ab359f4f055b
title: Tableau Server VizData Native Service
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 392e5ebd477c72aaa56e878267cb73a8be1b019aaed5ef9c5ee4781b677b65f6
description: Understand the Tableau Server VizData Native Service.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server VizData Native Service

Der native Visualisierungsdatendienst (VizData Native Service) ist der zentrale Dienst, der mit dem Visualisierungsdatendienst (VizData Service) kommuniziert und Verbindungen zu und Sitzungen mit der veröffentlichten Datenquelle in Tableau Server verwaltet. Der Dienst wird intern von Tableau Server verwaltet und kann nicht von einem Administrator konfiguriert werden. Die Instanzen des nativen Visualisierungsdienstes werden auf jedem Knoten, der über Instanzen des Visualisierungsdienstes verfügt, automatisch mit einer One-to-one-Zuordnung konfiguriert.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Native Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des VizData Native Service-Prozesses ist auf der Seite „Status“ sichtbar. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  VizData Native Service-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdatanativeservice</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Wenn der native Visualisierungsdienst ausfällt, wird der Prozess von Tableau Server innerhalb von Sekunden automatisch neu gestartet. Fehler oder Probleme werden in `nativeapi_vizdatanativeservice_*.txt` protokolliert.

Das Protokoll `control_vizdatanativeservice_node*.log` enthält Informationen über die Dienste, die gestartet und aktiviert werden.

Instanzen des nativen Visualisierungsdienstes werden auf jedem Knoten automatisch hoch oder herunter skaliert, gemäß der Anzahl der Instanzen des Visualisierungsdienstes, was intern von Tableau verwaltet wird. Es gibt nichts, was ein Administrator in Bezug auf den Dienst konfigurieren kann.

Um eine einwandfreie Verbindung zu der veröffentlichten Datenquelle sicherzustellen, sollten sowohl der Visualisierungsdienst als auch der native Visualisierungsdienst in einem einwandfreien Status ausgeführt werden, um die Anfragen verarbeiten zu können. In der Standardeinstellung werden beide Dienste den Knoten hinzugefügt, auf denen der Datenserver nach einer Aktualisierung oder Neuinstallation installiert ist.