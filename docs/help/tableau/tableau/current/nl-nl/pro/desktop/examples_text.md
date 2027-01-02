---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 212eed4e90b733eac9f8b88369157b1c885315576dbdf89cf075d79da5780936
title: Tekstbestand
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_text.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_text.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ebd9fc4a2407522eec88290aa5b2690d09a64b5a3c7d2a769b3fc9ae7a9351c
description: Connect Tableau to delimited text file data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tekstbestand

In dit artikel wordt beschreven hoe u Tableau verbindt met data uit een tekstbestand en de databron instelt. Tableau maakt verbinding met tekstbestanden met scheidingstekens (\*.txt, \*.csv, \*.tab, \*.tsv).

## Verbinding maken en de databron instellen

1. Nadat u Tableau hebt geopend, klikt u onder Verbinding maken op Tekstbestand.
2. Selecteer het bestand waarmee u verbinding wilt maken en klik vervolgens op Openen.
    
    **OPMERKING:** vanaf Tableau 2020.2 worden oudere Excel- en tekstverbindingen niet meer ondersteund. Zie het document [Alternatieven voor verouderde verbinding](https://community.tableau.com/s/question/0D54T00000CWdGaSAL/legacy-connection-alternatives) in Tableau Community voor alternatieven voor het gebruik van de oude verbinding.
3. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken. De standaardnaam wordt automatisch gegenereerd op basis van de bestandsnaam.
    2. Klik op het tabblad in het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.
        
        Opmerking: voor tekstbestanden is aangepaste SQL alleen beschikbaar bij gebruik van de oude verbinding of in werkmappen die zijn gemaakt vóór Tableau Desktop 8.2.

### Voorbeeld van een databron voor tekstbestand

Hier is een voorbeeld van een databron voor tekstbestand:

![Een teksttabel met Blad 1 geselecteerd en de optie Ga naar werkblad weergegeven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/example_text1.png)

## Optionele instellingen

U kunt de volgende opties instellen voordat u de weergave bouwt.

### Meer data verkrijgen

U kunt meer data in uw databron opnemen door meer tabellen toe te voegen of verbinding te maken met data in een andere database.

- **Meer data toevoegen vanuit het huidige bestand:** sleep vanuit het linkerdeelvenster extra tabellen naar het canvas om data te combineren met behulp van een join of vereniging. Zie [Joins maken van uw data](https://help.tableau.com/current/pro/desktop/nl-nl/joining_tables.htm) of [Uw data verenigen](https://help.tableau.com/current/pro/desktop/nl-nl/union.htm) voor meer informatie.
- **Meer data toevoegen vanuit verschillende databases:** klik in het linkerdeelvenster op Toevoegen naast Verbindingen. Zie [Joins maken van uw data](https://help.tableau.com/current/pro/desktop/nl-nl/joining_tables.htm) voor meer informatie.
    
    Als de gewenste connector niet in het linkerdeelvenster staat, selecteert u Data \> Nieuwe databron om een nieuwe databron toe te voegen. Zie [Uw data combineren](https://help.tableau.com/current/pro/desktop/nl-nl/multiple_connections.htm) voor meer informatie.

### Uw data opschonen met Data-interpreter

Als Tableau detecteert dat uw databron kan worden geoptimaliseerd voor analyse, wordt u gevraagd Data-interpreter te gebruiken. Data-interpreter kan subtabellen detecteren die u kunt gebruiken en unieke opmaak verwijderen die later in uw analyse problemen kan veroorzaken. Zie [Data uit Excel, CSV, PDF en Google Spreadsheets opschonen met Data-interpreter](https://help.tableau.com/current/pro/desktop/nl-nl/data_interpreter.htm) voor meer informatie.

### Opties voor tekstbestand instellen

Klik op het canvas op de vervolgkeuzepijl van de tabel en selecteer vervolgens of de eerste rij kolomnamen bevat. Deze optie is standaard geselecteerd. U kunt er ook voor kiezen om Tableau namen te laten genereren wanneer u verbinding maakt. Deze namen kunnen later gewijzigd worden. U kunt ook Eigenschappen tekstbestand selecteren om het volgende op te geven:

- Selecteer het teken dat wordt gebruikt om de kolommen te scheiden. Selecteer uit de lijst met tekens of selecteer Overige om een aangepast teken te typen.
- Selecteer de tekstkwalificatie die de waarden in het tekstbestand omsluit.
- Selecteer een tekenset die de codering van het tekstbestand beschrijft. De beschikbare coderingen zijn gebaseerd op het besturingssysteem dat u gebruikt. In Windows wordt ANSI bijvoorbeeld weergegeven als windows-1252 en OEM als 437.
    
    **Opmerking:** in werkmappen die zijn gemaakt vóór Tableau Desktop 8.2 of die gebruikmaken van de oude verbinding, kunt u ANSI, OEM, UTF-8, UTF-16 of Overige selecteren. Wanneer u Overige selecteert, moet u de tekenset opgeven in het daarvoor bestemde tekstveld. Deze waarde wordt geverifieerd wanneer er verbinding wordt gemaakt.
- Selecteer de landinstellingen waarmee het bestand moet worden geparseerd. Met deze optie weet Tableau welk decimaal- en duizendtalscheidingsteken moet worden gebruikt.

### De data controleren, draaien, splitsen en berekeningen maken

De eerste 1000 rijen met data in de databron worden automatisch onder het canvas in het dataraster weergegeven. Als u tabellen toevoegt, verwijdert of wijzigingen aanbrengt in de joinvoorwaarden, wordt het dataraster bijgewerkt met uw wijzigingen. U kunt ook het volgende doen in het dataraster:

- U kunt het datatype of de geografische rol van een kolom wijzigen door op het datatypepictogram te klikken.
- U kunt een veld verbergen door op de vervolgkeuzepijl van de kolom te klikken en Verbergen te selecteren.
- U kunt een veld een andere naam geven door erop te dubbelklikken.
- U kunt een veldnaam opnieuw instellen door op de vervolgkeuzepijl van de kolom te klikken en Naam opnieuw instellen te selecteren.
- U kunt velden sorteren in zowel het dataraster als het metadataraster door een sorteeroptie te selecteren in de vervolgkeuzelijst Sorteervelden.
- U kunt de rijen sorteren in het dataraster door op de sorteerknop naast de kolomnaam te klikken.
- U kunt draaivelden gebruiken om data in een kruistabelindeling om te zetten in een kolomindeling. Dit is alleen beschikbaar voor niet-verouderde verbindingstypen. Zie [Data draaien van kolommen naar rijen](https://help.tableau.com/current/pro/desktop/nl-nl/pivot.htm) voor meer informatie.
- U kunt een tekenreeksveld opsplitsen in meerdere velden. Dit is alleen beschikbaar voor niet-verouderde verbindingstypen. Zie [Een veld opsplitsen in meerdere velden](https://help.tableau.com/current/pro/desktop/nl-nl/split.htm) voor meer informatie.
- U kunt nieuwe berekeningen maken op basis van een bestaand veld in de Tableau-databron. Klik op de vervolgkeuzepijl van de kolom en selecteer Berekend veld maken.
- U kunt waarden in het raster kopiëren door de waarden te selecteren en vervolgens op Ctrl-C (Command-C op een Mac) te drukken. Als alternatief kunt u waarden in het metadataraster kopiëren door de waarden te selecteren, met de rechtermuisknop te klikken (Control-klik op een Mac) en vervolgens Kopiëren te selecteren.

### De databronstructuur onderzoeken en beheertaken uitvoeren

Gebruik het metadatagebied om snel de algemene structuur van de Tableau-databron en de bijbehorende velden te onderzoeken. Als u met een bijzonder grote databron werkt, kunt u het metadatagebied gebruiken om routinematige taken voor databeheer uit te voeren, zoals het verbergen van meerdere velden tegelijk of het snel hernoemen of opnieuw instellen van velden.

### Live verbinding maken of een extract gebruiken

Selecteer bovenaan de pagina Databron de modus Live of Extract. Als u ervoor kiest om een extract te maken, wordt de koppeling Bewerken weergegeven. Klik op Bewerken om filters in te stellen die een subset van de data definiëren die u in het extract wilt opnemen. Zie [Uw data extraheren](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_data.htm) voor meer informatie.

### Databronfilters toevoegen

Klik bovenaan de databronpagina op Toevoegen om databronfilters toe te voegen om te bepalen welke data in de databron worden opgenomen en zo de zichtbaarheid en het gebruik van de velden in de databron te beperken.

## Best practices

### Bestanden in één directory verzamelen

Verzamel alle relevante tekstbestanden voor een verbinding met meerdere tabellen in één directory. Plaats niets anders in die directory. Zo kunnen gebruikers niet per ongeluk een bestand selecteren dat niet geschikt is voor de verbinding.

### Overwegingen met betrekking tot de breedte en grootte van tekstbestandkolommen

Als het tekstbestand kolommen bevat die breder zijn dan 254 tekens, kan Tableau deze velden niet gebruiken voor werkmappen die zijn gemaakt vóór Tableau Desktop 8.2 of die gebruikmaken van de oude verbinding. Verwijder de kolommen, pas ze aan zodat ze binnen 254 tekens passen voordat u verbinding maakt in Tableau, of werk de databron voor het tekstbestand bij.

Grote tekstbestanden zijn vaak niet geschikt als databron, omdat de query's veel tijd in beslag kunnen nemen.

## Over .ttde- en .hhyper-bestanden

Mogelijk ziet u .ttde- of .hhyper-bestanden wanneer u door de directory van uw computer navigeert. Wanneer u een Tableau-databron maakt die verbinding maakt met uw data, maakt Tableau een .ttde- of .hhyper-bestand. Dit bestand, ook wel een schaduwextract genoemd, wordt gebruikt om de snelheid waarmee uw databron in Tableau Desktop wordt geladen, te verbeteren. Hoewel een schaduwextract onderliggende data en andere informatie bevat die vergelijkbaar is met het standaard Tableau-extract, wordt een schaduwextract in een ander formaat opgeslagen en kan het niet worden gebruikt om uw data te herstellen.

**Opmerking**: .tde-bestanden worden niet langer ondersteund voor Tableau-versies na 2024.2. Alle extracten zijn nu in .hyper-indeling.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.