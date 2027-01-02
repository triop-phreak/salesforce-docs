---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44c450e50c97190d5a12188f91bded72c0af194740fb5f3279a6b4e6cc47811c
title: Progress OpenEdge
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_progress.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_progress.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c49ab46d47f4832f846a6a11a6169754ac874a776a251cba5ff797cf6e475389
description: Connect Tableau to a Progress OpenEdge database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Progress OpenEdge

In dit artikel wordt beschreven hoe u Tableau verbindt met een Progress OpenEdge-database en de databron configureert.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die als host fungeert voor de database waarmee u verbinding wilt maken
- Databasenaam
- Gebruikersnaam en wachtwoord
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

Gebruik deze connector met Tableau Desktop op een Windows-computer.

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Progress OpenEdge. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam in van de server die de database host waarmee u verbinding wilt maken.
    2. Voer de naam van de database in.
    3. Voer de gebruikersnaam en het wachtwoord in.
    4. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    5. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer onder Tabel een tabel of gebruik het tekstvak om op naam naar een tabel te zoeken.
    3. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.