---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aec7347163e3a457ea6dfde666d1dabad4dc9c8a3c30e98162d06048f1a291ac
title: Jira
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_jira.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_jira.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0bd62aa6a34540526d0428889daa17f5b3e93fc4a12c2bffaf359d7f1034dc93
description: Connect Tableau to Jira and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Jira

In dit artikel wordt beschreven hoe u Tableau verbindt met Jira en hoe u de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- URL van Jira-eindpunt
- Gebruikersnaam
- API-token of wachtwoord

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer Jira onder Verbinding maken. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Voer de **URL** van het Jira-eindpunt en de **Gebruiker** in.
    2. Selecteer een **Verificatieschema** en voer het vereiste API-token of wachtwoord in.
    3. Selecteer Aanmelden.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
2. Doe het volgende op de databronpagina: 
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer in de vervolgkeuzelijst Database het zoekpictogram of typ de schemanaam in het tekstvak en selecteer het zoekpictogram. Selecteer vervolgens het schema.
    3. Selecteer in het tekstvak Tabel een tabel of gebruik het zoekveld om naar een tabel te zoeken.
    4. Sleep de tabel naar het canvas en selecteer vervolgens het tabblad van het werkblad om uw analyse te starten.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.