---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24e326444830fd6fadc0246314d0eee51eb5e03dbf84c75b2e3a6420f211623e
title: Data verzamelen met de Tableau Server-opslagplaats
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/perf_collect_server_repo.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/perf_collect_server_repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cc842f31e06df143d53f3b6daa76a51553284d1c93a38af02a5d5c180f76a10
description: Collect performance data from the Tableau Server PostgreSQL repository.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data verzamelen met de Tableau Server-opslagplaats

De Tableau Server-opslagplaats is een PostgreSQL-database waarin data worden opgeslagen over alle gebruikersinteracties, zoals bijvoorbeeld extractvernieuwingen. U kunt toegang tot de opslagplaats inschakelen en de data erin gebruiken om de prestaties van Tableau Server te analyseren en begrijpen.

**Belangrijk:** Wijzig de opslagplaats niet rechtstreeks. Dit kan Tableau Server onbruikbaar maken. Eventuele wijzigingen die de klant aanbrengt in de opslagplaats zorgen ervoor dat uw installatie niet meer wordt ondersteund door Tableau.

Zoekt u naar Tableau Server in Windows? Zie [Data verzamelen met de Tableau Server-opslagplaats](https://help.tableau.com/current/server/nl-nl/perf_collect_server_repo.htm).

Nadat u toegang tot de Tableau Server-opslagplaats hebt ingeschakeld, kunt u weergaven maken met data uit de opslagplaats. De weergaven die u met deze data maakt, worden soms aangepaste beheerweergaven genoemd. Aangepaste beheerweergaven kunnen niet alleen worden gebruikt voor prestatiebewaking, maar ook voor het bijhouden van gebruikersactiviteit, werkmapactiviteit en meer. Zie [Aangepaste beheerweergaven maken](https://help.tableau.com/current/server-linux/nl-nl/adminview_postgres.htm) en [Over het Tableau Server-datawoordenboek](https://help.tableau.com/current/server-linux/nl-nl/data_dictionary.htm) voor meer informatie over het type data dat u voor deze weergaven kunt gebruiken. Als u alleen geïnteresseerd bent in prestatiedata, kunt u ook de vooraf geselecteerde databasetabellen in de voorbeeldwerkmap voor prestaties gebruiken.

## Toegang tot de Tableau-opslagplaats inschakelen

U kunt Tableau Desktop gebruiken om verbinding te maken met de Tableau Server-opslagplaats en er query's op uit te voeren met behulp van twee ingebouwde gebruikers. De gebruiker met de naam `tableau` heeft toegang tot verschillende databaseweergaven die u kunt gebruiken als onderdeel van het maken van uw eigen analyses van Tableau Server-activiteit. De gebruiker met de naam `readonly` heeft toegang tot extra databasetabellen waarmee u weergaven kunt maken voor nog diepgaandere analyses. Wij raden u aan deze gebruiker te gebruiken.

Voordat u verbinding kunt maken met de opslagplaats, moet u toegang tot de database inschakelen voor de gebruiker `readonly`. Gebruik de `tsm data-access repository-access enable`\-opdracht om toegang tot de opslagplaats in te schakelen. Wanneer u toegang tot de opslagplaats inschakelt, maakt u ook een wachtwoord voor de gebruiker `readonly`. Met dit wachtwoord krijgt u toegang tot de opslagplaats. Mogelijk moet u ook poort 8060 op het opslagplaatsknooppunt openen, zodat u verbinding kunt maken met de database.

1. Controleer of poort 8060 is geopend op de computer waarop de opslagplaats is geïnstalleerd. Dit is een vereiste als u op afstand verbinding maakt.
2. Schakel toegang tot de opslagplaats in en maak een alleen-lezen gebruikerswachtwoord:
    
    `tsm data-access repository-access enable --repository-username readonly --repository-password <PASSWORD>`
    
    Als uw wachtwoord speciale tekens bevat, moet u mogelijk escape-tekens gebruiken of het wachtwoord tussen aanhalingstekens plaatsen. Raadpleeg de documentatie voor de Linux-distributie die u gebruikt voor informatie over het doorgeven van speciale tekens in de bash-shell.
    
    Met deze opdracht wordt Tableau Server opnieuw gestart.
    
    **Opmerking:** Als u later besluit dat u de externe toegang tot de Tableau Server-opslagplaats wilt uitschakelen, gebruikt u de `tsm data-access repository-access disable`\-opdracht. Met deze opdracht schakelt u externe toegang tot de opslagplaats uit. Hierdoor wordt de toegang van localhost niet uitgeschakeld. Zie [tsm data-access repository-access disable](https://help.tableau.com/current/server-linux/nl-nl/cli_data-access.htm#repository-access-disable) voor meer informatie.

## Verbinding maken met de Tableau Server-opslagplaats

In dit gedeelte wordt beschreven hoe u verbinding maakt met een aangepaste set tabellen vanuit de Tableau Server-opslagplaats. Zie [Over het Tableau Server-datawoordenboek](https://help.tableau.com/current/server-linux/nl-nl/data_dictionary.htm) voor meer informatie over de tabellen waarmee u verbinding kunt maken.

1. Selecteer in Tableau Desktop Data > Verbinding maken met data en selecteer vervolgens PostgreSQL als de database waarmee verbinding moet worden gemaakt.
    
    **Opmerking**: mogelijk moet u stuurprogramma's voor de PostgreSQL-database installeren. U kunt stuurprogramma's downloaden van [www.tableau.com/nl-nl/support/drivers](http://www.tableau.com/nl-nl/support/drivers).
2. Voer in het dialoogvenster PostgreSQL-verbinding de naam of URL voor Tableau Server in het vak Server in. Als u een gedistribueerde serverinstallatie hebt, voert u de naam of het IP-adres in van het knooppunt waar de opslagplaats wordt gehost.
    
    Maak verbinding via de poort die u hebt ingesteld voor pgsql.port. Standaard is dit poort 8060.
3. Geef `workgroup` op als de database waarmee verbinding moet worden gemaakt.
4. Maak verbinding met de gebruikersnaam en het wachtwoord die u hebt opgegeven.
5. Klik op de optie **SSL vereisen** als u Tableau Server hebt geconfigureerd om SSL te gebruiken voor verbinding met de opslagplaats. Zie [Postgres SSL configureren om directe verbindingen van clients toe te staan](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_direct_cx.htm) voor meer informatie.
6. Klik op Verbinding maken.
    
    ![Een PostgreSQL-inlogscherm met velden voor server, poort, database, gebruikersnaam en wachtwoord.](/tableau/current/nl-nl/server-linux/nl-nl/Img/postgres_connection.png)
7. Selecteer een of meer tabellen om verbinding mee te maken.
    
    De gebruiker `tableau` heeft toegang tot alle tabellen die beginnen met een onderstrepingsteken of met `hist_`. U kunt bijvoorbeeld verbinding maken met `_background_tasks` en `_datasources`. De `hist_`\-tabellen bevatten informatie over servergebruikers die momenteel niet in de weergave [Acties door specifieke gebruiker](https://help.tableau.com/current/server-linux/nl-nl/adminview_user.htm) worden weergegeven. De gebruiker `readonly` heeft toegang tot aanvullende tabellen die kunnen worden gebruikt om andere informatie over servergebruik op te vragen.
    
    ![Een databronjoin van twee databronnen: historische gebeurtenistypen en historische gebeurtenissen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_custom2.png)
8. Klik op Naar werkblad.

## PostgreSQL-versie

Gebruik de volgende stappen om de versie van PostgreSQL te vinden die door Tableau Server wordt gebruikt:

1. Meld u bij Tableau Server aan als gebruiker met sudotoegang.
2. Gebruik de volgende opdracht om de versie van PostgreSQL te bekijken die op de machine is geïnstalleerd:
    
    $ postgres --version psql --version

Als de bovenstaande opdracht een fout oplevert, moet u mogelijk de directory zoeken. Gebruik de volgende stappen om de directory te zoeken:

1. $ locate find /opt/tableau –name psql
2. Navigeer naar het pad en voer de versieopdracht uit om de PostgreSQL-versie te vinden:
    
    $ postgres psql --version

U kunt ook verbinding maken met de werkgroepdatabase en de volgende query uitvoeren om de versie op te halen: `select version()`

## Andere artikelen in deze sectie