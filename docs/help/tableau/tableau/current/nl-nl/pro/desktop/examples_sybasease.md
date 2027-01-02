---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ff39447286273cbabb12789aecec9d134a7217ad5d65be96cf954d301f40893
title: SAP Sybase ASE
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_sybasease.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_sybasease.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a64ab26819a7c685f352e6baf3b574dc7fab3112a002b7b126c74ea458ab3c06
description: Connect Tableau to an SAP Sybase ASE database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# SAP Sybase ASE

In dit artikel wordt beschreven hoe u Tableau verbindt met een SAP Sybase ASE-database-instantie en de databron instelt.

Tableau maakt verbinding met Sybase ASE versie 15.2 en hoger.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Naam van de server waarmee u verbinding wilt maken, het poortnummer en, als u eenmalige aanmelding gebruikt, de servicenaam
- Verificatiemethode: geïntegreerde verificatie (eenmalige aanmelding) of gebruikersnaam en wachtwoord
- (Optioneel) Initiële SQL-instructie die elke keer wordt uitgevoerd wanneer Tableau verbinding maakt

Gebruik deze connector met Tableau Desktop op een Windows-computer.

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie SAP Sybase ASE. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de naam in van de server waarmee u verbinding wilt maken en geef op welke poort u wilt gebruiken. Voer optioneel de servicenaam in. Als u eenmalige aanmelding gebruikt, moet u de servicenaam invoeren.
    2. Selecteer de Verificatiemethode:
        
        Geïntegreerde verificatie: selecteer deze optie als uw omgeving is geconfigureerd voor eenmalige aanmelding (SSO).
        
        Gebruikersnaam en wachtwoord: voer de gebruikersnaam en het wachtwoord in om u aan te melden bij de server.
    3. Selecteer Initiële SQL om een SQL-opdracht op te geven die aan het begin van elke verbinding moet worden uitgevoerd. Bijvoorbeeld wanneer u de werkmap opent, een extract vernieuwt, zich aanmeldt bij Tableau Server of naar Tableau Server publiceert (optioneel). Zie [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) voor meer informatie.
    4. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer uit de vervolgkeuzelijst Database een database of gebruik het tekstvak om op naam naar een database te zoeken.
    3. Selecteer in de vervolgkeuzelijst Schema een schema of gebruik het tekstvak om op naam naar een schema te zoeken.
    4. Selecteer onder Tabel een tabel of gebruik het tekstvak om op naam naar een tabel te zoeken.
        
        U kunt ook een opgeslagen procedure in de database opgeven. Om toegang te krijgen tot opgeslagen procedures, moet de database op de juiste manier worden geconfigureerd met een gekoppelde server. Dat kan een externe server of een verwijzing naar de database zelf zijn (_'loopback_' genoemd). Zie [Een opgeslagen procedure gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_stored_procedures.htm) voor meer informatie.
    5. Sleep de tabel of opgeslagen procedure naar het canvas en selecteer vervolgens het tabblad Werkblad om de analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

Opmerking: Kerberos-verificatie voor SAP Sybase ASE biedt geen ondersteuning voor delegatie. Dat betekent dat als u Geïntegreerde verificatie hebt geselecteerd, u Referenties voor viewer dus niet kunt gebruiken als de Verificatiemethode wanneer u een werkmap of databron publiceert naar Tableau Server. U kunt alleen Server uitvoeren als account gebruiken en het Uitvoeren als-gebruikersaccount van Tableau Server moet een account hebben in de SAP Sybase ASE-database.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.