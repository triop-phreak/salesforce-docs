---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd54ceca91f3b99bbb80094f2917b73916596bb5e66afdcbcc70392702695bec
title: Neustart von Tableau Server-Computern mit mehreren Knoten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/distrib_server_restart.md
canonical_url: https://help.tableau.com/current/server/de-de/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 938aeadc1e4f55ebdf683be22d79f3c3503518b5b99a4693a61c48ce20c8775f
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Zum Hauptinhalt springen](#main-content)

# Neustart von Tableau Server-Computern mit mehreren Knoten

Für den Neustart der Computer, auf denen eine Tableau Server-Installation mit mehreren Knoten ausgeführt wird, müssen Sie einige spezifische Schritte ausführen.

So starten Sie Computer neu, auf denen eine verteilte Installation von Tableau Server ausgeführt wird:

1. Beenden Sie Tableau Server. Gehen Sie dazu wie folgt vor:
    
    1. Öffnen Sie auf dem ersten Knoten als Administrator eine Eingabeaufforderung.
    2. Führen Sie diesen tsm-Befehl aus:
        
        tsm stop
    3. Warten Sie, bis Tableau Server beendet ist.
2. Starten Sie die zusätzlichen Knotencomputer neu. Das sind alle anderen Computer _außer_ dem, auf dem der TSM-Verwaltungs-Controller ausgeführt wird.
3. Warten Sie, bis jeder der zusätzlichen Knotencomputer komplett neu gestartet ist, einschließlich der auf ihnen installierten Tableau-TSM-Prozesse (Tableau Services Manager).
4. Starten Sie den Primärknoten-Computer (den Computer, auf dem TSM ausgeführt wird) neu. Wenn er vollständig neu gestartet wurde und Tableau Server ausgeführt wird, sollten die Verbindungen zu jedem zusätzlichen Knoten wiederhergestellt werden.