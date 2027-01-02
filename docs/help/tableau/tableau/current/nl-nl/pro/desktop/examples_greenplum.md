---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2533231ca48d0e01cb05cce004f7d8159ffff1ed5247a84a39147507db69b035
title: Pivotal Greenplum Database
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_greenplum.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_greenplum.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b6f6486fc95c26db6aa01a91a4bf29f73674280b83984b661213331d70c3978
description: Connect Tableau to a Pivotal Greenplum Database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Pivotal Greenplum Database

In dit artikel wordt beschreven hoe u Tableau verbindt met een Pivotal Greenplum Database en de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die als host fungeert voor de database waarmee u verbinding wilt maken
- Databasenaam
- Gebruikersnaam en wachtwoord
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken Pivotal Greenplum Database. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam in van de server waarop de database wordt gehost en de naam van de database waarmee u verbinding wilt maken.
    2. Voer de gebruikersnaam en het wachtwoord in.
    3. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    4. Selecteer Aanmelden.
    
    Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Sleep een tabel naar het canvas en selecteer vervolgens het tabblad van het blad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

### Ondersteuning voor ruimtelijke kolommen

Vanaf Tableau-versie 2019.2 kunt u verbinding maken met ruimtelijke kolommen. Zie [Verbinding maken met ruimtelijke data in een database](https://help.tableau.com/current/pro/desktop/nl-nl/maps_spatial_sql.htm) voor meer informatie.

Voor Pivotal Greenplum Databases met ruimtelijke kolommen raden we u aan het PostgreSQL-stuurprogramma te gebruiken dat op Windows met Tableau Desktop standaard is geïnstalleerd. (Tableau gebruikt het PostgreSQL-stuurprogramma als op macOS.) Om het PostgreSQL-stuurprogramma te kunnen gebruiken, moet u het Pivotal Greenplum Database-stuurprogramma van uw Windows-computer verwijderen, indien geïnstalleerd.

## Aanmelden op een Mac

Als u Tableau Desktop op een Mac gebruikt, moet u bij het invoeren van de servernaam om verbinding te maken een volledig gekwalificeerde domeinnaam gebruiken, zoals mydb.test.ourdomain.lan, in plaats van een relatieve domeinnaam, zoals mydb of mydb.test.

U kunt het domein ook toevoegen aan de lijst met zoekdomeinen voor de Mac-computer. Wanneer u dan verbinding maakt, hoeft u alleen de servernaam op te geven. Als u de lijst met zoekdomeinen wilt bijwerken, gaat u naar Systeemvoorkeuren > Netwerk > Geavanceerd en opent u het tabblad DNS.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.