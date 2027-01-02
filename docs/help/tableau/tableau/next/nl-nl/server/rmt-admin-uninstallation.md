---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d010d33e6abcf9607b376363135c2873782621c9806cd3b390b5035467a81898
title: Resource Monitoring Tool verwijderen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b2531c0520ad6ec42b0ed2f75f6fe98fcda37e6fdea82b026f65513cd6bca52
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Resource Monitoring Tool verwijderen

De Resource Monitoring Tool\-installatieprogramma's omvatten ook verwijderingsprogramma's. Als u Windows gebruikt, zou u de actie voor verwijdering moeten kunnen uitvoeren vanuit **Programma's toevoegen/verwijderen**.

**Opmerking:** zie [Problemen met fouten bij verwijderen van RMT oplossen](https://help.tableau.com/v0.0/server/nl-nl/rmt-troubleshoot-uninstall.htm), als u problemen ondervindt bij het verwijderen van de Resource Monitoring Tool.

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