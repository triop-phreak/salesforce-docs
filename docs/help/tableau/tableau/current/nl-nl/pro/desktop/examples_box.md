---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbaa11709a7faef4f53d33876b732f1fbe3bf68ab3bb192d8f1d0657178aa5c1
title: Box
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_box.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_box.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2860805d576329df10b97ea148d2ea9e685489ab99c72b529f4112999390ccf1
description: Connect Tableau to Box data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Box

In dit artikel wordt beschreven hoe u Tableau verbindt met Box-data en hoe u de databron instelt.

## Voordat u begint

Voordat u begint, hebt u het e-mailadres en wachtwoord van uw Box-account nodig.

## Verbinding maken en de databron instellen

1. Klik op de startpagina onder Verbinding maken op Box. Selecteer Meer onder Naar een server voor een volledige lijst met verbindingen. Doe het volgende in het tabblad dat door Tableau wordt geopend in uw standaardbrowser:
    
    1. Voer uw e-mailadres en wachtwoord in en klik vervolgens op Autoriseren.
    2. Klik op Toegang verlenen tot Box.
    3. Sluit het browservenster wanneer u daarvoor een melding krijgt.
    4. Zoek of selecteer het bestand waarmee u verbinding wilt maken en klik vervolgens op Verbinding maken.
        
        **Opmerking:** deze connector ondersteunt mogelijk niet alle bestandstypen. Niet-ondersteunde bestandstypen zijn uitgegrijsd.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Klik op het tabblad in het werkblad om uw analyse te starten.

## Data-interpreter gebruiken om uw data op te schonen

Als Tableau detecteert dat uw databron kan worden geoptimaliseerd voor analyse, wordt u gevraagd Data-interpreter te gebruiken. Data-interpreter kan subtabellen detecteren die u kunt gebruiken en unieke opmaak verwijderen die later in uw analyse problemen kan veroorzaken. Zie [Data uit Excel, CSV, PDF en Google Spreadsheets opschonen met Data-interpreter](https://help.tableau.com/current/pro/desktop/nl-nl/data_interpreter.htm) voor meer informatie.

## Tableau aan uw Box-account toevoegen

U kunt Tableau officieel inschakelen als goedgekeurde app voor uw Box-account. Zie [Inleiding tot Box App Center](https://support.box.com/hc/en-us/articles/360043692634-Introducing-Box-App-Center "Externe link") (in het Engels) op de website van Box voor meer informatie over het inschakelen van deze functie.

## Beperkingen en bekende problemen

Met de Box-connector kunt u verbinding maken met één Excel-, JSON- of tekstbestand.

### Bekende problemen

- Als u tijdens de verificatiefase meermaals op Toegang verlenen tot Box klikt, treedt er een fout op.
- Lange bestandsnamen zorgen ervoor dat de kolom niet meer goed is uitgelijnd.
- Het bestandsvenster verandert niet van formaat.
- Wanneer u webauthoring gebruikt of iets op het internet publiceert, kunt u niet meerdere Box-accounts in dezelfde werkmap gebruiken. U kunt op Tableau Desktop meerdere Box-accountverbindingen hebben.
- In Internet Explorer 11 en Edge kunt u geen toegang krijgen tot een server via een onbeveiligde verbinding (http). Gebruik een beveiligde verbinding (https) of schakel over naar een andere browser.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.