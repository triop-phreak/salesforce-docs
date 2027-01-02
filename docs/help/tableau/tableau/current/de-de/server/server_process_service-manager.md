---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f233309e7245af952828588c7854b90b3db905d040956bb63bf20c9621db05e
title: Tableau Server Service Manager
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/current/server/de-de/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 194d9e0b52244fc468e936f672f447de7844d84ed51524691cca877a05d266cb
description: Understand the Tableau Server Service Manager process.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server Service Manager

Der Service Manager verwaltet den Lebenszyklus der Tableau Server-Geschäftsprozesse.

- Gateway
- Repository und Cluster Controller
- Dateispeicher
- Anwendungsservice
- SAML-Dienst
- Hintergrundprozesskomponente
- Datenserver
- VizQL-Server
- Daten-Engine
- Cacheserver
- Suchen & Durchsuchen

Dieser Prozess wird während der Installation automatisch auf jedem Knoten des Clusters konfiguriert.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des  Service Manager-Prozesses ist nicht auf der Seite "Status" sichtbar. Verwenden Sie das TSM-CLI, um den Status anzuzeigen. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Service Manager-Prozess generierte Protokolle befinden sich unter <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Was geschieht, wenn ein Service Manager-Prozess fehlschlägt? Alle Geschäftsdienste auf diesem Knoten werden ebenfalls fehlschlagen. Abhängig von den Diensten, die auf dem Knoten ausgeführt werden, kann Tableau Server in einem eingeschränkten Zustand ausgeführt werden.

Der Service Manager wird automatisch neu gestartet, wenn der Computer selbst fehlerfrei ist. Wenn der Service Manager nicht auf dem Knoten gestartet wird, können Sie versuchen, die Dienste manuell zu starten. Führen Sie dazu den folgenden Befehl aus:

`sc start tabsvc_0`