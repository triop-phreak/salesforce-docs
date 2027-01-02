---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0400b1b684dc3948f7d99aabcf31f0f48d882c485d4af0514e9ad3af3e1c2c6
title: Bewakingsdata verkennen met Tableau-databronbestanden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-tds-files.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-tds-files.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e623a95459f8e926916dc5988ca71ddb06a187e38ccc148e6e175dd070dfd0b9
description: Explore Resource Monitoring Tool monitoring data using Tableau data source files.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Bewakingsdata verkennen met Tableau-databronbestanden

De Resource Monitoring Tool van Tableau bevat ingebouwde grafieken waarmee u de status en prestaties van Tableau Server kunt bewaken en analyseren.De data die Resource Monitoring Tool van Tableau afstemt kunnen worden gedownload als Tableau-databronbestanden (.tds) voor verkenning in Tableau Desktop.U kunt de .tds-bestanden downloaden vanuit het menu **Admin** met de Resource Monitoring Tool\-webinterface.Deze methode werkt voor configuraties van lokale en externe opslagplaatsen.

![Het vervolgkeuzemenu voor het beheren van Tableau Server.](/tableau/current/nl-nl/server/nl-nl/Img/rmt-tds-menu.png)

Hieronder vindt u een lijst met Tableau-databronbestanden (.tds) die u kunt downloaden:

- **Achtergrondtaken**: bevat informatie over geplande achtergrondtaken, zoals extractvernieuwingen, abonnementen en flows.
- **Dataquery’s**: informatie over alle query's die door Tableau Server worden uitgevoerd.
- **Gateway-aanvragen**: HTTP-aanvragen worden verwerkt door Tableau Server, inclusief sessiedata van VizQL Server.
- **Incidenten**: incidenten geregistreerd door de Resource Monitoring Tool.
- **Serverprestaties**: hardware- en procesinformatie van Tableau Server die wordt verzameld door de Resource Monitoring Tool.
- **Tableau-entiteiten**: informatie over de Tableau Server-sites, projecten, werkmappen en weergaven verzameld door de Resource Monitoring Tool.

## Vereisten

- De gebruikte versleuteling is SCRAM-SHA-256. Deze wordt ondersteund door Tableau Desktop 2020.4 en later.

## Toegang inschakelen voor de Resource Monitoring Tool PostgreSQL-database

Het Tableau-databronbestand (.tds) bevat een verbinding met de PostgreSQL-database van Resource Monitoring Tool.Voordat u verbinding kunt maken met een gedownload .tds-bestand, moet u toegang inschakelen voor de `readonly`\-gebruiker naar de Resource Monitoring Tool PostgreSQL-database.Zodra de `readonly`\-gebruiker toegang heeft, kunt u de gebruikersnaam en het wachtwoord voor `readonly` gebruiken om verbinding te maken met de Resource Monitoring Tool PostgreSQL-database uit het .tds-bestand in Tableau Desktop.

### Versies 2022.3 en later van Resource Monitoring Tool:

#### Resource Monitoring Tool met lokale opslagplaats:

1. Schakel op de RMT Server-computer toegang in tot de Resource Monitoring Tool PosgreSQL-database voor de `readonly`\-gebruiker:
    
    `rmtadmin data-access ReadOnly`
2. Start de Resource Monitoring Tool PostgreSQL-database om de configuratiewijziging door te voeren:
    
    `rmtadmin restart --db`
3. Haal het wachtwoord op voor de `readonly`\-gebruiker:
    
    `rmtadmin get db.readOnlyPassword`

#### Resource Monitoring Tool met externe opslagplaats:

U moet het RDS-exemplaar configureren om toegang vanuit Tableau Desktop toe te staan.Haal de gebruikersnaam en het wachtwoord op voor de Resource Monitoring Tool PostgreSQL-database en gebruik deze om .tds-bestanden te downloaden.Zie de [Documentatie op AWS-site](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ConnectToPostgreSQLInstance.html) voor meer informatie.

### Versies 2022.2 en eerder van Resource Monitoring Tool:

1. Open het bestand `postgresql.conf` in een teksteditor.Standaard bevindt het bestand zich op: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\data\postgresql<version>`
2. Werk `Listen_addresses = 'localhost'` bij naar `Listen_addresses = '*'`.
    
    **Opmerking:** u moet de '`#`' verwijderen uit deze regel.
3. Open het bestand `pg_hba.conf` in een teksteditor.Dit bestand bevindt zich ook in dezelfde map als het `postresql.conf`\-bestand.Standaard bevindt het bestand zich op: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\data\postgresql<version>`
4. Voeg het volgende toe aan het einde van het `pg_hba.conf`\-bestand en sla het bestand vervolgens op:
    
    `host all all 0.0.0.0/0 scram-sha-256`
    
    `host all all ::/0 scram-sha-256`
5. Start de Resource Monitoring Tool PostgreSQL-database voor het doorvoeren van de configuratiewijzigingen:
    
    `rmtadmin restart --db`
6. Haal het wachtwoord op voor de `readonly`\-gebruiker:
    
    `rmtadmin get db.readOnlyPassword`

## Verbinding maken met de RMT .tds-bestanden vanuit Tableau Desktop

Nadat toegang tot de Resource Monitoring Tool PostgreSQL-database is ingeschakeld voor de `readonly`\-gebruiker, kunt u verbinding maken met de gedownloade .tds-bestanden van Tableau Desktop.

1. Ga in Tableau Desktop naar **Bestand > Openen** en selecteer het .tds-bestand dat is gedownload van de Resource Monitoring Tool webinterface.
    
    **Opmerking**: mogelijk moet u stuurprogramma's voor de PostgreSQL-database installeren.U kunt stuurprogramma's downloaden van [www.tableau.com/nl-nl/support/drivers](http://www.tableau.com/nl-nl/support/drivers).
    
    Als Tableau Desktop niet automatisch verbinding maakt met de Resource Monitoring Tool Postgres-database nadat u het .tds-bestand hebt geopend, moet u mogelijk handmatig de gebruikersnaam en het wachtwoord voor `readonly` invoeren in het venster Verbinding bewerken in Tableau Desktop.

## Wie kan dit doen?

Resource Monitoring Tool\-beheerder of een Resource Monitoring Tool\-gebruiker met serverrol **TDS-bestanden downloaden**.