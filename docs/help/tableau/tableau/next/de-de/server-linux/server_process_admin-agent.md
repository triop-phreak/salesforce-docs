---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0482fa7c325e7e83caa3d0f11ff3520f4060cb8866582ee2a0541c1594c41cf2
title: Tableau Server Administration Agent
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/server_process_admin-agent.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/server_process_admin-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1fae5ab3a5a7d28bb65b3f7302fdc40be80cc5e6c25b4327e63cbb7b09b4a623
description: Understand the Tableau Server Administration Agent process.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server Administration Agent

Der TSM-Agent überwacht den Koordinationsdienst auf Änderungen an der Konfiguration oder Topologie und übermittelt neue Konfigurationen an jeden Dienst (Konfiguration) oder stellt neue Dienste bereit und entfernt alte (Topologie). Der Administration Agent überprüft außerdem alle Dienste für den Status und meldet diese zurück zum Koordinierungsdienst. Dieser Prozess wird für jeden Knoten des Clusters während der Installation automatisch konfiguriert. Es ist keine explizite Konfiguration erforderlich oder möglich.

Der Administration Agent kann auch als _TSM Administration Agent_ bezeichnet werden.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Agent</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des  Administration Agent-Prozesses ist nicht auf der Seite "Status" sichtbar. Verwenden Sie das TSM-CLI, um den Status anzuzeigen. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Administration Agent-Prozess generierte Protokolle befinden sich unter <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>tabadminagent</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Was geschieht, wenn ein Administration Agent-Prozess fehlschlägt? Alle anderen Tableau Server-Prozesse, die auf demselben Knoten ausgeführt werden, werden auf der TSM-Statusseite als "nicht verfügbar" angezeigt. Tableau Server funktioniert weiterhin wie erwartet, Sie können jedoch keine Konfigurations-/Topologieänderungen am Cluster vornehmen. Fehlgeschlagene Verwaltungs-Agent-Prozesse werden automatisch neu gestartet, solange der Computer selbst fehlerfrei ist. Wenn der Agent nicht auf dem Knoten gestartet wird, können Sie versuchen, den Dienst manuell zu starten, indem Sie den folgenden Befehl ausführen:

`sudo su -l tableau`

`systemctl --user start tabadminagent_0`