---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3b1037eb9dc72e2e7d7c5b23352b13f6a4c46947f76ad22a57897903c3dc630
title: MariaDB
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/examples_mariadb.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/examples_mariadb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c238629b9e8f91988194283f56a0afbd437bfb4c96c7310f5744e2874816fec
description: Connect Tableau to a MariaDB database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# MariaDB

In dit artikel wordt beschreven hoe u Tableau verbindt met een MariaDB-database en de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die als host fungeert voor de database waarmee u verbinding wilt maken
- Gebruikersnaam en wachtwoord
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken MariaDB. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:

1. Voer de naam in van de server die de database host waarmee u verbinding wilt maken.
2. Voer de gebruikersnaam en het wachtwoord in en selecteer vervolgens Aanmelden.
    
    Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.

3. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer een database in de vervolgkeuzelijst Database.
    3. Selecteer onder Tabel een tabel of gebruik het zoekveld om op naam naar een tabel te zoeken.
    4. Sleep een tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/v0.0/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/v0.0/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.