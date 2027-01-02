---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6549736641485a6205d6c4c996cd411d38ac1b47a882584178a9351f3d8ba41
title: SAP Sybase IQ
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_sybaseiq.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_sybaseiq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfec93bbb740a7d6a2cec1b19213b270122e7ed6fbf1cd4fabf4777e530b5772
description: Connect Tableau to an SAP Sybase IQ database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# SAP Sybase IQ

In dit artikel wordt beschreven hoe u Tableau verbindt met een SAP Sybase IQ-database-instantie en de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de host die de database host waarmee u verbinding wilt maken
- (Optioneel) Servernaam. Tableau ondersteunt Sybase IQ-multiplexen, dus een servernaam is niet nodig.
- Verificatiemethode: Windows-verificatie of gebruikersnaam en wachtwoord
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

Gebruik deze connector met Tableau Desktop op een Windows-computer.

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie SAP Sybase IQ. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de hostnaam die de database host waarmee u verbinding wilt maken.
    2. (Optioneel) Voer de servernaam in.
    3. Selecteer hoe u zich bij de server wilt aanmelden. Geef op of u Windows-verificatie of een specifieke gebruikersnaam en wachtwoord wilt gebruiken. Als de server met een wachtwoord is beveiligd, moet u de gebruikersnaam en het wachtwoord invoeren.
    4. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    5. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer uit de vervolgkeuzelijst Database een database of gebruik het tekstvak om op naam naar een database te zoeken.
    3. Selecteer onder Tabel een tabel of gebruik het tekstvak om op naam naar een tabel te zoeken.
    4. Sleep de tabel naar de bovenkant van de pagina Databron en selecteer vervolgens het tabblad Werkblad om de analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.