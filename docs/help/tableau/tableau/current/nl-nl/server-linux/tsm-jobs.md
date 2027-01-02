---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73a319558fb1b41a78883e0df76d8dd1a9d04f23fdc36af0c2c094f84971eb63
title: Tableau Service Manager-jobs
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/tsm-jobs.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/tsm-jobs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 800a08edf5e963281aeda0ee666fc5a28fbab58654c875880724692df8440e5c
description: Understand TSM jobs that configure and maintain Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Service Manager-jobs

TSM-jobs zijn beheertaken die helpen bij het configureren en onderhouden van Tableau Server. Deze jobs worden uitgevoerd door Tableau Services Manager.

Hier volgen enkele belangrijke TSM-jobs:

- **Opschonen**: Deze job wordt aangemaakt wanneer een opschoonopdracht wordt verzonden naar Tableau Server. Met de opschoonopdracht worden oude logboekbestanden en tijdelijke bestanden verwijderd. Zie [tsm maintenance](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#tsm-maintenance-cleanup) voor meer informatie over de TSM CLI-opschoonopdracht.
- **Implementaties**: Deze job wordt aangemaakt om alle configuratie-updates die u doorvoert in Tableau Server toe te passen. De job kan worden gestart via de TSM-webinterface of TSM CLI. Zie [tsm pending-changes](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm) voor meer informatie over de TSM CLI-opdracht. Enkele voorbeelden van configuratie-updates zijn: SSL inschakelen, Uitvoeren als gebruiker inschakelen en wijzigingen in de servertopologie.
    
    Afhankelijk van het aantal door te voeren topologiewijzigingen en de complexiteit ervan, kan deze job langer duren dan de vorige keer dat deze succesvol werd uitgevoerd. Als de vorige wijziging bijvoorbeeld een hot-topologiewijziging was en de huidige niet, kan het langer duren om de huidige job te voltooien dan de vorige.
- **Back-up genereren**: Deze job wordt aangemaakt wanneer een back-upopdracht naar Tableau Server wordt verzonden. Met de back-upopdracht wordt een back-upbestand van Tableau-data gemaakt (data in het Bestandsarchief en de opslagplaats). Zie [tsm maintenance backup](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#tsm) voor meer informatie over de TSM CLI-back-upopdracht.
    
    De tijd die nodig is om de back-upjob te voltooien, is afhankelijk van de hoeveelheid data waarvan een back-up moet worden gemaakt. Als de hoeveelheid data waarvan een back-up moet worden gemaakt is toegenomen sinds de laatste keer dat deze job werd uitgevoerd, zal het langer duren voordat de job is voltooid vergeleken met de vorige keer.
- **Tableau Server initialiseren**: Deze job wordt gestart om Tableau Server te initialiseren tijdens het installatieproces. Zie [tsm initialize](https://help.tableau.com/current/server-linux/nl-nl/cli_initialize_tsm.htm) voor meer informatie over de TSM CLI-opdracht.
- **Herstellen**: Deze job wordt aangemaakt wanneer een herstelopdracht wordt gegeven aan Tableau Server. Met de herstelopdracht herstelt u een back-upbestand van Tableau Server-data. Zie [tsm maintenance](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#tsm-maintenance-restore) voor meer informatie over de TSM CLI-herstelopdracht. De tijd die nodig is om de hersteljob te voltooien, is afhankelijk van de grootte van het back-upbestand. Als het back-upbestand groter is dan voorgaande keren, duurt het langer om de hersteljob te voltooien.
- **Server starten**: Deze job wordt aangemaakt om alle gestopte Tableau Server-processen te starten. De job kan worden gestart via de TSM-webinterface of TSM CLI. Zie: [tsm start](https://help.tableau.com/current/server-linux/nl-nl/cli_start_tsm.htm) voor meer informatie over de TSM CLI-opdracht.
- **Server stoppen**: Deze job wordt aangemaakt om alle actieve Tableau Server-processen te stoppen. De job kan worden gestart via de TSM-webinterface of TSM CLI. Zie [tsm stop](https://help.tableau.com/current/server-linux/nl-nl/cli_stop_tsm.htm) voor meer informatie over de TSM CLI-opdracht.

## TSM-jobs annuleren

U kunt jobs annuleren via de TSM-webinterface of via de TSM CLI. Zie [TSM-jobs annuleren](https://help.tableau.com/current/server-linux/nl-nl/tsm-jobs-cancel.htm) voor meer informatie.

## Andere artikelen in deze sectie