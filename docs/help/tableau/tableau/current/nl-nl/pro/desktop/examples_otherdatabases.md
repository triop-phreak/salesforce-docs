---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9fc14c6386f3dd2527cba0611ed7d8ca7530a33ecade1830bdfbb7375a7095d8
title: Andere databases (ODBC)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_otherdatabases.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_otherdatabases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ce2b234ca538265cd565dc8b98ea72d4fdbd5ad0078394cc99d8ebec8e55a2a
description: Connect Tableau to other databases using a generic ODBC connection.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Andere databases (ODBC)

Wanneer u Tableau start, kunt u onder Verbinding maken de bestands- en databasetypen zien die door Tableau Desktop worden ondersteund. Selecteer Meer om de volledige lijst te zien. Voor ondersteunde bestanden en databases biedt Tableau systeemeigen connectors die zijn gebouwd en geoptimaliseerd voor die databronnen.

**Belangrijk:** als uw bestands- of databasetype wordt vermeld onder Verbinding maken, gebruikt u deze systeemeigen connector om verbinding te maken met uw data.

Als uw bestands- of databasetype niet is vermeld in de onderstaande lijst Verbinding maken, kunt u er mogelijk verbinding mee maken via de connector Andere databases (ODBC). ODBC (Open Database Connectivity) is een standaardmanier om verbinding te maken met een database. Als het stuurprogramma van de database waarmee u verbinding wilt maken de ODBC-standaard implementeert, kunt u Tableau verbinden met uw data voor uw database met het ODBC-stuurprogramma en de Tableau-connector Andere databases (ODBC).

**Opmerking**: voor versies 2023.3 en later van Tableau Desktop worden ODBC-stuurprogramma's van 32 bits niet langer ondersteund. Alleen stuurprogramma's van 64 bits worden weergegeven in de vervolgkeuzemenu's DSN (Data Source Name) en Stuurprogramma's.

