---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca5ea99ac0d818f69dd7388b0b62ac12cad7b8d3b25b7184b90d7c660889549e
title: Resource Monitoring Tool verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88e2d5dcb045b5d099c601c2775af71f3b5b2b163baa1da950de95be0245c2e2
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Resource Monitoring Tool verwijderen

Er zijn twee primaire verwijderingsscenario's die Resource Monitoring Tool ondersteunt:

- **Resource Monitoring Tool verwijderen:** Resource Monitoring Tool kan worden verwijderd met behulp van de opdracht `remove` dat elke Resource Monitoring Tool van Tableau\-service verwijdert van de computer waarop u de opdracht uitvoert. Het verwijdert ook data en Resource Monitoring Tool\-gebruikersaccounts en -groepen, maar behoudt configuratiebestanden, logboeken en back-upbestanden door ze te verplaatsen naar een tijdelijke map onder de map `/opt/tableau/tabrmt/data`.
- **Resource Monitoring Tool vernietigen:** als u Resource Monitoring Tool volledig wilt verwijderen van een computer, kunt u een script van Tableau gebruiken om Resource Monitoring Tool en alle gerelateerde bestanden te verwijderen. _Hiermee worden alle data en Resource Monitoring Tool\-componenten verwijderd, dus doe dit alleen als u weet dat u de computer wilt resetten naar de staat vóór de Tableau-installatie._ Mogelijk moet u dit doen als de technische ondersteuning deze stap aanbeveelt bij het oplossen van een installatieprobleem. Verwijder Resource Monitoring Tool volledig zonder eerst een versie te verwijderen. Met het script worden alle huidige versies op de computer verwijderd. Als u de huidige versie al hebt verwijderd en Tableau nu volledig wilt verwijderen, kunt u het script hiervoor op een tijdelijke locatie vinden.

## Resource Monitoring Tool verwijderen met behulp van `remove`:

- Voor RHEL-achtige distributies, waaronder CentOS:

`sudo yum remove tabrmt-master`

`sudo yum remove tabrmt-agent`

- Voor Ubuntu-distributies:

`sudo apt remove tabrmt-master`

`sudo apt remove tabrmt-agent`

## Resource Monitoring Tool vernietigen met behulp van het `tableau-rmt-obliterate`\-script:

Als u problemen ondervindt bij het verwijderen met behulp van de opdracht `remove`, kunt u het 'obliterate'-script gebruiken dat door Tableau wordt geleverd. Hiermee kunt u alle installatiebestanden van uw computer verwijderen. Standaard bevindt het 'obliterate'-script zich in `/opt/tableau/tabrmt/master/install-scripts/tableau-rmt-obliterate` op de RMT Server-machine en in `/opt/tableau/tabrmt/agent/install-scripts/tableau-rmt-obliterate` op agentmachines.

Als u al hebt geprobeerd om Resource Monitoring Tool te verwijderen met de opdracht `remove`, wordt het 'obliterate'-script automatisch naar `/var/tmp/tableau-rmt-obliterate` gekopieerd.

De informatie voor het uitvoeren van het script wordt hieronder beschreven:

1. Voer als rootgebruiker de volgende opdracht uit op de RMT Server-machine om RMT Server volledig te verwijderen:
    
    `/var/tmp/tableau-rmt-obliterate -m -y -y -y`
2. Voer als rootgebruiker de volgende opdracht uit op elke agentmachine om agents volledig te verwijderen:
    
    `/var/tmp/tableau-rmt-obliterate -a -y -y -y`

U kunt afdwingen dat alle bestanden, inclusief de logboekbestanden en back-ups, worden verwijderd met behulp van de volgende parameters:

`-y`

Vereist.

Hiermee verwijdert u Resource Monitoring Tool van deze computer. Moet drie keer worden opgegeven (`-y-y-y`) om te bevestigen.

`-m`

Is vereist om RMT Server te verwijderen.

Hiermee verwijdert u RMT Server.

`-a`

Is vereist om de agent te verwijderen.

Hiermee verwijdert u de Resource Monitoring Tool\-agent als deze is geïnstalleerd.

`-k`

Optioneel.

Hiermee kopieert u geen back-ups naar de map `logs-temp`.

`-g`

Optioneel.

Hiermee kopieert u geen logboekbestanden naar de map `logs-temp`.

## Wie kan dit doen?

Als u Resource Monitoring Tool wilt verwijderen, moet u over het volgende beschikken:

- Beheerdersrechten op de computer waarop u Resource Monitoring Tool installeert.
- Siterol van Tableau Server-beheerder.
- Beheerdersaccount voor Resource Monitoring Tool.