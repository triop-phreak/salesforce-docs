---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90c3fc48e96d6760ad747240e07037786bfe30eed0927119f7ca6a77ee554a54
title: Tableau Server - Microservicecontainers
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_container.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_container.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f40db0d76c78ad1d05254c162577df2eeeb7d424a9a788e2e004249a72ff1e8
description: Understand and manage Tableau Server microservice containers.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Microservicecontainers

Standaard wordt er één instantie van de interactieve microservicecontainer toegevoegd aan elk knooppunt waarop Toepassingsserver (VizPortal) is geïnstalleerd. Er wordt ook één instantie van de niet-interactieve microservicecontainer toegevoegd aan elk knooppunt waarop Backgrounder is geïnstalleerd. Hoewel u niet rechtstreeks een Microservicecontainer kunt toevoegen, kunt u indien nodig de TSM CLI gebruiken om het aantal instanties voor beide Microservicecontainers te wijzigen. Als alle instanties van Backgrounder of Toepassingsserver uit een knooppunt worden verwijderd, wordt het containerproces ook verwijderd.

Microservicecontainers en de microservices:

- Interactieve microservicecontainer:
    
    - MessageBus-microservice
    - Relationship Query-microservice
    - Credentials-service
    - Aanbevelingen voor microservice (toegevoegd in versie 2023.3.3)
- Niet-interactieve microservicecontainer:
    
    - Relationship Ingestor-microservice
    - External Content Provider-microservice
    - Flow Provider-microservice
    - Content Provider-microservice

## Status van microservicecontainer bekijken

U kunt de status van de Microservicecontainer-processen bekijken op de TSM-statuspagina of vanuit de opdrachtregel met behulp van de `tsm status -v`\-opdracht. Wanneer u de TSM-statuspagina gebruikt voor [Serverprocesstatus weergeven](https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm), is de status van elk containerproces zichtbaar, maar u kunt de status van de microservices in de containers niet zien. Wanneer u de opdrachtregel gebruikt, worden er meer details weergegeven, waaronder de status van elke afzonderlijke microservice.

### Status van microservicecontainer

De status van een containerproces is afhankelijk van de status van de microservices in de container. Wanneer alle microservices binnen een containerproces worden uitgevoerd zoals verwacht, is de containerstatus Actief (op de TSM-statuspagina) of `running` (bekeken vanaf de TSM-opdrachtregel). Als alle microservices binnen een containerproces worden gestopt, is de status voor de container Fout (op de TSM-statuspagina) of `stopped` (vanaf de TSM-opdrachtregel). Als een microservice is gestopt, maar er minstens één andere microservice actief is, is de containerstatus Gedegradeerd (op de TSM-statuspagina) of `degraded` (vanaf de TSM-opdrachtregel).

Wanneer alle microservices binnen een containerproces een actieve status hebben, is de containerstatus `Active`. Als een microservice in een container zich in een foutstatus bevindt (een status heeft van `stopped` ), is de status van het containerproces `degraded`. Als alle microservices in een container zich in een foutstatus bevinden, is de containerstatus `error`.

De status van de Microservice Container bekijken op de TSM-statuspagina:

1. Open TSM in een browser:
    
    http://<tsm-computer-name>:8850
2. Klik op **Status**:
    
    Op de pagina wordt de status weergegeven van de processen Interactieve microservicecontainer en Niet-interactieve microservicecontainer, evenals de status van andere processen die worden uitgevoerd als onderdeel van TSM of Tableau Server.
    
    U kunt de status van afzonderlijke microservices binnen een containerproces niet zien. Als het containerproces echter de status Actief (een groen vinkje) heeft, worden alle microservices in het proces uitgevoerd zoals verwacht. Gebruik de TSM-opdrachtregel om de status van afzonderlijke microservices te bekijken.
    
    **Opmerking**: De status van de containerprocessen wordt niet weergegeven op de oudere statuspagina van Tableau Server. Zie [Serverprocesstatus weergeven](https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm) voor details over de twee statuspagina's en hoe ze verschillen.

De status van de Microservicecontainer bekijken vanaf de TSM-opdrachtregel:

1. Open een opdrachtprompt als beheerder op het initiële knooppunt (het knooppunt waarop TSM is geïnstalleerd).
2. Voer de volgende opdracht uit:
    
    `tsm status -v`
    
    De uitvoer van de opdracht toont u de status van de containerservices en de microservices daarin:
    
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