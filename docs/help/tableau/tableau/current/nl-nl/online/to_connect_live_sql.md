---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5500cf0c66a52aa7ca1ff197508072ad6810130f8c76e12992a109fd5029e30a
title: "Tableau Cloud: liveverbindingen met SQL-gebaseerde data in de cloud toestaan"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_connect_live_sql.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_connect_live_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99a014a359b9e8d7f91c6ecf9a8015c1f92fa2d0e542ab746cc66a83f7d3232f
description: Allow live connections to SQL-based cloud data on Tableau Cloud.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Liveverbindingen toestaan met data die worden gehost op een cloudplatform

U hebt veel opties voor het beheren van de data in uw Tableau Cloud-werkmappen. U kunt zelf kiezen hoe u de data actueel houdt, afhankelijk van uw zakelijke behoeften. Afhankelijk van de databron kunt u gebruikmaken van een liveverbinding of kunt u een extract maken en een extractieplanning definiëren om de data actueel te houden. U kunt ook referenties insluiten of vereisen dat gebruikers hun referenties opgeven om toegang te krijgen tot de data wanneer ze weergaven openen die verbinding met inhoud maken.

Als u relationele data op een cloudplatform beheert, kunt u liveverbindingen met die data gebruiken wanneer u werkmappen en databronnen naar Tableau Cloud publiceert. Wanneer u een liveverbinding gebruikt, hoeft u geen statisch extract van de data te publiceren.

## Versleutelde verbindingen inschakelen

Het versleutelen van verbindingen met SSL is een optie voor onderliggende databronnen. U kunt SSL-versleuteling inschakelen voor verbindingen met uw gehoste SQL-data wanneer u de verbinding in Tableau Desktop maakt. Volg de volgende stappen om versleutelde verbindingen in te schakelen.

> [!TIP]
> 
> zorg ervoor dat Tableau Cloud op de toelatingslijst (veilige lijst) van uw dataprovider staat.

1. Maak in Tableau Desktop verbinding met de databron.
2. Schakel in het dialoogvenster Serververbinding het selectievakje SSL vereisen in.
3. Voor PostgreSQL, SQL Server-compatibele verbindingen en andere verbindingen die geen optie hebben om certificaten in de databron in te sluiten, klikt u op OK om het instellen te voltooien.
    
    Voor sommige compatibele verbindingen wordt de gekoppelde tekst onder het selectievakje SSL vereisen weergegeven. Dit geeft aan dat u een alternatief certificaatbestand kunt opgeven, zoals een zelfondertekend certificaat.
4. (Optioneel) Gebruik een zelfondertekend of ander aangepast certificaat om via SSL verbinding te maken met deze data.
    
    1. Selecteer de tekst van de link die wordt weergegeven.
        
        ![](/tableau/current/nl-nl/online/nl-nl/Img/to_connect_live_sql1.png)
    2. Geef in het dialoogvenster SSL-certificaat configureren en gebruiken het **.pem**\-bestand van het certificaat op.
        
        Voor MySQL-verbindingen met data die op Amazon RDS worden gehost, kunt u bijvoorbeeld verwijzen naar het zelfondertekende certificaatbestand van Amazon op [dit adres](https://rds.amazonaws.com/doc/mysql-ssl-ca-cert.pem).

### Niet-vertrouwde certificaten

Als u certificaten gebruikt die niet door Tableau Cloud worden vertrouwd, zoals zelfondertekende certificaten of certificaten die zijn ondertekend door de interne certificeringsinstantie van uw bedrijf, kunt u problemen ondervinden bij het maken van verbindingen vanuit Tableau Cloud. Probeer een van de volgende oplossingen.

- Als uw connector het insluiten van aangepaste certificaten toestaat, kunt u dat gebruiken. (Dit is de methode die in het vorige gedeelte werd gevolgd)
- Verkrijg nieuwe certificaten voor uw database die zijn ondertekend door een vertrouwde openbare certificeringsinstantie.
- Gebruik [Tableau Bridge](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm), de verbindingsproxy van Tableau. U kunt uw certificaten zodanig configureren dat deze worden vertrouwd op de computer waarop Bridge wordt uitgevoerd. Dit doet u met behulp van TDC-bestanden, eigenschappenbestanden of door uw certificaten te installeren in de Windows System Trust Store.

### Ondersteunde connectors

Raadpleeg het tabblad Tableau Cloud in het onderwerp [Creators: verbinding maken met data op het web](https://help.tableau.com/current/online/nl-nl/creator_connect.htm#connector_list) voor de lijst met ondersteunde connectors.

Voor meer informatie over de ondersteunde functies per connector, verwijzen wij u naar het specifieke connectoronderwerp in het gedeelte [Ondersteunde connectors](https://help.tableau.com/current/pro/desktop/nl-nl/exampleconnections_overview.htm) in Tableau Help.

**Opmerking**: niet alle connectors in deze lijst worden ondersteund door Tableau Prep Conductor. Aks u de lijst met ondersteunde connectors wilt te zien, opent u Tableau Prep Builder en breidt u het deelvenster Verbinding uit.

## Zie ook

- [Voorbeelden van connectors](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#exampleconnections_overview.htm) in Tableau Help