---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76c786a05827515095f7c1d36615e7d41b0646927ed554340b587851f36b4bd1
title: Tableau Server VizQL Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_vizql-server.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_vizql-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5db3343dbccde72b042b9ac8efaa6deed4af4c29dcaddf6c6cdb9255dafd34ec
description: Der VizQL-Server lädt und stellt Ansichten dar und berechnet und führt Abfragen aus
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server VizQL Server

Der VizQL-Server lädt und stellt Ansichten dar und berechnet und führt Abfragen aus. Um eine hohe Verfügbarkeit für den VizQL Server-Prozess zu erzielen, konfigurieren Sie eine oder mehrere Instanzen, um sie auf mehreren Knoten auszuführen.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>VizQL Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des VizQL Server-Prozesses ist auf der Seite "Status" sichtbar. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den VizQL Server-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizqlserver</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Was geschieht, wenn ein VizQL Server-Prozess ausfällt? Wenn nur ein VizQL Server-Prozess läuft und ein Fehler auftritt, kann Tableau Server keine Ansichten mehr rendern. Hohe Verfügbarkeit erfordert die Konfiguration redundanter VizQL-Prozesse. Eine relativ typische Konfiguration besteht aus zwei bis vier VizQL Server-Prozessen auf jedem Knoten.

Dies dient gleichzeitig der Anforderung nach hoher Verfügbarkeit und Skalierbarkeit. Wenn mehrere VizQL Server-Prozesse ausgeführt werden, führt der Ausfall eines einzelnen Prozesses zu einem Ausfall aller Anforderungen und zum Verlust der Sitzungsdaten zum Zeitpunkt des Fehlers. Zukünftige Anforderungen werden an den anderen funktionierenden VizQL Server-Prozess weitergeleitet, der im Tableau Server-Cluster läuft.

## VizQL Server-Speicherüberwachung

**Wichtig:** Als Best Practice empfehlen wir Ihnen, die Standardwerte für die Einstellungen beizubehalten, es sei denn, Sie werden vom technischen Support von Tableau anderweitig angewiesen.

Ab Version 2026.2.0 überwacht VizQL Server seine Speicherauslastung und beendet inaktive Sitzungen, falls erforderlich.

### So überwacht VizQL Server die Speicherauslastung

Ab Tableau Server 2026.2.0 ist der Schlüssel `[native_api.close_old_sessions_if_memory_pressure_high](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm#close_old_sessions_if_memory_pressure_high)` auf `true` festgelegt. Wenn diese Einstellung aktiviert ist, überwacht VizQL Server seine Speicherauslastung jedes Mal, wenn eine neue Sitzung erstellt wird. Wenn die Speicherauslastung den durch `native_api.max_memory_pressure_percentage` definierten Schwellenwert überschreitet, werden die ältesten inaktiven Sitzungen geschlossen, um die Speicherauslastung zu reduzieren. Je höher die Speicherauslastung, umso aggressiver werden alte inaktive Sitzungen geschlossen. Sitzungen, die aktiv in Gebrauch sind und in denen der Benutzer mit einer Ansicht interagiert, werden nie geschlossen. Die Speicherrückgewinnung erfolgt im Hintergrund und verlangsamt oder blockiert die Erstellung neuer Sitzungen nicht.

Die Überwachung der VizQL-Speicherauslastung hängt von mehreren zusammenspielenden Konfigurationsschlüsseln ab:

| Konfigurationsschlüssel | Typ | Standardeinstellung | Beschreibung |
| --- | --- | --- | --- |
| `native_api.memory_limit_enabled` | Zeichenfolge | `true` | Steuert, ob eine Speicherüberwachung stattfindet. Wenn dieser Wert auf `false` gesetzt ist, findet keine Speicherüberwachung statt. |
| `native_api.close_old_sessions_if_memory_pressure_high` | Zeichenfolge | `true` | Legt fest, ob alte inaktive Sitzungen geschlossen werden sollen, wenn der Arbeitsspeicher knapp wird. |
| `native_api.max_memory_pressure_percentage` | Ganzzahl | `90` | Der Prozentsatz an Speicherauslastung, ab dem die proaktive Rückgewinnung von Sitzungen beginnt. (Die Vergleichsbasis ist das Prozessspeicherlimit, das durch `native_api.memory_limit_per_process_gb` oder `native_api.memory_limit_per_process_percentage` gesteuert wird). |
| `native_api.goal_memory_pressure_percentage` | Ganzzahl | `80` | Der Zielprozentsatz an Speicherauslastung, der durch die Rückgewinnung erreicht werden soll. Muss kleiner als `max_memory_pressure_percentage` sein. |
| `native_api.memory_limit_per_process_gb` | Ganzzahl | `0` | Ein absolutes Speicherlimit pro Prozess in Gigabyte. |
| `native_api.memory_limit_per_process_percentage` | Ganzzahl | `70` | Ein Prozentsatz des gesamten physischen Speichers zum Berechnen des Prozessspeicherlimits. Wird nur verwendet, wenn `native_api.memory_limit_per_process_gb` == 0. |
|   |   |   |   |