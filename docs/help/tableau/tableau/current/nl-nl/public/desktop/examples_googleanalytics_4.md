---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de5fae23fc1d3aac41cfd3f37ebfd05b06427d97a21768ea1690af35e747ac11
title: Google Analytics 4
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/examples_googleanalytics_4.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/examples_googleanalytics_4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b6446cd2087129e05245d91a11f06eceecd289c5146535f362fdb3237ec0cd8
description: Connect Tableau to Google Analytics 4 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Google Analytics 4

**Opmerking:** Tableau houdt zich aan het [beleid voor gebruikersgegevens van Google's API-services](https://developers.google.com/terms/api-services-user-data-policy) en de vereisten voor beperkt gebruik bij het gebruiken of overdragen van informatie van Google API's naar andere apps.

In dit artikel wordt beschreven hoe u Tableau verbindt met Google Analytics 4 en de databron instelt.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- Het e-mailadres en wachtwoord voor Google Analytics

## Aanbeveling

### Stel een aangepaste OAuth-client in om het IT-beleid van uw bedrijf te gebruiken

Met een aangepaste OAuth-client kunt u uw OAuth-configuratie volledig beheren op basis van uw eigen IT-beleid. De optie om uw eigen OAuth-client te gebruiken, zorgt ervoor dat u niet langer gebonden bent aan de releasecycli van Tableau en het rotatieschema voor de OAuth-client van Tableau. Zie [Aangepaste OAuth voor een site configureren](https://help.tableau.com/current/server/nl-nl/config_oauth_google.htm#custom) (in het Engels) voor meer informatie over het configureren van een eigen OAuth-client.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder **Verbinding maken** de optie **Google Analytics 4** in de lijst met **Aanvullende connectors**.
2. Selecteer **Installeren en Tableau opnieuw opstarten** om de connector te installeren.
3. Als Tableau weer is opgestart, selecteert u onder **Verbinding maken** de optie **Google Analytics 4** in de lijst met Geïnstalleerde connectors.
4. Meld u aan met uw Google-e-mailadres en -wachtwoord.
5. Vink het toestemmingsvakje aan om Tableau toestemming te geven uw Google Analytics-data weer te geven en te downloaden.
6. Volg de stappen in het dialoogvenster van Google Analytics 4 om de verbinding te voltooien.

1. Selecteer een **Account** en **Eigenschap**.
2. Selecteer bij **Datumbereik** een standaard datumbereik of specifieke datums.

Het datumbereik kan een vaste start- en einddatum zijn, relatief ten opzichte van een vaste startdatum of relatief ten opzichte van de vernieuwingsdatum (de actuele datum waarop de verbinding wordt gemaakt of vernieuwd).

4. Voeg dimensies en statistieken (meetwaarden) toe.
    
    **Opmerking:** sommige dimensies en meetwaarden kunnen niet samen worden gebruikt. Zie [Referentiehandleiding voor dimensies en meetwaarden](https://ga-dev-tools.google/ga4/dimensions-metrics-explorer/) (in het Engels) op de Google-ontwikkelaarswebsite voor meer informatie.
5. Controleer uw verbindingskenmerken en selecteer **Verbinding maken**.

1. (Optioneel) Selecteer bovenaan de pagina **Databron** de standaard databronnaam en voer een unieke databronnaam in voor gebruik in Tableau.
    
    Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
2. Selecteer het tabblad Werkblad om de analyse te starten. Nadat u het werkbladtabblad hebt geselecteerd, importeert Tableau de data door een extract te maken.

**Opmerking:** Tableau ondersteunt alleen extracten voor Google Analytics 4. U kunt de data bijwerken door het extract te vernieuwen. Zie [Uw data extraheren](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_data.htm) voor meer informatie.

## Problemen met Google Analytics 4 oplossen

### Rapporttypen

De Google Analytics 4-connector is afhankelijk van de basisfuncties voor kernrapportage van de Google Analytics Data API. Cohort-, Pivot-, Realtime- en Funnel-rapporten worden momenteel niet ondersteund.

## Quota’s

Het gebruik van de Google Analytics 4-connector is onderhevig aan de Google Analytics Data API-quota's in de categorie voor kernquota. Meer details vindt u in de [Google Analytics Data API-handleiding](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas) (in het Engels).

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/public/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/public/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

[5 tips om meer uit Google Analytics te halen](https://www.tableau.com/nl-nl/learn/whitepapers/5-tips-get-more-google-analytics): lees het Tableau-whitepaper (in het Engels) (u moet zich registreren of aanmelden).