---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a1574d731acfabdef6dd1c6a4a648505fc447011f01bcbef7cab1c19f5d8203
title: Resource Monitoring Tool verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ffd148cc68e84f99242620d80d1b44d29fcb289cb8e9cda546542c54c340d7fe
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Resource Monitoring Tool verwijderen

De Resource Monitoring Tool\-installatieprogramma's omvatten ook verwijderingsprogramma's. Als u Windows gebruikt, zou u de actie voor verwijdering moeten kunnen uitvoeren vanuit **Programma's toevoegen/verwijderen**.

**Opmerking:** zie [Problemen met fouten bij verwijderen van RMT oplossen](https://help.tableau.com/current/server/nl-nl/rmt-troubleshoot-uninstall.htm), als u problemen ondervindt bij het verwijderen van de Resource Monitoring Tool.

Voer de volgende stappen uit om Resource Monitoring Tool te verwijderen.

1. Om een volledige verwijdering te garanderen, verwijdert u alle volgende programma's:
    
    Programma's die op de RMT-server zijn geïnstalleerd:
    
    - Resource Monitoring Tool van Tableau
    - Erlang-configuratie voor Resource Monitoring Tool van Tableau
    - PostgreSQL-configuratie voor Resource Monitoring Tool van Tableau
    - Resource Monitoring Tool van Tableau\-vereisten
    - Installatieprogramma voor vereisten voor Resource Monitoring Tool van Tableau
    - RabbitMQ-configuratie voor Resource Monitoring Tool van Tableau
    
    Verwijder op de agentmachines de Resource Monitoring Tool van Tableau\-agent.
2. Nadat u alle hierboven genoemde programma's hebt verwijderd, verwijdert u de Tableau Resource Monitoring Tool-directory op de RMT Server- en agentmachines. De standaardlocatie van de datadirectory is: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool`.
    
    **Opmerking:** als u de Tableau Resource Monitoring Tool-directory niet verwijdert, worden bepaalde gegevens, zoals gebruikersnamen, wachtwoorden en configuratie-instellingen, bewaard en opnieuw gebruikt als u de Resource Monitoring Tool opnieuw installeert.

## Wie kan dit doen?

Als u Resource Monitoring Tool wilt verwijderen, moet u over het volgende beschikken:

- Beheerdersrechten op de computer waarop u Resource Monitoring Tool installeert.
- Siterol van Tableau Server-beheerder.
- Beheerdersaccount voor Resource Monitoring Tool.