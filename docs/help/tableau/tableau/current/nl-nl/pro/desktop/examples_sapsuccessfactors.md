---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a92a4a3456ff1f4d8a903940f27e687cba4ece4505dd1e703f9cf859cb5f9a9
title: SAP SuccessFactors
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08995dfc2e0c140df10f1b9ea1ca7f6b4b6b856fc43007e4fb9f34483214e918
description: Connect Tableau to the SAP SuccessFactors application and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# SAP SuccessFactors

In dit artikel wordt beschreven hoe u Tableau verbindt met de toepassing SAP SuccessFactors en de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Account-ID voor omgeving
- Verificatie-informatie

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie SuccessFactors. Voor een volledige lijst met dataverbindingen selecteert u Meer onder Naar een server. Ga dan als volgt te werk:
    
    1. Voer de ID van de toepassing in.
    2. Voer de verificatie-informatie in.
    3. Selecteer **Aanmelden**.
    
    **Opmerking:** als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Neem contact op met de netwerk- of databasebeheerder als u nog steeds geen verbinding kunt maken.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaarddatabronnaam bovenaan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer een database in de vervolgkeuzelijst **Database**.
    3. Selecteer onder **Tabel** een tabel of gebruik het zoekveld om op naam naar een tabel te zoeken.
    
    ## Zie ook
    
    - [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
    - [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.