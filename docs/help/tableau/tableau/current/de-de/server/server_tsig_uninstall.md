---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 731374007601579fafc26e9f786b1b24a79c21848ed5dda95dd1feb6459a586f
title: Deinstallieren von Tableau Server Independent Gateway
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server/de-de/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f3426bebc26e810350f5ccde9c59a7188bea8288c6b9e779cdf44d72cd1cc27
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Deinstallieren von Tableau Server Independent Gateway

Dieses Thema führt Sie durch den Prozess der Deinstallation von Tableau Server Independent Gateway.

## Deinstallieren von Independent Gateway

Die Deinstallation von Independent Gateway ist ein zweistufiger Prozess:

1. Deaktivieren Sie die Independent Gateway-Instanz in Tableau Server mit TSM.
    
    Um Independent Gateway in Tableau Server zu deaktivieren, führen Sie diesen Befehl an der Eingabeaufforderung des ersten Tableau Server-Knotens aus:
    
    tsm topology external-services gateway disable
2. Deinstallieren Sie die Independent Gateway-Instanz, die Sie aktualisieren, von dem Computer, auf dem sie ausgeführt wird.
    
    Um Independent Gateway auf einem Windows-Computer zu deinstallieren, führen Sie das Setup-Programm aus und wählen Sie Deinstallieren. Wenn das Setup-Programm beendet ist, wurde Independent Gateway deinstalliert.

Um eine Instanz von Independent Gateway zu deinstallieren, entfernen Sie sie mit TSM aus dem Server-Cluster und deinstallieren Sie dann, nachdem Tableau Server vollständig neu konfiguriert wurde, Independent Gateway von dem Computer, auf dem es installiert war. Wenn Sie TSM verwenden, um die Instanz aus Tableau Server zu entfernen, sendet TSM keine Kommunikation mehr an die Independent Gateway-Instanz, sodass Independent Gateway nichts von den Konfigurationsänderungen erfährt. Independent Gateway antwortet jedoch weiterhin auf der Grundlage der letzten bekannten Konfiguration und Tableau Server akzeptiert diese Antworten weiterhin. Außerdem müssen Sie die Independent Gateway-Instanz von dem Computer entfernen, auf dem sie ausgeführt wird.