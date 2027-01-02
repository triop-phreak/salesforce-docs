---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b66aa793e1847d1a548d05705990303083a0aed3d90bf445829fb034627827f7
title: Teradata OLAP-verbinding
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_teradata_olap.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_teradata_olap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 476612663e3b23aec7b0e7da878c1b215b1703a3b13a30b73e67ba43a74f9be9
description: Establish a Teradata OLAP connection in Tableau and set up the data source.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Teradata OLAP-connector

In dit artikel wordt beschreven hoe u een Teradata OLAP-verbinding tot stand brengt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Verbindingsnaam
- Gebruikersnaam en wachtwoord

Gebruik deze connector met Tableau Desktop op een Windows-computer.

Wanneer u verbinding maakt met Teradata OLAP-data, selecteert u uit een lijst met verbindingen, waarbij elke verbinding een systeemdatabronnaam (DSN) vertegenwoordigt. Een verbinding wordt in de vervolgkeuzelijst weergegeven als er een systeem-DSN voor die verbinding bestaat. U kunt het hulpprogramma ODBC Data Source Administrator van Windows gebruiken om een systeem-DSN te maken, of contact opnemen met uw databasebeheerder.

### Stuurprogramma vereist

Voor deze connector is een stuurprogramma vereist om met de database te communiceren. Als het stuurprogramma niet op uw computer is geïnstalleerd, geeft Tableau een bericht weer in het dialoogvenster Verbinding met een link naar de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) waar u links naar stuurprogramma's en installatie-instructies kunt vinden.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Teradata OLAP-connector. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Ga dan als volgt te werk:
    
    1. Selecteer een verbinding in de vervolgkeuzelijst.
    2. Voer uw gebruikersnaam en wachtwoord in om u aan te melden bij de server.
        
        Als Tableau de verbinding niet tot stand kan brengen, controleer dan of uw referenties kloppen. Als u nog steeds geen verbinding kunt maken, heeft uw computer problemen met het lokaliseren van de server. Neem contact op met uw netwerk- of databasebeheerder voor hulp.
    3. Selecteer Aanmelden.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Zoek of selecteer een catalogus.
    3. Zoek of selecteer een multidimensionale databron uit de catalogus.
    4. Selecteer het tabblad om uw analyse te starten.

## Werken met Teradata OLAP-data

Benoemde sets uit een Teradata OLAP-databron worden weergegeven in het gebied Sets van het deelvenster Data in Tableau. U kunt met deze benoemde sets op dezelfde manier communiceren als met andere aangepaste sets in Tableau. Zie [Sets maken](https://help.tableau.com/current/pro/desktop/nl-nl/sortgroup_sets_create.htm) voor meer informatie. U kunt onderliggende data voor Teradata OLAP-databronnen bekijken, op voorwaarde dat de databasebeheerder deze functionaliteit heeft ingeschakeld. Zie [Onderliggende data weergeven](https://help.tableau.com/current/pro/desktop/nl-nl/inspectdata_viewdata.htm) voor meer informatie.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.