---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c192de5cdd4f50b99eec42ab3a26f85d5221212935eaf1e4f7f01c5ce1bf93f6
title: Tableau Server Anwendungsserver
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_application-server.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_application-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2d200814bcac7508a0ba1555e6556d9de4b7aca8f4caddb5c88410358e44c09
description: Understand and troubleshoot the Tableau Server Application Server (VizPortal) process.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server Anwendungsserver

Der Anwendungsserver (VizPortal) verarbeitet die Aufrufe der Webanwendung und der REST-API. Der Anwendungsserver unterstützt auch das Durchsuchen und Suchen. Um eine hohe Verfügbarkeit des Anwendungsservers sicherzustellen, konfigurieren Sie Instanzen auf jedem Knoten im Tableau Server-Cluster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Application Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des Application Server-Prozesses ist auf der Seite „Status“ sichtbar. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Application Server-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizportal</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Was geschieht, wenn ein Application Server-Prozess fehlschlägt? Anforderungen, die von dieser Instanz behandelt werden, schlagen fehl, nachfolgende Anforderungen werden jedoch an andere laufende Application Server-Prozesse weitergeleitet. Unter der Annahme, dass der Knoten, auf dem sich der fehlgeschlagene Application Server befindet, noch läuft, sollte der fehlgeschlagene Prozess innerhalb von Sekunden automatisch neu gestartet werden.

## Beheben von Problemen mit dem Anwendungsserver

Ab Version 2024.2.0 können Administratoren ART-Daten (Activity and Resource Tracing) aktivieren, um Probleme mit dem Anwendungsserver zu beheben. Die erfassten ART-Daten bieten detaillierte Einblicke in die Speicher- und CPU-Auslastung. Dies kann nützlich sein, wenn auf Ihrem Server Neustarts des [Serverressourcen-Manager (SRM)](https://help.tableau.com/current/server-linux/de-de/perf_guidelines.htm#SRM) aufgrund nativer Speichersättigung mit dem Anwendungsserver (VizPortal) auftreten.

**Wichtig:** Wenn Sie ART aktivieren, werden zusätzliche Einträge in die Java- und CPP-Protokolle von Vizportal geschrieben. Sie sollten ART nicht aktiviert lassen, nachdem Sie die Untersuchung abgeschlossen haben. Deaktivieren Sie unbedingt ART, um zusätzlichen Speicherplatzverbrauch zu vermeiden.

### Aktivieren von ART-Daten auf Tableau Server

So aktivieren Sie ART-Daten:

1. Öffnen Sie als Administrator eine Eingabeaufforderung auf dem Primärknoten (d.h. auf dem Knoten, auf dem TSM installiert ist).
2. Führen Sie die folgenden tsm-Befehle aus:
    
    1. tsm configuration set -k [vizportal.enable\_art](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm#vizportal_enable_art) -v true
    2. tsm configuration set -k [vizportal.log\_art\_java](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm#vizportal_lot_art_java) -v true
    3. tsm configuration set -k [vizportal.art\_skip\_list](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm#vizportal_art_skip_list) -v "/v1/reportEventUnauthenticated,/v1/getSessionInfo,/v1/hasUnseenNotifications,/v1/refreshSession,/v1/getViews,/v1/getUsers,/v1/getWorkbooks,/v1/getView,/v1/getServerSettingsUnauthenticated,/v1/getProjectAncestors,/v1/getWorkbook"
    4. tsm restart

Anwendungsserverprotokolle finden Sie standardmäßig hier:

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\logs\\vizportal

### ART deaktivieren

Deaktivieren Sie ART-Daten, nachdem Sie Ihre Untersuchung abgeschlossen haben. Um ART zu deaktivieren, führen Sie die folgenden Befehle in einer Eingabeaufforderung aus:

1. tsm configuration set -k vizportal.enable\_art -v false
2. tsm configuration set -k vizportal.log\_art\_java -v false
3. tsm configuration set -k vizportal.art\_skip\_list -v ""
4. tsm restart