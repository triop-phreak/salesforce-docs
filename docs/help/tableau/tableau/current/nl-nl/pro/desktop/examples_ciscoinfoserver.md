---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e0eb292daf8de4d04d37bc87d5a6e9ccd837b035010f4d6b92516e27ad784bd
title: TIBCO Data Virtualization
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_ciscoinfoserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_ciscoinfoserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e379aeb66764b723ff7e5ff9738a9a9d615685c1374f9e4ff843bd3dc89f5da
description: Connect Tableau to a TIBCO Data Virtualization (formerly Cisco Information Server) database.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# TIBCO Data Virtualization

In dit artikel wordt beschreven hoe u Tableau verbindt met een virtuele database van TIBCO Data Virtualization (voorheen Cisco Information Server) en de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server die als host fungeert voor de data waarmee u verbinding wilt maken
- Domeinnaam (optioneel)
- Naam van databron
- Verificatiemethode: Windows-verificatie, Kerberos of gebruikersnaam en wachtwoord
- Maakt u verbinding met een SSL-server?
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

Gebruik deze connector met Tableau Desktop op een Windows-computer.

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie TIBCO Data Virtualization. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam in van de server die als host fungeert voor de data waarmee u verbinding wilt maken.
    2. Voer de naam in van het domein (optioneel).
    3. Voer de naam in van de databron , waarmee u verbinding wilt maken.
    4. Selecteer hoe u zich bij de server wilt aanmelden. Geef aan of u Windows-verificatie, Kerberos of een gebruikersnaam en wachtwoord wilt gebruiken.
        
        Schakel het selectievakje SSL vereisen in wanneer u verbinding maakt met een SSL-server.
    5. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    6. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Voer in de vervolgkeuzelijst Catalogus de catalogusnaam in het tekstvak in of selecteer de catalogus in de lijst.
    3. Voer in de vervolgkeuzelijst Schema de schemanaam in het tekstvak in of selecteer het schema in de lijst,
    4. Voer onder Tabel de tabelnaam in het tekstvak in of selecteer de tabel in de lijst.
    5. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.