---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 911b039a88165e13aeea15dcc268179fe507d339ee330ae8aae061fad36848db
title: Excel
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/examples_excel.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/examples_excel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7955f8194ceca4a64035917549d43f55fc899b796a20c8b54e8e167fa544b6e
description: Connect Tableau to Microsoft Excel file data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Excel

In dit artikel wordt beschreven hoe u Tableau verbindt met Microsoft Excel-bestandsdata en de databron instelt. De Excel-connector is voor .xls- en .xlsx-bestanden.

Gebruik de connector voor tekstbestanden om verbinding te maken met een CSV-bestand.

## Verbinding maken en de databron instellen

1. Nadat u Tableau hebt geopend, klikt u onder Verbinding maken op Microsoft Excel.
2. Selecteer de Excel-werkmap waarmee u verbinding wilt maken en klik vervolgens op Openen.
3. Doe het volgende op de databronpagina:
    
    1. (Optioneel) Selecteer de standaard databronnaam boven aan de pagina en voer vervolgens een unieke databronnaam in voor gebruik in Tableau. Gebruik bijvoorbeeld een naamgevingsconventie voor databronnen waarmee andere gebruikers van de databron kunnen bepalen met welke databron ze verbinding moeten maken.
    2. Als uw Excel-bestand één tabel bevat, klikt u op het tabblad van het werkblad om uw analyse te starten.
        
        Gebruik aangepaste SQL om verbinding te maken met een specifieke query in plaats van met de hele databron. Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/public/desktop/nl-nl/customsql.htm) voor meer informatie.
        
        U kunt ook verbinding maken met een benoemd bereik of een Excel-tabel (ook wel een Excel-lijst genoemd), op dezelfde manier als u verbinding maakt met een werkblad. Zowel het benoemde bereik als de Excel-tabel functioneren als een tabel in Tableau. Wanneer u verbinding maakt met een benoemd bereik of een Excel-tabel in Tableau, wordt er naast het werkblad op de pagina Databron een pictogram weergegeven.
        
        ![Een lijst met spreadsheets: Bestellingen, Retourzendingen, Gebruikers en Hoogtepunten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/named_range.png)
    
    U kunt met meerdere Excel-werkmappen tegelijk verbinding maken, zolang elke verbinding in de databron een unieke naam heeft.
    
    **Opmerking:** Tableau ondersteunt geen draaitabellen in Excel.

### Voorbeeld van een Microsoft Excel-databron

Hieronder ziet u een voorbeeld van een Microsoft Excel-databron.

![Hieronder ziet u een voorbeeld van een Microsoft Excel-databron.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/example_excel1_public.png)

## Meer data verkrijgen

U kunt meer data in uw databron opnemen door meer tabellen toe te voegen of verbinding te maken met data in een andere database.

- **Meer data toevoegen vanuit het huidige bestand:** sleep vanuit het linkerdeelvenster extra tabellen naar het canvas.
- **Meer data toevoegen vanuit verschillende databases:** klik in het linkerdeelvenster op Toevoegen naast Verbindingen. Hiermee kunt u een verbinding met een andere database of ander bestand tot stand brengen.

De standaardmethode voor het combineren van meerdere tabellen in Tableau is het gebruik van relaties. Zie [Relaties gebruiken voor data-analyse met meerdere tabellen](https://help.tableau.com/current/public/desktop/nl-nl/datasource_multitable_normalized.htm) voor meer informatie. U kunt ook een join maken voor tabellen of tabellen verenigen. Zie [De databron plannen](https://help.tableau.com/current/public/desktop/nl-nl/datasource_plan.htm#Methods) voor meer informatie.

## Excel-tabelopties instellen

Excel-tabelopties zijn afgestemd op de verbinding. Als u de tabelopties wilt wijzigen, klikt u op het canvas op de vervolgkeuzepijl van de tabel en geeft u op of de data veldnamen in de eerste rij bevatten. Als dat zo is, worden deze namen de veldnamen in Tableau. Als er geen veldnamen zijn opgenomen, genereert Tableau deze automatisch. U kunt de velden later een andere naam geven.

## Data-interpreter gebruiken om uw data op te schonen

Als Tableau detecteert dat uw databron kan worden geoptimaliseerd voor analyse, wordt u gevraagd Data-interpreter te gebruiken. Data-interpreter kan subtabellen detecteren die u kunt gebruiken en unieke opmaak verwijderen die later in uw analyse problemen kan veroorzaken. Zie [Data uit Excel, CSV, PDF en Google Spreadsheets opschonen met Data-interpreter](https://help.tableau.com/current/public/desktop/nl-nl/data_interpreter.htm) voor meer informatie.

## Over .ttde- en .hhyper-bestanden

Mogelijk ziet u .ttde- of .hhyper-bestanden wanneer u door de directory van uw computer navigeert. Wanneer u een Tableau-databron maakt die verbinding maakt met uw data, maakt Tableau een .ttde- of .hhyper-bestand. Dit bestand, ook wel een schaduwextract genoemd, wordt gebruikt om de snelheid waarmee uw databron in Tableau Desktop wordt geladen, te verbeteren. Hoewel een schaduwextract onderliggende data en andere informatie bevat die vergelijkbaar is met het standaard Tableau-extract, wordt een schaduwextract in een ander formaat opgeslagen en kan het niet worden gebruikt om uw data te herstellen.

**Opmerking**: .tde-bestanden worden niet langer ondersteund voor Tableau-versies na 2024.2. Alle extracten zijn nu in .hyper-indeling.

## Wijzigingen in de manier waarop waarden worden berekend

Mogelijk ziet u verschillen tussen de data en de markeringen in uw weergave, bijvoorbeeld met betrekking tot hoofdlettergevoeligheid. Voor sorteer- en vergelijkingsdoeleinden zijn de waarden niet hoofdlettergevoelig. Voor opslagdoeleinden zijn waarden echter wel hoofdlettergevoelig. Dit wordt duidelijk wanneer de waarden op de pagina Databron worden weergegeven.

Stel bijvoorbeeld dat u een kolom in uw data hebt die de waarden 'Huis', 'HUIS' en 'huiS' bevat.

Als u hoofdlettergevoeligheid voor uw data wilt behouden bij het uitvoeren van een JOIN-instructie, kunt u de optie Tekengrootte behouden (Excel) op het tabblad Databron van het menu Data inschakelen.

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/public/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/public/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.

## Andere artikelen in deze sectie