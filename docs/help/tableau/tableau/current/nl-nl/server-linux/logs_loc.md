---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28bd037019a17982b3e92b8450c8801a837644058e77b41f6a0193afa01e3154
title: Tableau Server-logboeken en locaties van logboekbestanden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/logs_loc.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 388d7415a6d5111304a4ca481e3dd4e4bd5f6c7bde80aa5af1e675146b9d7f99
description: Understand Tableau Server log files and their locations.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server-logboeken en locaties van logboekbestanden

Tableau Server genereert logboekbestanden als normaal onderdeel van de werking ervan. Elke service die als onderdeel van Tableau Server wordt uitgevoerd, genereert zijn eigen logboeken. Deze logboekbestanden bevatten informatie over wat er op de server gebeurt, wat de service of het proces doet en welke fouten of waarschuwingen er eventueel worden gegenereerd. De hoeveelheid informatie in de logboeken hangt af van welke service de logboeken schrijft, wat de registratieniveaus zijn en wat er op de server gebeurt.

Zoekt u naar Tableau Server in Windows? Zie [Locaties van serverlogboekbestanden](http://onlinehelp.tableau.com/current/server/nl-nl/logs_loc.htm "Opent een onderwerp in een nieuw browsertabblad").

Logboekbestanden kunnen nuttig zijn bij het identificeren en oplossen van problemen met Tableau Server. In sommige gevallen kunnen systeembeheerders logboeken bekijken en aanwijzingen vinden over wat er gebeurt, maar in de meeste gevallen zijn de Tableau Server-logboeken het nuttigst voor de Tableau-ondersteuning. Wanneer u een case opent bij de ondersteuning, wordt u mogelijk gevraagd om logboekbestanden vanuit uw server te verzenden.

**Opmerking:** de specifieke directory's en logboeken die door Tableau Server worden gegenereerd, zijn afhankelijk van de versie van de server die u gebruikt en de processen die u hebt geconfigureerd. Er worden periodiek nieuwe services en processen toegevoegd ter ondersteuning van nieuwe functionaliteit. Zie [Tableau Server-processen](https://help.tableau.com/current/server-linux/nl-nl/processes.htm) voor details over processen of services waarvoor u mogelijk logboeken kunt vinden.

## Tableau Server-logboekbestanden op een actief cluster

Als best practice geldt dat u logboekbestanden in een actieve Tableau Server-installatie niet mag bewerken of verwijderen. Dit kan namelijk onverwacht gedrag of uitval van de server veroorzaken. De meeste Tableau Server-logboeken worden naar een locatie in de datadirectory geschreven. Sommige logboeken worden naar andere locaties geschreven.

De eenvoudigste en veiligste manier om serverlogboekbestanden te verzamelen en te bekijken, is door een logboekarchief te maken. Dit is een gezipte verzameling van logboeken van alle knooppunten in een cluster. Als u denkt dat u om welke reden dan ook oude logboeken nodig hebt, bijvoorbeeld om ze te vergelijken met nieuwe logboeken na een upgrade of om ze naar de Tableau-ondersteuning te sturen bij het oplossen van een serverprobleem, maakt u een gezipt archief en verplaatst u het archief naar een veilige locatie die geen deel uitmaakt van uw Tableau Server-infrastructuur. Zie [Serverlogboekbestanden in een gezipt archief](#ServerLogsInArchve) voor meer informatie over logboekbestanden in een logboekarchief.

Logboeken kunnen veel ruimte in beslag nemen, vooral op een server die veel wordt gebruikt. U kunt de opdracht [tsm maintenance cleanup](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#cleanup) gebruiken om logboeken te verwijderen die u niet meer wilt of nodig hebt. Als u echter denkt dat u uw bestaande logboeken toch nodig hebt, kunt u overwegen deze te archiveren voordat u de opschoning uitvoert.

### Primaire logboeklocaties in een werkende Tableau Server-installatie

De meeste Tableau Server-logboeken worden naar de datadirectory geschreven, `/var/opt/tableau/tableau_server/data/tabsvc/logs/`. Subdirectory's worden voor elke instantie van een service gemaakt, met een naam die de servicenaam en de versiecode bevat. Bijvoorbeeld:

/var/opt/tableau/tableau\_server/data/tabsvc/logs/backgrounder

### Locaties van configuratiebestanden in een werkende Tableau Server-installatie

Naast logboeken voor elke service of elk proces bevat een `config` \-subdirectory configuratie-informatie over de service.

/var/opt/tableau/tableau\_server/data/tabsvc/config/backgrounder

Het kan zijn dat de Tableau-ondersteuning u vraagt om hier een aantal van te verzamelen als u met hen samenwerkt aan een serverprobleem. De inhoud kan door de ondersteuning worden geanalyseerd.

### Logboeken die niet op de primaire locatie zijn geschreven

Een paar logboeken maken geen deel uit van de hoofdset van logboeken en worden naar andere locaties dan de normale logboekdirectory's geschreven:

- Het TSM-logboek. Het `tsm.log`\-bestand bevindt zich in `<home dir>/.tableau/tsm`.
- Het installatielogboek. Het `app-install.log`\-bestand bevindt zich in `/var/opt/tableau/tableau_server/logs`.
- Het upgradelogboek. Het `app-upgrade.log`\-bestand bevindt zich in `/var/opt/tableau/tableau_server/logs`.
- Bash-scriptlogboeken. De meeste bash-scripts van Tableau Server die zich bevinden in de directory /scripts (`/opt/tableau/tableau_server/packages/scripts.<version>`) genereren hun eigen logboeken. Deze worden geschreven naar de directory `/var/tmp` elke keer dat een script wordt uitgevoerd.

## Serverlogboekbestanden in een gezipt archief

Mogelijk wilt u de logboekbestanden van Tableau Server bekijken of deze naar de Tableau-ondersteuning sturen als u een probleem met uw server ondervindt. Gebruik de opdracht `[tsm maintenance ziplogs](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#tsm4ziplogs)` om een gezipt archief te maken van logboekbestanden van alle knooppunten in uw installatie. Standaard worden de logboekbestandarchieven van Tableau Server verzameld in een zipbestand met de naam `logs.zip`, maar u kunt een andere bestandsnaam opgeven wanneer u het archief maakt. U kunt het archief van de server naar een lokale computer kopiëren en het daar openen of het naar de Tableau-ondersteuning sturen.

Wanneer u het archief uitpakt, wordt er voor elk knooppunt in het cluster een directory gemaakt. In die directory staan subdirectory's voor elke service of elk proces, volgens de volgende naamgevingsconventie:

<service\_name>\_<instance>.<version>.<build>

Als er meerdere instanties van een service op een knooppunt staan, zijn er meerdere directory's voor die service, één voor elke instantie. Als u bijvoorbeeld twee Backgrounders op een knooppunt hebt, ziet u directory's zoals deze:

backgrounder\_0.<version>.<build>
backgrounder\_1.<version>.<build>

De specifieke directory's en logboeken in het zipbestand zijn afhankelijk van welke versie van Tableau Server u hebt en welke processen u hebt geconfigureerd. Zie [Tableau Server-processen](https://help.tableau.com/current/server-linux/nl-nl/processes.htm) voor details over processen of services waarvoor u mogelijk logboeken kunt vinden.