---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e35b5ee5980de3afb8dde599f0515f785a94ad8b37de4f0b25726c417982ab37
title: Google Analytics
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_googleanalytics.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_googleanalytics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c5893930237d1d9ae596505e8de8c636c356aa95d2ee93ab2b86e8fcbd392d5
description: Connect Tableau to Google Analytics (Universal Analytics) and set up the data source.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Google Analytics

**Opmerking:**Tableau houdt zich aan het [gebruikersdatabeleid voor de API-services van Google](https://developers.google.com/terms/api-services-user-data-policy) en de vereisten voor beperkt gebruik bij het gebruiken of overdragen van informatie van Google API's naar andere apps.

In dit artikel wordt beschreven hoe u Tableau verbindt met Google Analytics (GA) en de databron instelt.

**Opmerking:** de Google Analytics 4-eigenschap wordt niet ondersteund.

## Voordat u begint

Verzamel de volgende verbindingsgegevens voordat u begint:

- E-mailadres en wachtwoord voor Google Analytics

## Aanbeveling

### Een aangepaste OAuth-client instellen om het IT-beleid van uw bedrijf te gebruiken

Met een aangepaste OAuth-client kunt u uw OAuth-configuratie volledig beheren op basis van uw eigen IT-beleid. De optie om uw eigen OAuth-client te gebruiken, zorgt ervoor dat u niet langer gebonden bent aan de releasecycli van Tableau en het rotatieschema voor de OAuth-client van Tableau. Zie [Aangepaste OAuth voor een site configureren](https://help.tableau.com/current/server/nl-nl/config_oauth_google.htm#custom) (in het Engels) voor meer informatie over het configureren van een eigen OAuth-client.

## Verbinding maken en de databron instellen

1. Start Tableau en selecteer onder Verbinding maken de optie Google Analytics. Selecteer Meer onder Met een server voor een volledige lijst met dataverbindingen. Doe het volgende in het tabblad dat door Tableau wordt geopend in uw standaardbrowser:

1. Meld u aan bij Google Analytics met uw e-mailadres of telefoon en selecteer vervolgens Volgende om uw wachtwoord in te voeren.

![Aanmeldingsscherm van Google Analytics met een veld waarin u uw e-mailadres of telefoonnummer kunt invoeren.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/example_googleanalytics2.png)

3. Selecteer Toestaan, zodat Tableau Desktop toegang heeft tot uw Google Analytics-data.
4. Sluit het browservenster wanneer u daarvoor een melding krijgt.

3. Doe het volgende op de databronpagina:

1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
2. Voer de stappen bovenaan de pagina Databron uit om de verbinding te voltooien.
    
    1. Stap 1: selecteer een accounteigenschap en profiel via de vervolgkeuzemenu's.
    2. Stap 2: selecteer filters voor een datumbereik en een segment.
        
        - U kunt voor Datumbereik een van de vooraf gedefinieerde datumbereiken selecteren of specifieke datums selecteren. Wanneer u een datumbereik selecteert, kan Google Analytics alleen volledige gegevens tot en met de voorgaande volledige dag verstrekken. Als u bijvoorbeeld Laatste 30 dagen kiest, worden data opgehaald voor de laatste 30 dagen met als laatste dag gisteren.
        - Selecteer voor Segment een segment om uw data te filteren. Segmenten zijn vooraf ingestelde filters die u kunt instellen voor een Google Analytics-verbinding. Standaardsegmenten worden door Google gedefinieerd en aangepaste segmenten worden door de gebruiker gedefinieerd op de Google Analytics-website. Met segmenten wordt ook voorkomen dat er steekproefdata worden geleverd, door de data te filteren zoals wordt gedefinieerd door het segment. Met een segment kunt u bijvoorbeeld resultaten krijgen voor een specifiek platform, zoals tablets, of voor een specifieke zoekmachine, zoals Google.
    3. **Opmerking:** Google Analytics beperkt de hoeveelheid data die in een query wordt geretourneerd. Wanneer u meer gegevens probeert op te halen dan Google Analytics in één query toestaat, retourneert Google Analytics in plaats daarvan steekproefdata. Als Tableau detecteert dat uw Google Analytics-query mogelijk steekproefdata retourneert, probeert Tableau de querybeperking te omzeilen en in plaats daarvan alle gegevens te retourneren. Zie [Alle data versus steekproefdata die voor een query worden geretourneerd](#Return) hieronder voor meer informatie.  
        
        Stap 3: voeg dimensies en meetwaarden toe met behulp van de vervolgkeuzemenu's Dimensie toevoegen en Meetwaarde toevoegen of selecteer een vooraf gedefinieerde groep meetwaarden in het vervolgkeuzemenu Meetwaardegroep kiezen. Sommige dimensies en meetwaarden kunnen niet samen worden gebruikt. Zie [Referentiehandleiding voor dimensies en meetwaarden](https://developers.google.com/analytics/devguides/reporting/core/dimsmets) (in het Engels) op de Google-ontwikkelaarswebsite voor meer informatie.
3. Selecteer het tabblad om uw analyse te starten. Nadat u het werkbladtabblad hebt geselecteerd, importeert Tableau de data door een extract te maken. Tableau Desktop ondersteunt alleen extracten voor Google Analytics. U kunt de data bijwerken door het extract te vernieuwen. Zie [Uw data extraheren](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_data.htm) voor meer informatie.

## Alle data versus steekproefdata die voor een query worden geretourneerd

Google Analytics beperkt de hoeveelheid data die voor een query worden geretourneerd en levert in plaats daarvan steekproefdata. Steekproefdata zijn een willekeurige subset van uw data. Wanneer u een analyse uitvoert op steekproefdata, kunt u interessante uitschieters missen en kunnen aggregaties onnauwkeurig zijn. Als Tableau detecteert dat uw query mogelijk steekproefdata retourneert, maakt Tableau standaard meerdere query's op basis van uw query. Vervolgens worden de resultaten van de query's gecombineerd om alle data te retourneren.

Het volgende bericht wordt weergegeven wanneer Tableau alle data retourneert.

![Queryantwoord met voorbeelddata.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ga_alldata_queryreturns.png)

Als de query binnen de grenzen van de querybeperkingen blijft, retourneert Google Analytics geen steekproefdata en wordt het bovenstaande bericht niet weergegeven.

#### Problemen met het retourneren van alle data oplossen

Als uw query nog steeds steekproefdata retourneert, houd dan rekening met het volgende:

- **Vereiste contextvariabele ontbreekt**: de Google Analytics 4-eigenschap wordt niet ondersteund.
- **Ontbrekende datumdimensie**: u moet de datumdimensie in uw query gebruiken om alle data te retourneren.
- **Te veel data**: het kan zijn dat uw query te veel data bevat. Verklein het datumbereik. Het minimale datumbereik is één dag.
- **Niet-aggregeerbare dimensies en meetwaarden**: sommige dimensies en meetwaarden kunnen niet in meerdere query's worden gescheiden. Als u vermoedt dat er een problematische dimensie of meetwaarde in uw query zit, beweeg dan de muis over de knop Alle data om de tooltip te bekijken die aangeeft welke dimensies of meetwaarden uit uw query moeten worden verwijderd.
- **Verouderde werkmappen**: werkmappen die zijn gemaakt in Tableau Desktop 9.1 en lager, kunnen niet alle data retourneren. Open de verouderde werkmap in Tableau Desktop 9.2 en hoger en sla de werkmap op.

#### Steekproefdata retourneren

In gevallen waarin de prestaties van de werkmap van cruciaal belang zijn of er specifieke dimensies en meetwaarden zijn die u in uw query wilt gebruiken die niet worden ondersteund door het standaardqueryproces van Tableau, gebruikt u in plaats daarvan steekproefdata. Selecteer de knop Steekproefdata maken om steekproefdata te retourneren.

![Queryantwoord met voorbeelddata.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ga_all_to_sampled.png)

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

[5 tips om meer uit Google Analytics te halen](https://www.tableau.com/nl-nl/learn/whitepapers/5-tips-get-more-google-analytics): lees het Tableau-whitepaper (in het Engels) (u moet zich registreren of aanmelden).