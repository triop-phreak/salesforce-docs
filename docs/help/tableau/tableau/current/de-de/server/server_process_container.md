---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2fdeb9251cd20e4b97263c22ca424e23b01ceda22a2c50ad58a2708c4ff17e7
title: Tableau Server Microservice-Container
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server_process_container.md
canonical_url: https://help.tableau.com/current/server/de-de/server_process_container.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0276635a97ec5b294bb68e06444820acd94f143841a6c1dd963569704f2336b6
description: Understand and manage Tableau Server microservice containers.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server Microservice-Container

Eine Instanz des interaktiven Microservice-Containers wird auf jedem Knoten zugefügt, auf dem der Anwendungsserver (Vizportal) aktiviert ist, und eine Instanz des nicht interaktiven Microservice-Containers wird jedem Knoten hinzugefügt, auf dem der Hintergrundprozess aktiviert ist. Sie können zwar keinen Microservice-Container direkt hinzufügen, jedoch können Sie bei Bedarf die TSM-Befehlszeile nutzen, um die Anzahl der Instanzen für beide Microservice-Container zu ändern. Wenn alle Instanzen der Hintergrundprozesskomponente oder des Anwendungsservers von einem Knoten entfernt werden, wird auch der Containerprozess entfernt.

Microservice-Container und die Microservices:

- Interaktive Microservice-Container:
    
    - Microservice "MessageBus"
    - Microservice "Relationship Query"
    - Anmeldeinformationsdienst
    - Empfehlungen zum Microservice (hinzugefügt in Version 2023.3.3)
- Nicht interaktive Microservice-Container:
    
    - Microservice "Relationship Ingestor"
    - Microservice "External Content Provider"
    - Microservice "Flow Provider"
    - Microservice "Content Provider"

## Anzeigen des Status von Microservice-Containern

Sie können den Status von Microservice-Containerprozessen auf der TSM-Statusseite einsehen oder über den Befehl `tsm status -v` in der Befehlszeile abrufen. Wenn Sie die TSM-Statusseite für das [Anzeigen des Status eines Serverprozesses](https://help.tableau.com/current/server/de-de/service_viewstatus.htm) verwenden, wird der Status der einzelnen Containerprozesse angezeigt. Sie können so jedoch nicht den Status von Microservices in den Containern sehen. Wenn Sie die Befehlszeile verwenden, werden mehr Einzelheiten angezeigt, darunter auch der Status der einzelnen Microservices.

### Status von Microservice-Containern

Der Status eines Containerprozesses hängt vom Status des im Container enthaltenen Microservice ab. Wenn alle Microservices in einem Containerprozess wie erwartet ausgeführt werden, ist der Status des Containers "Aktiv" (auf der TSM-Statusseite) bzw. `running` (wenn der Status über die TSM-Befehlszeile abgerufen wird). Wenn alle Microservices in einem Containerprozess angehalten werden, ist der Status des Containers "Fehler" (auf der TSM-Statusseite) bzw. `stopped` (über die TSM-Befehlszeile). Wenn ein Microservice angehalten wird, jedoch mindestens ein anderer Microservice ausgeführt wird, ist der Status des Containers "Herabgestuft" bzw. `degraded` (über die TSM-Befehlszeile).

Wenn alle Microservices in einem Container ausgeführt werden, ist der Status des Containers `Active`. Wenn ein beliebiger Microservice in einem Container den Status "Herabgestuft" (bzw. `stopped` ) aufweist, ist der Status des Containerprozesses `degraded`. Wenn alle Microservices in einem Container den Status "Herabgestuft" aufweisen, ist der Status des Containerprozesses `error`.

So können Sie den Status von Microservice-Containern über die TSM-Statusseite anzeigen:

1. Öffnen Sie TSM in einem Browser:
    
    http://<tsm-computer-name>:8850
2. Klicken Sie auf **Status**:
    
    Die Seite zeigt den Status der Prozesse "Interaktiver Microservice-Container" und "Nicht interaktiver Microservice-Container" sowie den Status anderer im Rahmen von TSM oder Tableau Server ausgeführter Prozesse an.
    
    Es ist nicht möglich, den Status einzelner Microservices innerhalb eines Containers anzuzeigen, aber wenn der Containerprozess den Status "Aktiv" aufweist (grünes Häkchen), werden sämtliche darin enthaltenen Microservices wie erwartet ausgeführt. Verwenden Sie die TSM-Befehlszeile, um den Status einzelner Microservices anzuzeigen.
    
    **Hinweis**: Der Status des Containerprozesses wird nicht auf der älteren Tableau Server-Statusseite angezeigt. Einzelheiten zu den beiden Statusseiten und dazu, worin sie sich unterschieden, finden Sie unter [Anzeigen des Status eines Serverprozesses](https://help.tableau.com/current/server/de-de/service_viewstatus.htm).

So können Sie den Status von Microservice-Containern über die TSM-Befehlszeile anzeigen:

1. Öffnen Sie als Administrator eine Eingabeaufforderung auf dem Primärknoten (d.h. auf dem Knoten, auf dem TSM installiert ist).
2. Führen Sie den folgenden Befehl aus:
    
    `tsm status -v`
    
    Die Ausgabe des Befehls zeigt Ihnen den Status der Containerservices und der darin enthaltenen Microservices:
    
    node1: TABLEAUSVR01
    Status: RUNNING
    'Tableau Server Gateway 0' is running.
    'Tableau Server Application Server 0' is running.
    'Tableau Server Interactive Microservice Container 0' is running.
        'MessageBus Microservice 0' is running.
        'Relationship Query Microservice 0' is running.
    'Tableau Server VizQL Server 0' is running.
    'Tableau Server VizQL Server 1' is running.
    'Tableau Server VizQL Server 2' is running.
    'Tableau Server VizQL Server 3' is running.
    'Tableau Server Cache Server 0' is running.
    'Tableau Server Cache Server 1' is running.
    'Tableau Server Coordination Service 0' is running.
    'Tableau Server Cluster Controller 0' is running.
    'Tableau Server Search And Browse 0' is running.
    'Tableau Server Backgrounder 0' is running.
    'Tableau Server Backgrounder 1' is running.
    'Tableau Server Non-Interactive Microservice Container 0' is running.
         'Relationship Ingestor Microservice 0' is running.
         'External Content Provider Microservice 0' is running.
         'Flow Provider Microservice 0' is running.
         'Content Provider Microservice 0' is running.
    'Tableau Server Data Server 0' is running.
    'Tableau Server Data Server 1' is running.
    'Tableau Server Data Engine 0' is running.
    'Tableau Server File Store 0' is running.
    'Tableau Server Repository 0' is running (Active Repository).
    'Tableau Server Tableau Prep Conductor 0' is running.
    'Tableau Server Elastic Server 0' is running.
    'Tableau Server Ask Data 0' is running.
    'Tableau Server Administration Agent 0' is running.
    'Tableau Server Administration Controller 0' is running.
    'Tableau Server Service Manager 0' is running.
    'Tableau Server License Manager 0' is running.
    'Tableau Server Client File Service 0' is running.
    'Tableau Server Database Maintenance 0' is stopped.
    'Tableau Server Backup/Restore 0' is stopped.
    'Tableau Server Site Import/Export 0' is stopped.
    'Tableau Server SAML Service 0' is stopped.
    c:\\Program Files\\Tableau\\Tableau Server\\packages\\scripts.near.18.1216.1859>