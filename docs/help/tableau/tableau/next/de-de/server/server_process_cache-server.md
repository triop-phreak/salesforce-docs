---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 313fc0c1194d7e7f3794255294ea219fdb405ee41b12a1542516c2aa24ee6a6e
title: Tableau Server Cacheserver
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/server_process_cache-server.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/server_process_cache-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 685cda332731845ae04fe82f962c179efca93c00846d96cad25c04d6775a7f96
description: Understand the Tableau Server Cache Server process for query caching.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server Cacheserver

Der Cacheserver stellt einen freigegebenen externen Cache bereit. Es handelt sich um einen Cache von Schlüssel-Wert-Paaren, die Informationen aus früheren Abfragen enthalten, um zukünftige Anforderungen zu beschleunigen. Konfigurieren Sie einen oder mehrere Cacheserver-Prozesse auf mehreren Knoten des Clusters, um einen hochverfügbaren Cacheserver zu erstellen.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Cache Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des Cache Server -Prozesses ist auf der Seite „Status“ sichtbar. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Cache Server -Prozess generierte Protokolle befinden sich unter <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>cacheserver</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Was geschieht, wenn der Cacheserver-Prozess ausfällt? Die Konsequenzen sind relativ mild. Tableau Server funktioniert weiterhin, aber Aktionen können länger dauern, da keine zwischengespeicherten Ergebnisse verfügbar sind. Wenn die Abfragen erneut ausgeführt werden, wird der neu gestartete Cache-Server erneut aufgefüllt, was die Sache fûr den Endbenutzer letztendlich beschleunigt. Tatsächlich hat der Cacheserver keine Auswirkungen auf die Verfügbarkeit. Er hat jedoch Auswirkungen auf verschiedene Leistungsszenarien für Endbenutzer.

Um die Auswirkungen auf die Benutzerleistung zu verringern, führen Sie mehrere Prozesse dieses Typs über den Cluster aus. Wir empfehlen Ihnen, nicht mehr als maximal sechs Cache-Server-Instanzen zu installieren und jeden Knoten auf nicht mehr als zwei zu beschränken. Unsere Tests haben ergeben, dass die Installation von mehr als insgesamt sechs Cache-Server-Instanzen in einer Tableau Server-Installation keine Verbesserung bringt und sich negativ auf die Leistung auswirken kann.

Ein fehlerhafter Cacheserver-Prozess wird automatisch neu gestartet. Solange der Computer selbst ansonsten funktionsfähig ist, wird der Cacheserver-Prozess neu gestartet.