**Opmerking**: Versie 2019.2.2 van Tableau Prep Builder ondersteunt verbinding met data via de ODBC-connector Andere databases. Deze ondersteunt echter niet dezelfde functionaliteit als Tableau Desktop. Volg voor Tableau Prep Builder de instructies in [Verbinding maken met ODBC](https://help.tableau.com/current/prep/nl-nl/prep_connect.htm#odbc) in de Tableau Prep Builder online hulp.

## De verbinding maken

Ga als volgt te werk om verbinding te maken met uw data via het ODBC-stuurprogramma:

1. Start Tableau en selecteer onder Verbinding maken de optie Andere databases (ODBC). Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen.
2. Voer de vereiste informatie in om verbinding te maken.
    
    Als de tabel- of schemanamen niet worden weergegeven, klikt u op het zoekpictogram of voert u de naam in het tekstvak in en klikt u op het zoekpictogram. Selecteer vervolgens de naam.

**Opmerking:** Wanneer u Andere databases (ODBC) gebruikt als u verbinding wilt maken met een database, kan de uitkomst variëren en kan compatibiliteit met Tableau Desktop\-functies niet worden gegarandeerd.

Als uw verbinding naar wens functioneert, kunt u beginnen met de analyse. Als u uw ODBC-verbinding echter moet aanpassen om de functionaliteit en prestaties te verbeteren, raadpleeg dan de artikelen onder [Andere databases (ODBC)](#see_also).

## Configureren voor publicatie en portabiliteit voor verschillende platforms

Wanneer u met een generieke ODBC-verbinding werkt, is aanvullende configuratie vereist om te zorgen dat de werkmappen en databronnen die u maakt, op verschillende computers en platforms kunnen worden gebruikt.

Voor publicatie en platformonafhankelijke overdraagbaarheid:

- We adviseren om databronnamen (DSN's) te gebruiken om rekening te houden met de verschillende stuurprogramma's en configuraties tussen systemen.
- Het stuurprogramma en DSN moeten worden geïnstalleerd en geconfigureerd zodat ze overeenkomen met de werkmap of databronverbinding.

> [!IMPORTANT]
> 
> **Belangrijk:** Wanneer u een DSN instelt, moet u er rekening mee houden dat gevoelige data (bijvoorbeeld gebruikersnaam en wachtwoord) in de logboeken als tekst zonder opmaak worden weergegeven en leesbaar zijn voor iedereen die toegang heeft tot de logboeken.

Ashley Garcia maakt bijvoorbeeld een databron Andere databases (ODBC). Deze maakt verbinding via een DSN waarvoor het bijbehorende ODBC-stuurprogramma op haar Windows-computer is geïnstalleerd. Hier ziet u een voorbeeld van de databronconfiguratie, inclusief de naam van de databron, die Ashley heeft gemaakt:

![Een configuratievenster voor een ODBC-databron met velden voor de naam van de databron, beschrijving, server, poort, gebruiker, wachtwoord en database. In het venster staan ook knoppen voor details, OK, annuleren en help.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/odbc_dsn.png)

Ashley kan een aantal dingen met deze databron doen zodat anderen deze kunnen gebruiken.

- Ze kan het publiceren op Tableau Server. Wanneer ze dit doet, moet Ashley de Tableau Server-beheerder vragen om dezelfde DSN te maken en het bijbehorende ODBC-stuurprogramma op de Tableau Server-computer te installeren, zodat de databron toegankelijk is voor Ashley en anderen.
- Ze kan de databron per e-mail naar collega's sturen. Ashley moet de collega's vertellen dat ze het bijbehorende ODBC-stuurprogramma op hun computers moeten installeren en dezelfde DSN moeten maken, zodat ze de databron in Tableau Desktop kunnen openen.

Wanneer u een werkmap of databron probeert te openen die is gemaakt met de connector Andere databases (ODBC) en uw werkstation niet correct is geconfigureerd (u hebt de DSN van de werkmap of de databron niet geconfigureerd of u hebt het ODBC-stuurprogramma niet geïnstalleerd), ziet u een foutmelding die begint met `Generic ODBC requires additional configuration`. U kunt deze fout oplossen door contact op te nemen met de uitgever van de werkmap of de databron of met de beheerder van Tableau Server om de informatie over de DSN en het ODBC-stuurprogramma op te vragen die overeenkomt met de werkmap of databron. Installeer vervolgens het stuurprogramma en configureer de DSN op uw computer.

### Een DSN maken

De methode die u gebruikt om een DSN te maken, is afhankelijk van uw besturingssysteem.

- Windows. Een DSN maken met de ODBC Driver Manager.
- OS X. Een DSN maken met een ODBC Manager-hulpprogramma. Als u het hulpprogramma niet op uw Mac hebt geïnstalleerd, kunt u het bijvoorbeeld downloaden van: [http://www.odbcmanager.net/](http://www.odbcmanager.net/). U kunt het bestand odbc.ini ook handmatig bewerken.
- Linux. Handmatig een DSN maken door het bestand odbc.ini te bewerken.
    
    **Opmerking**: Raadpleeg de documentatie bij uw besturingssysteem voor specifieke instructies over het maken van een DSN.

Raadpleeg de documentatie bij uw besturingssysteem voor specifieke instructies over het maken van een DSN.

## Tableau-ondersteuning voor verbindingen met Andere databases (ODBC)

Tableau biedt beperkte klantondersteuning voor verbindingen met Andere databases (ODBC). De ondersteuning helpt u bijvoorbeeld met de voorbeeldcode die in de Tableau-documentatie is opgenomen, of als uw verbinding wel werkt in Tableau Desktop, maar niet in Tableau Server. Tableau biedt echter geen ondersteuning voor het maken van of oplossen van fouten bij aangepaste TDC-bestanden. Voor hulp kunt u de andere onderwerpen in deze sectie bekijken, en u kunt vragen stellen en om hulp vragen op de [Forums van de Tableau Developer Community](https://community.tableau.com/s/topic/0TO4T000000QFApWAO/odbc-connection).

## Andere artikelen in deze sectie