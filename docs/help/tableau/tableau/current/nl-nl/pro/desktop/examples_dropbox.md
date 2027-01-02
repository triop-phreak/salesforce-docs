---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c26fa82344a25718b4bdc4139e735a82b478372686dea386e802c11842af024c
title: Dropbox
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_dropbox.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9cd3b3c1534b42344bdf18e954e76626b69df141c12788de63686f091a40ad8
description: Connect Tableau to Dropbox data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Dropbox

In dit artikel wordt beschreven hoe u Tableau verbindt met Dropbox-data en de databron instelt.

**Opmerking:** 'Team'-mappen zijn momenteel niet beschikbaar via de Dropbox-connector.

## Voordat u begint

Voordat u begint, moet u het e-mailadres en wachtwoord voor uw Dropbox-account ophalen.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Dropbox. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Doe het volgende in het tabblad dat door Tableau wordt geopend in uw standaardbrowser:
    
    1. Voer uw e-mailadres en wachtwoord in en selecteer Aanmelden.
    2. Selecteer Toestaan om Tableau Desktop toegang te geven tot uw Dropbox-bestanden en -mappen.
    3. Sluit het browservenster wanneer u daarvoor een melding krijgt.
    4. Zoek of selecteer het bestand waarmee u verbinding wilt maken en selecteer vervolgens Verbinding maken.
        
        **Opmerking:** deze connector ondersteunt mogelijk niet alle bestandstypen. Niet-ondersteunde bestandstypen zijn uitgegrijsd.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Selecteer het tabblad om uw analyse te starten.

Opmerking: Tableau ondersteunt geen draaitabellen in Dropbox.

## Data-interpreter gebruiken om uw data op te schonen

Als Tableau detecteert dat uw databron kan worden geoptimaliseerd voor analyse, wordt u gevraagd Data-interpreter te gebruiken. Data-interpreter kan subtabellen detecteren die u kunt gebruiken en unieke opmaak verwijderen die later in uw analyse problemen kan veroorzaken. Zie [Data uit Excel, CSV, PDF en Google Spreadsheets opschonen met Data-interpreter](https://help.tableau.com/current/pro/desktop/nl-nl/data_interpreter.htm) voor meer informatie.

## Problemen met Dropbox oplossen

### Verbindingen met meerdere accounts

Wanneer u webauthoring gebruikt of op internet publiceert, kunt u niet meerdere Dropbox-accounts in dezelfde werkmap gebruiken. U kunt verbindingen met meerdere Dropbox-accounts gebruiken in Desktop.

### Webauthoring met Internet Explorer 11 en Edge

In Internet Explorer 11 en Edge kunt u geen toegang krijgen tot een server via een onbeveiligde verbinding (http). Gebruik een beveiligde verbinding (https) of schakel over naar een andere browser.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.