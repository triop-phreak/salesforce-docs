---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b8b98b5079847ac9e36429dc9b37db8b61ba5eb05ef7de28d6577b1dc051630
title: Tableau Semantiek
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_tableau_semantics.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_tableau_semantics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d2a031cd400af087658adc2260a480f4993eefc9dedd7627fa706e762c95b3d
description: Connect Tableau to Tableau Semantics models in Data 360 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Semantiek

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

Data Cloud en Tableau Next ondersteunen het maken van semantische modellen met behulp van het [Tableau Semantiek](https://www.tableau.com/nl-nl/blog/what-is-tableau-semantics)\-platform.Zie [Een semantisch model maken in Tableau Semantiek](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5) en [Over semantische modellen](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5) voor meer informatie.

Deze semantische modellen kunnen direct in Data Cloud en Tableau Next worden gebruikt, maar u kunt ze ook als databron in Tableau gebruiken.

De Tableau Semantiek-connector is uitgebracht met Tableau Desktop 2025.2.Deze connector verbindt Tableau naadloos met de modellen van Tableau Semantic die zijn gemaakt in Data Cloud of Tableau Next, en is beschikbaar voor Tableau Desktop en Tableau Cloud.

## Verbinding maken in Tableau Cloud of Tableau Desktop

Voer de volgende stappen uit om verbinding te maken met een Tableau Semantiek-model in Tableau Cloud of Tableau Desktop (versie 2025.2 en hoger).De eerste stappen zijn hetzelfde als bij de Data Cloud-connector.

1. Open eerst het menu **Data** en vervolgens **Nieuwe databron**.(Als u net Tableau Desktop hebt gestart, kunt u deze stap overslaan.)
2. Selecteer in het deelvenster **Verbinding maken** onder het gedeelte **Met een server** de optie **Tableau Semantiek**.
3. Log in en geef toegang wanneer daarom wordt gevraagd.
    
    > [!TIP]
    > 
    > De instantie-URL moet de genoemde URL zijn, bijvoorbeeld: `https://mycompany.my.salesforce.com`, niet `login.salesforce.com` of een URL zonder 'lightning'.U vindt de instantie-URL op de pagina Mijn domein in de Salesforce-instellingen.Vanuit uw Salesforce-organisatie: klik op het **tandwielpictogram** (Instellingen).Ga naar het vak Snel zoeken, zoek **Mijn domein** en selecteer dit.Zoek het veld **Huidige Mijn domein-URL**.
4. Selecteer de dataruimte.

## Verbinding maken in Tableau Server

Volg de relevante stappen voor [Tableau Server verbinden met de Salesforce Data Cloud](https://help.tableau.com/current/server/nl-nl/config_oauth_sfdc_cdp.htm).

## De Tableau Semantiek-connector gebruiken

Een semantisch model bevat per definitie meer dan alleen de data.De semantische informatie in het model wordt ook via de connector opgehaald met behulp van semantische query's.Semantische query's maken gebruik van een querysyntaxis die niet specificeert hoe de data moeten worden verkregen (wat er moet worden samengevoegd, hoe er moet worden geaggregeerd, enzovoort), maar die in plaats daarvan de benodigde data opvraagt en de rest overlaat aan het semantische bronmodel.

Extracten zijn niet beschikbaar voor Tableau Semantiek vanwege de mate waarin de functionaliteit afhankelijk is van het brondatamodel.

Semantische connectoren werken iets anders dan standaardconnectoren.Sommige Tableau-functies worden beïnvloed wanneer u een semantische databron gebruikt.Dit is vergelijkbaar met beperkingen of verschillen in functionaliteit bij [het gebruik van kubusdatabronnen](https://help.tableau.com/current/pro/desktop/nl-nl/cubes.htm#tableau-features-that-are-affected-when-you-use-a-cube-data-source) en is te danken aan de controle die de brontechnologie onderhoudt.

De meeste functionaliteit werkt zoals verwacht, maar er zijn enkele plaatsen waar dit niet het geval is.Soms kan Tableau-functionaliteit worden toegevoegd aan het semantische model, maar soms wordt de Tableau-functionaliteit volledig geblokkeerd.

Veel semantische kenmerken functioneren normaal, waaronder (maar niet beperkt tot):

- Bins
- Berekende velden, met enkele beperkingen: ATTR- en gebruikersfuncties zijn niet beschikbaar
- Aangepaste datums
- Het dupliceren van een veld, met enkele beperkingen: het bewerken van een kopie is niet beschikbaar voor berekeningen vanuit het semantische model
- Veldeigenschappen, conversie tussen meetwaarde en dimensie, of continu en discreet
- Geografische velden
- Groepen
- Velden verbergen
- Hiërarchieën
- Afbeeldingsrol voor URL-velden
- Deelvenster Data organiseren op basis van tabel of mappen
- Veldleden opnieuw voorzien van aliassen
- Veldnamen wijzigen
- Sorteren
- Standaardkleuren en -vormen instellen
- Velden opsplitsen

Databronnen die gebruikmaken van de Tableau Semantics-connector kunnen worden gepubliceerd naar Tableau Cloud of Tableau Server.

### Gelaagde functionaliteit

Tableau-functionaliteit kan soms worden toegevoegd aan de bron van het semantische model.Dit is meestal van toepassing op functionaliteit die is gemaakt in het semantische model, maar kan worden aangepast in Tableau.

Onder functionaliteit die oorspronkelijk is gemaakt in het semantische model, maar die in Tableau kan worden uitgebreid (gemaakt, bewerkt of aangepast), vallen de volgende bewerkingen:

- **Veldbeschrijvingen** kunnen lokaal worden bewerkt of aangemaakt.
- **Standaardaggregatie** is afkomstig uit het semantische model, maar kan in Tableau worden gewijzigd.Dit is alleen van invloed op de standaardaggregatie wanneer het veld wordt gebruikt in een Tableau-visualisatie.
- **Standaard sortering** wordt, net als alle sortering in een visualisatie, uitgevoerd door Tableau en niet teruggestuurd naar de bron.
- De **getalnotatie** is afkomstig uit het semantische model, maar kan in Tableau worden gewijzigd.
- **Het wijzigen van datatype** is mogelijk toegestaan, afhankelijk van waar het veld vandaan komt:
    - Voor velden uit het semantische model moeten gebruikers wijzigingen in datatypen in de bron aanbrengen in plaats van in Tableau
    - Voor velden die in Tableau zijn gemaakt, kan het datatype in Tableau worden gewijzigd.
- **Parameters** uit de semantische modelbron blijven beschikbaar en nieuwe parameters kunnen lokaal in Tableau worden toegevoegd.

Als deze semantische definities in het onderliggende model worden gewijzigd, worden de updates niet doorgevoerd in Tableau, omdat Tableau aanspraak heeft gemaakt op lokale controle.Als u de definities van het bronmodel wilt herstellen, wist u de definitie of draait u deze terug (bijvoorbeeld door de sortering te wissen of de veldnaam terug te draaien).In sommige gevallen, zoals bij het ophalen van een veldbeschrijving of parameter, moet u de veldbeschrijving wissen of de parameter verwijderen. Vervolgens moet u de databron vernieuwen of opnieuw laden.

### Functionaliteit die door semantische modellen wordt aangestuurd

Semantische modeldefinities hebben soms voorrang en blokkeren Tableau-aanpassingen.Dit geldt meestal voor specifiek semantische functionaliteit, zoals het wijzigen van datatypen.Tableau respecteert de definities van het semantische model en staat geen lokale wijzigingen toe.

Functionaliteit die niet beschikbaar is bij gebruik van een semantische connector:

- **Sets** kunnen niet worden gemaakt in Tableau, en sets die in het semantische model zijn gemaakt, zijn niet beschikbaar in Tableau.
- **Gecombineerde velden** kunnen niet worden gemaakt in Tableau, en gecombineerde velden die in het semantische model zijn gemaakt, zijn niet beschikbaar in Tableau.
- **Het wijzigen van datatype** is mogelijk toegestaan, afhankelijk van waar het veld vandaan komt:
    - Voor velden uit het semantische model moeten gebruikers wijzigingen in datatypen in de bron aanbrengen in plaats van in Tableau
    - Voor velden die in Tableau zijn gemaakt, kan het datatype in Tableau worden gewijzigd.
- **Aangepaste kalenders** zijn niet beschikbaar.
- **Gedesaggregeerde metingen** zijn niet beschikbaar omdat de semantische connector geaggregeerde data doorgeeft aan Tableau.
- **Onderliggende data** kan niet worden bekeken omdat de semantische connector geaggregeerde data doorgeeft aan Tableau.
- **Datatransformatiefuncties** zoals draaitabellen of het samenvoegen van niet-overeenkomende velden na een unie zijn niet beschikbaar.
- **Contextfilters** kunnen niet worden gemaakt, andere filtertypen wel.
- Specifieke berekeningen zijn niet beschikbaar, inclusief de **ATTR()** functie en **gebruikersfuncties**.

Sommige functionaliteit van databronnen als geheel is ook niet beschikbaar, waaronder de volgende:

- Datacombinatie
- Een databron extraheren
- Een databron vervangen

Er zijn een aantal gevolgen door het ontbreken van sets die verder reiken dan wat als semantiek kan worden beschouwd, of wat duidelijk aan sets gekoppeld is.Sommige native Tableau-functies zijn achter de schermen afhankelijk van sets.Omdat sets niet beschikbaar zijn voor semantische connectoren, zijn sommige aanvullende functies niet beschikbaar in Tableau.Dit omvat:

- Filteracties
    - Houd er rekening mee dat filteracties wel hun onderliggende set kunnen maken, maar dat deze ongeldig zal zijn.
- De filteropties Alleen behouden/Uitsluiten
- Het gebruik van een visualisatie in een dashboard
- Visualisaties in knopinfofilters