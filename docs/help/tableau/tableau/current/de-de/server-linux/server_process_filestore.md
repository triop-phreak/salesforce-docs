---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: edd59969e2929d8dbf639cfe2ab5ca5fab5ffadafa70768bd49a052364a69f8d
title: Tableau Server-Dateispeicher
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_filestore.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_filestore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 128aa9a9aab23511bddc92cb0bbee3d8941606562e7e47a40e72a178b831f306
description: Understand the Tableau Server File Store process for storing extracts.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Dateispeicher

In diesem Thema wird der Dateispeicherprozess beschrieben, wenn er für die lokale Ausführung in Tableau Server konfiguriert ist. Der Dateispeicher kann jedoch lokal und extern für Tableau Server ausgeführt werden. Weitere Informationen zum externen Tableau Server-Dateispeicher finden Sie unter [Externer Tableau Server-Dateispeicher](https://help.tableau.com/current/server-linux/de-de/server_external_filestore_storage.htm).

Der Tableau Server-Vorgang File Store steuert die Speicherung von Extrakten. Bei der Installation von Dateispeicher wird auch eine Data Engine-Instanz installiert, es sei denn, der Knotenpunkt verfügt bereits über eine Instanz einer Daten-Engine. In Hochverfügbarkeitsumgebungen (HA) stellt der File Store sicher, dass Extrakte mit anderen Dateispeicherknoten synchronisiert werden, damit sie verfügbar sind, wenn ein Dateispeicherknoten angehalten wird.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">File Store</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des File Store-Prozesses ist auf der Seite "Status" sichtbar. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den File Store-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>filestore</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

## Der Befehl decommission

Zum Entfernen einer Dateispeicherinstanz muss der Dateispeicher zunächst mit dem Befehl `tsm topology filestore decommission` außer Betrieb gesetzt werden. Wenn Sie den Dateispeicher nicht außer Betrieb setzen, bevor Sie versuchen, ihn zu entfernen, werden Sie dazu aufgefordert. Durch die Außerbetriebsetzung wird die Dateispeicherinstanz in den schreibgeschützten Modus versetzt. Zudem werden die in der Instanz enthaltenen eindeutigen Daten in mindestens einen anderen Dateispeicher im Cluster kopiert. Während der Außerbetriebsetzung einer Dateispeicherinstanz wird dies auf der Seite "Status" angezeigt. Sobald alle eindeutigen Inhalte in andere Dateispeicher-Knotenpunkte kopiert wurden, wird angezeigt, dass der außer Betrieb gesetzte Knotenpunkt entfernt werden kann.

### Außerbetriebnahme des Dateispeichers, wenn er sich am gleichen Ort wie der Administrative Controller befindet

Die Tableau-Sicherung ist am schnellsten, wenn sich eine Instanz des Dateispeichers auf demselben Knotenpunkt wie der TSM Administrative Controller befindet. Wenn Sie eine Instanz des Dateispeichers entfernen, der sich am gleichen Ort wie der Controller befindet, werden Sie vor den Auswirkungen auf die Leistung von Sicherungen gewarnt.