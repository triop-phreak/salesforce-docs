---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3d0a605e3b98a19eb59e29b84c8d6e74499c89b319cb764c2f5cd9a6e9e0c17
title: Tableau Server VizData Native Service
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cb1d6c12cc91cd33644c197e0d45aa11b18777d32ad4ec422204f860951e72f
description: Understand the Tableau Server VizData Native Service.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server VizData Native Service

Der native Visualisierungsdatendienst (VizData Native Service) ist der zentrale Dienst, der mit dem Visualisierungsdatendienst (VizData Service) kommuniziert und Verbindungen zu und Sitzungen mit der veröffentlichten Datenquelle in Tableau Server verwaltet. Der Dienst wird intern von Tableau Server verwaltet und kann nicht von einem Administrator konfiguriert werden. Die Instanzen des nativen Visualisierungsdienstes werden auf jedem Knoten, der über Instanzen des Visualisierungsdienstes verfügt, automatisch mit einer One-to-one-Zuordnung konfiguriert.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Native Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des VizData Native Service-Prozesses ist auf der Seite „Status“ sichtbar. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  VizData Native Service-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdatanativeservice</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Wenn der native Visualisierungsdienst ausfällt, wird der Prozess von Tableau Server innerhalb von Sekunden automatisch neu gestartet. Fehler oder Probleme werden in `nativeapi_vizdatanativeservice_*.txt` protokolliert.

Das Protokoll `control_vizdatanativeservice_node*.log` enthält Informationen über die Dienste, die gestartet und aktiviert werden.

Instanzen des nativen Visualisierungsdienstes werden auf jedem Knoten automatisch hoch oder herunter skaliert, gemäß der Anzahl der Instanzen des Visualisierungsdienstes, was intern von Tableau verwaltet wird. Es gibt nichts, was ein Administrator in Bezug auf den Dienst konfigurieren kann.

Um eine einwandfreie Verbindung zu der veröffentlichten Datenquelle sicherzustellen, sollten sowohl der Visualisierungsdienst als auch der native Visualisierungsdienst in einem einwandfreien Status ausgeführt werden, um die Anfragen verarbeiten zu können. In der Standardeinstellung werden beide Dienste den Knoten hinzugefügt, auf denen der Datenserver nach einer Aktualisierung oder Neuinstallation installiert ist.