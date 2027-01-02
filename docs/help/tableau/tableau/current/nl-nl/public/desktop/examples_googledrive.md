---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5cb12c2f40133cfc7fe4c132846981f8ae772badba8823dbafb733b481ef45c9
title: Google Drive
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/examples_googledrive.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/examples_googledrive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b62e9371f99e065b89bb391b9dc1b77b92c5539c3f1a70e57d43b34e3a962a6c
description: Connect Tableau to Google Drive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Google Drive

In dit artikel wordt beschreven hoe u Tableau verbindt met Google Drive en de databron instelt.

**Opmerking:** Google Drive ondersteunt gedeelde bestanden vanaf versie 2023.1.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Het e-mailadres en wachtwoord voor Google

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Google Drive. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Doe het volgende in het tabblad dat door Tableau wordt geopend in uw standaardbrowser:
    
    1. Meld u aan bij Google Drive met uw e-mailadres of telefoonnummer en selecteer Volgende om uw wachtwoord in te voeren. Als er meerdere accounts worden weergegeven, selecteert u het account met de Google Drive-data waartoe u toegang wilt hebben. Voer vervolgens het wachtwoord in als u nog niet bent aangemeld.
    
    ![Aanmeldingsscherm van Google Drive.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/example_googlesheets_signin.png)
    
    3. Selecteer Toestaan, zodat Tableau Desktop toegang heeft tot uw Google Drive-data.
    4. Sluit het browservenster wanneer u daarvoor een melding krijgt.
    5. Selecteer een bestand in de lijst of gebruik het tekstvak om op naam of URL naar een bestand te zoeken. Selecteer vervolgens **Verbinding maken**. U kunt ook een bestand selecteren onder het tabblad Gedeeld met mij of Gedeelde drives.
        
        ![Koppel data op Google Drive aan Tableau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/connect_to_google_drive.png)
        
        **Opmerking:** deze connector ondersteunt mogelijk niet alle bestandstypen. Niet-ondersteunde bestandstypen zijn uitgegrijsd.
2. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer bovenaan de pagina de standaard databronnaam en voer een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de data kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Als uw Google Drive-bestand één tabel bevat, selecteert u het tabblad Werkblad om de analyse te starten.

## Over .ttde- en .hhyper-bestanden

Mogelijk ziet u .ttde- of .hhyper-bestanden wanneer u door de directory van uw computer navigeert. Wanneer u een Tableau-databron maakt die verbinding maakt met uw data, maakt Tableau een .ttde- of .hhyper-bestand. Dit bestand, ook wel een schaduwextract genoemd, wordt gebruikt om de snelheid waarmee uw databron in Tableau Desktop wordt geladen, te verbeteren. Hoewel een schaduwextract onderliggende data en andere informatie bevat die vergelijkbaar is met het standaard Tableau-extract, wordt een schaduwextract in een ander formaat opgeslagen en kan het niet worden gebruikt om uw data te herstellen.

**Opmerking**: .tde-bestanden worden niet langer ondersteund voor Tableau-versies na 2024.2. Alle extracten zijn nu in .hyper-indeling.

## Problemen met Google Drive oplossen

**Opmerking:** de ingebouwde wachtwoordfunctie is uitgeschakeld voor Google Drive. U kunt in plaats daarvan de ingesloten <gebruikersnaam> gebruiken.

### Datalimiet in Google Drive

Google Drive ondersteunt een beperkt aantal cellen (miljoenen) voor spreadsheets die zijn gemaakt in of geconverteerd naar Google Spreadsheets. Zie [Bestanden die je kunt opslaan in Google Drive](https://support.google.com/drive/answer/37603?hl=nl) in de Help van Google Drive voor meer informatie.

### Verbindingen met meerdere accounts

Wanneer u webauthoring of publiceren naar internet gebruikt, kunt u niet meerdere Google Drive-accounts gebruiken, zelfs niet als u verschillende verbindingen gebruikt. U kunt in Desktop meerdere Google Drive-accountverbindingen hebben.

### Webauthoring met Internet Explorer 11 en Edge

In Internet Explorer 11 en Edge kunt u via een onbeveiligde verbinding (http) geen toegang krijgen tot een server. Gebruik een beveiligde verbinding (https) of schakel over naar een andere browser.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/public/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/public/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.