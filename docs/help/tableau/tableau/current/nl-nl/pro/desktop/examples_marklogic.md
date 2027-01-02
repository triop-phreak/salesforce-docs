---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 335c601e5b7f009db8c6690c09e6a63b6abe3ed8c5baec9623d3f53d2c5e05db
title: MarkLogic
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_marklogic.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_marklogic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85b28546bf7bcca48c022676678439184f8e4e313d4a41a9191f10f210dbafec
description: Connect Tableau to a MarkLogic database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# MarkLogic

In dit artikel wordt beschreven hoe u Tableau verbindt met een MarkLogic-database en de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die als host fungeert voor de database waarmee u verbinding wilt maken
- Poortnummer voor het ODBC-serverproces
- Gebruikersnaam en wachtwoord
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

Gebruik deze connector met Tableau Desktop op een Windows-computer.

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken MarkLogic. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam in van de server die de database host waarmee u verbinding wilt maken.
    2. Voer het poortnummer in voor het ODBC-serverproces van de database waarmee u verbinding wilt maken.
    3. Voer uw gebruikersnaam en wachtwoord in.
    4. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    5. Selecteer Aanmelden.
        
        Als de verbinding niet lukt, controleer dan of uw gebruikersnaam en wachtwoord correct zijn en of het poortnummer de MarkLogic-database identificeert die door uw databasebeheerder is geconfigureerd. Als de verbinding nog steeds mislukt, heeft uw computer moeite met het vinden van de server. Neem contact op met uw netwerk- of databasebeheerder.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer in de vervolgkeuzelijst Schema een schema of gebruik het tekstvak om op naam naar een schema te zoeken.
    3. Selecteer onder Tabel een tabel of gebruik het tekstvak om op naam naar een tabel te zoeken.
    4. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

[Tableau en MarkLogic visualiseren ongestructureerde data](https://www.tableau.nl/about/blog/tableau-and-marklogic): lees het Tableau-blogbericht.