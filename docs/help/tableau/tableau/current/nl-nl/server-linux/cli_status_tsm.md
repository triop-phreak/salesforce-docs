---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dcbc6eba605d44f97783e9d42992eebc4bcd720116056c9bf58cc53482249cbd
title: tsm status
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cli_status_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cli_status_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2207108729f0e5c785ce5269837161bc5460bc702e1d7442ca1bb834e09765dd
description: Reference for the tsm status command to display the status of Tableau Server services and nodes.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tsm status

U kunt gebruikmaken van de opdracht `tsm status` om de status van Tableau Server en individuele services (processen) weer te geven die worden uitgevoerd als onderdeel van Tableau Server.

### Overzicht

`tsm status [global options]`

### Opties

\-v, --verbose

Optioneel.

Geef de status weer voor elk knooppunt in de cluster van Tableau Server.

`tsm status` retourneert een van deze potentiële statussen voor een Tableau Server-knooppunt:

- `RUNNING`: het knooppunt wordt uitgevoerd zonder foutstatussen voor een service of proces.
- `DEGRADED`: het knooppunt wordt uitgevoerd met één of meerdere primaire services (zoals de opslagplaats) in een foutstatus. Als u slechts één instantie van de berichtenservice hebt en deze uitvalt, blijft Tableau Server functioneren, maar wordt de status weergegeven als 'gedegradeerd' en kunnen gebeurtenisberichten verloren gaan. Zie [Tableau Server - Berichtenservice](https://help.tableau.com/current/server-linux/nl-nl/server_process_messaging_service.htm) voor meer informatie.
- `ERROR`: alle primaire services of processen bevinden zich in een foutstatus op het knooppunt.
- `STOPPED`: het knooppunt is gestopt, zonder foutstatussen.

Bij het uitvoeren van `tsm status` met de optie `--verbose`, retourneert TSM een status voor elke individuele service (proces). Mogelijke statusberichten zijn:

- `is running`: de service wordt uitgevoerd.
- `status is unavailable`: de status kan niet worden bepaald, bijvoorbeeld wanneer services worden opgestart.
- `is in a degraded state`: de service wordt uitgevoerd, maar retourneert fouten. Deze status geeft aan dat de service niet correct is geïnstalleerd, niet is geconfigureerd of op een of andere manier is mislukt.
- `is in an error state`: de service wordt uitgevoerd, maar retourneert fouten. Deze status geeft aan dat de service niet correct is geïnstalleerd of niet is geconfigureerd.
- `is synchronizing`: het Bestandsarchief-proces wordt gesynchroniseerd met een andere instantie van Bestandsarchief.
- `is decommissioning`: het Bestandsarchief-proces wordt buiten gebruik gesteld.
- `is running (Active Repository)`: de actieve opslagplaats wordt uitgevoerd. Dit is de verwachte status.
- `is running (Passive Repository)`: de passieve opslagplaats wordt uitgevoerd. Dit is de verwachte status wanneer er twee opslagplaatsen zijn geconfigureerd.
- `is stopped`: de service is gestopt. Dit betekent niet dat een service zich in een fout- of probleemstatus bevindt. Sommige services draaien alleen wanneer dat nodig is (bijvoorbeeld de Databaseonderhoud-service).

## Algemene opties

\-h, --help

Optioneel.

Toon de opdracht help.

\-p, --password <password>

Vereist, samen met `-u` of `--username` als er geen sessie wordt uitgevoerd.

Geef het wachtwoord op voor de gebruiker die wordt opgegeven in `-u` of `--username`.

Als het wachtwoord spaties of speciale tekens bevat, plaatst u deze tussen aanhalingstekens:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Optioneel.

Gebruik het opgegeven adres voor Tableau Services Manager. De URL moet beginnen met `https`. Voeg poort 8850 toe en gebruik de servernaam en niet het IP-adres. Bijvoorbeeld `https://<tsm_hostname>:8850`. Als er geen server is opgegeven, wordt uitgegaan van `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Optioneel.

Gebruik deze vlag om het zelfondertekende certificaat op de TSM-controller te vertrouwen. Zie [TSM-clients verbinden](https://help.tableau.com/current/server-linux/nl-nl/tsm_overview.htm#Connecti) voor meer informatie over certificaatvertrouwen en CLI-verbindingen.

\-u, --username <user>

Vereist als er geen sessie wordt uitgevoerd, samen met `-p` of `--password`.

Geef een gebruikersaccount op. Als u deze optie niet opneemt, wordt de opdracht uitgevoerd met de referenties waarmee u zich hebt aangemeld.