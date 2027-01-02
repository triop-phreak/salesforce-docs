---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d90e87869b78a67bee7985533a0a8078b876b0c4b8583e98bd885704640a70c4
title: Tableau Server Administration Controller
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server_process_tsm-admin-controller.md
canonical_url: https://help.tableau.com/current/server/de-de/server_process_tsm-admin-controller.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4319fc4d22dbd2e42b7e9e9feccee85bddf94fdb8ff708fe9d77d8932a7662b9
description: Understand and manage the Tableau Server Administration Controller (TSM Controller).
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server Administration Controller

Der Administration Controller-Prozess hostet die TSM-REST-API zum Konfigurieren und Verwalten Ihrer Tableau Server-Bereitstellung. Es kann nur eine einzige Instanz des Administration Controller im gesamten Cluster geben.

Dieser Prozess wird für den ersten Knoten des Clusters während der Installation automatisch konfiguriert. Es ist keine explizite Konfiguration erforderlich.

Der Administration Controller wird auch als _TSM Controller_ und _TSM Administration Controller_ bezeichnet.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Controller</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des  Administration Controller-Prozesses ist auf der Seite "Status" sichtbar, wo er als <span class="uicontrol">TSM&nbsp;Controller</span> angezeigt wird. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Administration Controller-Prozess generierte Protokolle befinden sich unter <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabadmincontroller</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

## Was passiert, wenn ein Administration Controller-Prozess fehlschlägt?

Wenn der Administration Controller ausfällt, sollte der Tableau Server-Cluster weiterhin funktionieren, jedoch sind die tsm-Befehle und die Webbenutzeroberfläche von TSM dann nicht mehr verfügbar. Sie können jedoch keine Änderungen oder Aktualisierungen an der Konfiguration oder Topologie vornehmen, bis der Administration Controller wieder betriebsbereit ist. Wie andere TSM-Dienste wird der Administration Controller automatisch neu gestartet, wenn er gestoppt oder ausgefallen ist.

Wenn der Administration Controller nicht auf dem Knoten gestartet wird, können Sie versuchen, den Dienst manuell zu starten. Führen Sie dazu den folgenden Befehl aus:

`sc start tabadmincontroller_0`

## Verschieben des Administration Controllers

Wenn der erste Knoten ausfällt, müssen Sie den Administration Controller und den Lizenzierungsdienst auf einen anderen Knoten verschieben, damit Tableau Server weiterhin funktionieren kann. Weitere Informationen zu der entsprechenden Vorgehensweise finden Sie unter [Wiederherstellen nach einem Ausfall des Ausgangsknotens](https://help.tableau.com/current/server/de-de/distrib_ha_init_node_fail.htm).

## Neustarten des Administration Controllers

Starten Sie den TSM Administration Controller neu:

`net stop tabadmincontroller_0`

`net start tabadmincontroller_0`

**Hinweis:** Sie müssen diese Befehle als Administrator über eine Eingabeaufforderung ausführen. Je nach Konfiguration Ihres Computers müssen Sie sie im Ordner `C:\Windows\System32` ausführen.

**Hinweis:** Es kann einige Minuten dauern, bis tabadmincontroller neu gestartet wird. Wenn Sie im nächsten Schritt versuchen, ausstehende Änderungen anzuwenden, bevor der Controller vollständig neu gestartet wurde, kann der TSM keine Verbindung zum Controller herstellen. Sie können mithilfe des Befehls `tsm status -v` verifizieren, dass der Controller ausgeführt wird. Der Tableau Server Administration Controller sollte mit dem Status "Wird ausgeführt" aufgeführt sein.