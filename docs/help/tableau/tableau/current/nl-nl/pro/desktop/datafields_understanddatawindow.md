---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72b955b6af849405bcf22fa9614f2753a2a7e400ce232fa51c5966bf2271e6b2
title: Werken met databronnen in het deelvenster Data
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/datafields_understanddatawindow.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/datafields_understanddatawindow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16b7ee1ce17d50a57be5233d53f0d424806a396e7004435024a27548dafa86ce
description: Work with the Data pane, including auto-created fields like Measure Names and generated Latitude.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Werken met databronnen in het deelvenster Data

Tableau toont databronverbindingen en datavelden voor de werkmap in het deelvenster Data aan de linkerkant van de werkruimte.

**Opmerking**: zie [Aan de slag](https://help.tableau.com/current/pro/desktop/nl-nl/gettingstarted_overview.htm) voor meer informatie over hoe u begint met het maken van visualisaties. Zie [Velden in het deelvenster Data ordenen en aanpassen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_dwfeatures.htm) en [Standaardinstellingen van velden bewerken](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_fieldproperties.htm) voor meer informatie over de vele manieren waarop u de velden in het deelvenster Data kunt aanpassen.

## Gebieden van het deelvenster Data

Nadat u verbinding hebt gemaakt met uw data en de databron hebt gebouwd, worden de databronverbindingen en -velden aan de linkerkant van de werkmap in het deelvenster Data weergegeven. Zie [Verbinding maken met data en data voorbereiden](https://help.tableau.com/current/pro/desktop/nl-nl/data.htm) voor meer informatie over het verbinden van data.

Huidige databronverbindingen worden weergegeven bovenin het deelvenster Data. Als u meer dan één verbinding beschikbaar hebt, klikt u op een verbinding om deze te selecteren en met die data te gaan werken.

U maakt visualisaties door velden uit het deelvenster Data aan de weergave toe te voegen. Zie [Een visualisatie maken door velden naar de weergave te slepen](https://help.tableau.com/current/pro/desktop/nl-nl/buildmanual_dragging.htm) voor details.

Velden kunnen worden georganiseerd per tabel (Groeperen op databrontabel) of map (Groeperen op map). Voor elke tabel of map worden de dimensies boven de grijze lijn weergegeven en de meetwaarden onder de grijze lijn. In sommige gevallen kan een tabel of map alleen dimensies bevatten, of om te beginnen alleen meetwaarden.

- Berekende velden worden samen met hun oorspronkelijke veld vermeld als al hun invoervelden uit dezelfde tabel komen.
- Sets worden vermeld bij de tabel met hun oorspronkelijke veld.
- Parameters zijn globaal voor de werkmap en worden weergegeven in het gebied Parameters.
- Velden die niet bij een specifieke tabel horen, worden weergegeven in het algemene gebied onder de tabellen. Het gaat dan om de volgende velden: geaggregeerde berekeningen, berekeningen waarbij velden uit meerdere tabellen worden gebruikt, namen van meetwaarden en waarden van meetwaarden.
- In versie 2024.2 en hoger worden veldnamen weergegeven in lichtgrijze tekst in het deelvenster Data als ze niet gerelateerd zijn aan velden die in de weergave worden gebruikt. U kunt deze velden nog steeds gebruiken voor visuele analyse, maar niet-gerelateerde velden worden in de analyse anders geëvalueerd dan velden die wel gerelateerd zijn. Dit gedrag wordt mogelijk vertoond als u [een databron gebruikt met relaties op basis van meerdere feitentabellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_mfr_multiple_base_tables.htm "Link naar het Help-onderwerp Over datamodellen op basis van meerdere feitentabellen").

Hieronder zijn de databronverbindingen in het deelvenster Data de velden die beschikbaar zijn in de momenteel geselecteerde databron. U kunt schakelen tussen de vensters Data en Analyse in een werkblad. Zie [Geavanceerde analyse toepassen op een weergave (deelvenster Analyse)](https://help.tableau.com/current/pro/desktop/nl-nl/environ_workspace_analytics_pane.htm) voor meer informatie over het deelvenster Analyse.

![Het deelvenster Data met databronverbindingen en datavelden voor de werkmap.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/environ_data_pane_allfields.png)

Velden uit een databron met één tabel in het deelvenster Data

Het deelvenster Data bevat:

- **Dimensievelden**: velden die kwalitatieve waarden bevatten (zoals namen, datums of geografische data). U kunt dimensies gebruiken om de details van uw data te categoriseren, segmenteren en zichtbaar te maken. Dimensies verlagen het detailniveau in de weergave. Voorbeelden van dimensies zijn datums, klantnamen en klantsegmenten.
- **Meetwaardevelden**: velden die numerieke, kwantitatieve waarden bevatten, kunnen worden gemeten. U kunt hier berekeningen op toepassen en ze aggregeren. Wanneer u een meetwaarde naar de weergave sleept, past Tableau (standaard) een aggregatie toe op die meetwaarde. Voorbeelden van meetwaarden: omzet, winst, aantal medewerkers, temperatuur, frequentie.
    
    Zie [Dimensies en meetwaarden, blauw en groen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles.htm) voor meer informatie over wat dimensies en meetwaarden zijn.
- **Berekende velden:** als uw onderliggende data niet alle velden bevatten die u nodig hebt om uw vragen te beantwoorden, kunt u in Tableau met behulp van berekeningen nieuwe velden maken. Deze velden worden berekende velden genoemd en worden opgeslagen als onderdeel van uw databron.
    
    Zie [Aangepaste velden maken met berekeningen](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields.htm) voor meer informatie over berekende velden.
- **Sets**: subsets van data die u definieert. Sets zijn aangepaste velden die zijn gebaseerd op bestaande dimensies en criteria die u opgeeft. Zie [Sets maken](https://help.tableau.com/current/pro/desktop/nl-nl/sortgroup_sets_create.htm) voor meer informatie.
    
    Benoemde sets van een MS Analysis Services-server of van een Teradata OLAP-connector worden ook in Tableau weergegeven in dit gebied van het deelvenster Data. U kunt met deze benoemde sets op dezelfde manier communiceren als met andere aangepaste sets in Tableau.
- **Parameters**: waarden die kunnen worden gebruikt als tijdelijke aanduidingen in formules, of die constante waarden in berekende velden en filters kunnen vervangen. Zie [Parameters maken](https://help.tableau.com/current/pro/desktop/nl-nl/parameters_create.htm) voor meer informatie.

**Opmerking:** voor kubusdatabronnen worden velden expliciet gedefinieerd als dimensies of meetwaarden wanneer de database wordt gemaakt. Voor relationele databronnen organiseert Tableau de velden automatisch. Standaard zijn velden met tekst-, datum- of Booleaanse waarden dimensies, terwijl velden met numerieke waarden meetwaarden zijn.

Standaard worden de veldnamen weergegeven in het deelvenster Data die in de databron zijn gedefinieerd. U kunt de namen van velden en leden wijzigen, hiërarchieën maken en de velden indelen in groepen en mappen. Zie [Standaardinstellingen van velden bewerken](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_fieldproperties.htm), [Velden in het deelvenster Data ordenen en aanpassen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_dwfeatures.htm) en [Hiërarchieën maken](https://help.tableau.com/current/pro/desktop/nl-nl/qs_hierarchies.htm)

## Kolommen worden meetwaarde- en dimensievelden in de weergave

Databronnen bevatten velden. Voor relationele databronnen waarmee u verbinding maakt, worden de velden bepaald door de kolommen van een tabel of weergave. Elk veld bevat een uniek kenmerk van de data, zoals klantnaam, verkooptotaal, producttype, enzovoort.

Voor kubusdatabronnen (multidimensionaal) worden de velden bepaald door de afmetingen en afmetingen van een kubus. In Tableau worden kubusdatabronnen alleen ondersteund in Windows.

Hier ziet u een voorbeeld van velden uit een Excel-werkblad.

![Voorbeelddata.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/sample_data1.png)

Wanneer u begint met het bouwen van een visualisatie in een werkblad, zijn deze kolommen beschikbaar als velden in het deelvenster Data. Zie [Gebieden van het deelvenster Data](#Areas) voor details.

Elk veld heeft een datatype (dat u indien nodig kunt wijzigen) en een rol: discrete dimensie, continue dimensie, discrete meting of continue meting. Zie [Datatypen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles_datatypes.htm) en [Dimensies en meetwaarden, blauw en groen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles.htm) voor details.

Elk veld bevat ook enkele standaardinstellingen, zoals een standaardaggregatie. Zie [Standaardinstellingen van velden bewerken](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_fieldproperties.htm) en [Data-aggregatie in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_aggregation.htm) voor details.

## Velden die Tableau automatisch aanmaakt

Het deelvenster Data kan ook een aantal velden bevatten die niet afkomstig zijn uit uw oorspronkelijke data: namen van meetwaarden en waarden van meetwaarden, aantal records, breedtegraad en lengtegraad.

### Namen en waarden van meetwaarden

- Het veld Meetwaarden bevat alle meetwaarden in uw data, verzameld in één veld met continue waarden. Sleep individuele meetwaardevelden uit de kaart Meetwaarden om ze uit de weergave te verwijderen.
- Het veld Namen van meetwaarden: bevat de namen van alle meetwaarden in uw data, verzameld in één veld met discrete waarden.

Zie [Meetwaarden en namen van meetwaarden](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_understanddatawindow_meavalues.htm) voor meer informatie over het gebruik van waarden en namen van meetwaarden in visualisaties.

### Telling van tabel

Vanaf Tableau 2020.2 heeft elke tabel in een databron een veld Aantal in de vorm van _NaamvanTabel_(Aantal). Het veld Aantal tabellen is een automatisch gegenereerd, berekend veld.

COUNT (AANTAL )van tabel = SOM van het aantal records per tabel

Sleep het veld Aantal naar de weergave om het aantal voor een tabel te zien. Als u het aantal voor alle tabellen wilt zien, selecteert u het veld Aantal voor elke tabel en klikt u op Teksttabel in Laten zien.  

U kunt geen berekeningen maken bovenop het veld Aantal van een tabel, en het veld kan alleen worden geaggregeerd.

### Aantal records (vóór versie 2020.2)

Mogelijk ziet u een veld Aantal records als dit wordt gebruikt in een visualisatie uit een eerdere versie van Tableau.

In versies van Tableau vóór 2020.2 werd het veld Aantal records een automatisch gegenereerd, berekend veld dat was ingesteld op nummer 1. Dat nummer wordt aan elke rij in de databron gekoppeld. Als u het veld Aantal records aan de weergave toevoegt, ziet u het opgetelde aantal van alle rijen in een databron (het aantal records). U kunt het veld Aantal records gebruiken om de waarden van verschillende dimensies snel op te tellen. Door het aantal records te bekijken, kunt u zien of uw datajoins werken zoals u verwacht.

### Breedte- en lengtegraad (gegenereerd)

Wanneer Tableau velden interpreteert als geografische data, worden de data automatisch gegeocodeerd en worden de velden Breedtegraad (gegenereerd) en Lengtegraad (gegenereerd) opgenomen. U kunt deze velden gebruiken om uw data op live kaarten te plaatsen. Zie [Kaarten en geografische data-analyse in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/maps.htm), [Geografische rollen toewijzen](https://help.tableau.com/current/pro/desktop/nl-nl/maps_geographicroles.htm), [Door Tableau ondersteunde locatiedata voor het maken van kaartweergaven](https://help.tableau.com/current/pro/desktop/nl-nl/maps_data.htm) voor meer informatie over het gebruik van deze velden en beste werkwijzen voor het maken van kaarten in Tableau.

## Algemene taken uitvoeren in het deelvenster Data

**Om een databronverbinding voor analyse te selecteren**, klikt u op de naam van de databronverbinding in het deelvenster Data. Zie [Navigeren door databronnen in het deelvenster Data](https://help.tableau.com/current/pro/desktop/nl-nl/multipleconnections_navigateconnections.htm) voor meer details.

![Het deelvenster Data waarin de verbonden databron wordt weergegeven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/environment_datapane_selectds.png)

Om een contextmenu voor de databron weer te geven, klikt u op Data in het bovenste menu en selecteert u vervolgens de databron in de lijst. Zie [Databronnen bewerken](https://help.tableau.com/current/pro/desktop/nl-nl/howto_connect.htm) meer informatie.

Om te zoeken naar velden in het deelvenster Data klikt u op het pictogram met de loep en typt u vervolgens in het tekstvak. Zie [Velden zoeken](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_dwfeatures.htm#Find) voor meer details.

Om de onderliggende data te zien, klikt u op het pictogram Data weergeven bovenin het deelvenster Data.

![Het pictogram Data weergeven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/View_Data_Icon.png)

Zie [Onderliggende data weergeven](https://help.tableau.com/current/pro/desktop/nl-nl/inspectdata_viewdata.htm) voor meer informatie.

![Het venster Data weergeven waarin de onderliggende data in de weergave worden getoond.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/environ_workspace_datawindow2.png)

In gevallen waarin Tableau een veld onjuist heeft ingedeeld als dimensie of meetwaarde, kunt u dit converteren en de rol ervan wijzigen.

**Als u een meetwaarde wilt omzetten naar een dimensie,** sleept u de meetwaarde boven de grijze lijn naar de plek waar zich andere dimensies bevinden in het deelvenster **Data**. Zie [Een meetwaarde omzetten in een dimensie](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles_convertdimtomeas.htm) voor meer details.

## Datavelden wijzigen om aan uw behoeften te voldoen

Wanneer u een veld in de weergave sleept, heeft het bepaalde standaardinstellingen en kenmerken. U kunt een veld dat zich al in de weergave bevindt, alleen voor dat exemplaar van het veld aanpassen. Of u kunt de instellingen ervan in het deelvenster Data wijzigen, zodat het veld deze instellingen gaat gebruiken.

U kunt de definitie van een veld in de weergave bepalen, afhankelijk van hoe u met die velddata wilt werken.

Opmerking: als u de standaardinstellingen voor een veld wilt wijzigen vóórdat u het naar de weergave sleept, klikt u er met de rechtermuisknop op (Control en klik op een Mac). U kunt de instellingen en standaardeigenschappen vervolgens bewerken vanuit het contextmenu.

Zie [Velden in het deelvenster Data ordenen en aanpassen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_dwfeatures.htm) en [Standaardinstellingen van velden bewerken](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_fieldproperties.htm) voor meer informatie over de vele manieren waarop u de velden in het deelvenster Data kunt aanpassen.

## Relationele versus kubusdata

Het deelvenster Data voor een relationele en kubusdatabron wordt hierna weergegeven. De deelvensters zien er in wezen hetzelfde uit voor beide databronnen, in die zin dat de velden zijn ingedeeld in dimensies en meetwaarden. De kubusdatabron bevat echter hiërarchieën voor dimensies. De dimensie Werknemer in het deelvenster Data van de kubus bevat bijvoorbeeld hiërarchische leden, zoals Managernaam en Afdeling van werknemer.

Relationele databronnen hebben geen ingebouwde hiërarchieën. Relationele databronnen hebben echter wel vaak gerelateerde dimensies die een inherente hiërarchie hebben. Een databron kan bijvoorbeeld velden bevatten voor Land, Provincie en Stad. Deze velden kunnen worden gegroepeerd in een hiërarchie genaamd Locatie. U kunt relationele hiërarchieën samenstellen door deze in het deelvenster Data te slepen en neer te zetten. Zie [Hiërarchieën maken](https://help.tableau.com/current/pro/desktop/nl-nl/qs_hierarchies.htm) voor meer informatie.

**N.B.:** In Tableau worden kubusdatabronnen (multidimensioneel) alleen ondersteund in Windows.

![Twee Data-deelvensters naast elkaar. In het ene venster worden alle dimensies weergegeven en in het andere venster zijn de dimensies gegroepeerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/schema4.png)

Deelvenster Data met relationele data (afbeelding links) versus kubusdata (afbeelding rechts)

U kunt hiërarchieën in zowel het deelvenster Data voor relationele data als in het deelvenster Data voor kubussen uit- of samenvouwen door op de pijl te klikken. U kunt het deelvenster Data geheel verbergen door op de knop Minimaliseren te klikken ![Het pictogram van het venster Data begrijpen, weergegeven door twee pijlpunten, waarvan er één omhoog wijst en de andere omlaag.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/datafields_understanddatawindow_relational1.png) in de rechterbovenhoek van het deelvenster Data.

Zie [Kubusdatabronnen](https://help.tableau.com/current/pro/desktop/nl-nl/cubes.htm) voor informatie over kubusdatabronnen.