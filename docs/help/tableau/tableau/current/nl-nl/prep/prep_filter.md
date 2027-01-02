---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2eac197569b01a4071029d9f510f3d1abb948516e2ddaebc1c139b4415329d59
title: Uw data filteren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_filter.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7bf1bad5a14c7a26b608cf459f9b6417738d8c6a780b9e5526247a02996f2d57
description: Filter and hide fields and values in a Tableau Prep flow.
products:
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uw data filteren

**Opmerking**: vanaf versie 2020.4.1 kunt u flows maken en bewerken in Tableau Server en Tableau Cloud. De inhoud van dit onderwerp is van toepassing op alle platforms, tenzij specifiek anders vermeld. Zie **Tableau Prep op het web** in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm) en [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_web_auth.htm) voor meer informatie over het maken van flows op het web.

Tableau Prep biedt verschillende opties waarmee u uw data kunt filteren. Gebruik bijvoorbeeld Alleen deze behouden of Uitsluiten om met één klik te filteren op een specifieke waarde voor een veld in een profielkaart, dataraster of resultatenkaart, of om te kiezen uit een verscheidenheid aan filteropties voor complexere behoeften qua filteren. U kunt ook hele velden behouden of verwijderen.

Filter data op elke stap in de flow. Als u slechts een specifieke waarde wilt wijzigen, kunt u Waarde bewerken selecteren om de waarde in-line te bewerken of om de waarde te vervangen door Null. Zie [Veldwaarden bewerken](https://help.tableau.com/current/prep/nl-nl/prep_clean.htm#editvalues) voor meer informatie over het bewerken van veldwaarden.

![Het menu dat u ziet als u met de rechtermuisknop op een veldwaarde klikt, met de menuoptie Uitsluiten.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_filter_values.png)

## Velden behouden of verwijderen

Als u met de data in uw flow werkt, wilt u mogelijk ongewenste velden verwijderen. Selecteer in het deelvenster Profiel of dataraster in een willekeurige opschonings- of actiestap een of meer velden. Klik dan met de rechtermuisknop of Ctrl-klik (MacOS) en selecteer Verwijderen om de geselecteerde velden te verwijderen. Of selecteer Alleen deze behouden (Tableau Prep Builder versie 2019.2.2 en later en op het web) om alleen de geselecteerde velden te behouden en alle niet-geselecteerde velden te verwijderen.

![Een datatabel met opties om te sorteren op besteldatum, regio en verzenddatum.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_keep_only_fields.png)

## Velden verbergen

_Ondersteund in Tableau Prep Builder versie 2021.1.4 en later en Tableau Server of Tableau Cloud vanaf versie 2021.1._

Als uw flow velden bevatten die niet opgeschoond hoeven te worden, maar u wilt ze toch in uw flow opnemen, dan kunt u de velden verbergen in plaats van ze te verwijderen. Data voor deze velden worden pas geladen als u de velden zichtbaar maakt of uw flow uitvoert om uw uitvoer te genereren.

Wanneer u velden verbergt, wordt er een nieuwe profielkaart met de naam Verborgen velden automatisch toegevoegd aan het deelvenster Profiel. Zo kunt u eenvoudig velden uit de lijst weergeven wanneer u ze nodig hebt.

U kunt verborgen velden in de meeste bewerkingen opnemen, maar voor joins, aggregaties en draaitabellen moet het veld zichtbaar zijn om het in een van deze staptypen te kunnen gebruiken. Als u het veld verbergt nadat het in een van deze bewerkingen is gebruikt, wordt het veld als verborgen weergegeven. Dit heeft geen invloed op de bewerking.

Alle verborgen velden zijn gemarkeerd met een pictogram met een oogje: ![Pictogram van een oog met een diagonale lijn erdoorheen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_hide_fields_icon.png).

![Een datatabel met een cursor boven een verborgen veld.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_hide_fields_output.png)

### Velden verbergen of weergeven

Om velden te verbergen of weer te geven, moet u zich in een invoer- of een opschoningsstap bevinden. In de stap Opschonen kunt u velden verbergen of zichtbaar maken in het deelvenster Profiel, het datumraster en de lijstweergave.

**Vanuit de invoerstap**

1. Maak verbinding met uw data.
2. Selecteer in de stap Invoer het veld dat u wilt verbergen of zichtbaar wilt maken.
3. Klik op het pictogram met het oogje ![Pictogram van een oog met een diagonale lijn erdoorheen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_hide_fields_icon.png) om het veld te verbergen of weer te geven.
    
    Vanaf versie 2023.1 wordt in de invoerstap het selecteren van meerdere velden ondersteund.
    
    ![Een datatabel en een cursor boven een pictogram Veld verbergen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_hide_fields_input.png)

**Vanuit het deelvenster Profiel**

1. Selecteer de velden die u wilt verbergen.
2. Klik met de rechtermuisknop of houd Ctrl ingedrukt en klik (MacOS) en selecteer vanuit het menu Meer opties ![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) of in het werkbalkmenu Veld verbergen of Velden verbergen.
    
    ![Een geselecteerde datatabelkolom en 'Velden verbergen' geselecteerd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_hide_fields.png)
3. Er wordt een nieuwe profielkaart gegenereerd waarin uw verborgen velden worden weergegeven.
    
    ![Een profielkaart in een Tableau Prep-flow met verborgen velden, aangegeven door een pictogram van een oog met een streep erdoorheen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_hide_fields_card.png)
4. Als u velden zichtbaar wilt maken, selecteert u in de profielkaart Verborgen velden een of meer velden en klikt u op het pictogram met het oog ![Pictogram van een oog met een diagonale lijn erdoorheen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_hide_fields_icon.png), klikt u met de rechtermuisknop of houdt u Ctrl ingedrukt en klikt u (MacOS) en selecteert u vervolgens Velden weergeven in het menu.

**Vanuit de lijstweergave**

1. Klik in een opschoningsstap op de werkbalk op het pictogram Lijstweergave ![Met het pictogram Lijstweergave kunt u de weergave in het deelvenster Profiel wijzigen van kaarten in een lijst met velden.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_list_view_icon.png) om naar de lijstweergave te gaan.
2. Selecteer een of meer velden die u wilt verbergen of weergeven.
3. Klik op het pictogram met het oogje ![Pictogram van een oog met een diagonale lijn erdoorheen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_hide_fields_icon.png) om de velden te verbergen of weer te geven.
    
    ![Een datatabel met een cursor boven het pictogram Velden weergeven.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_hide_fields_list.png)

## Filters beschikbaar voor elk datatype

<table class="simple-table"><tbody><tr><td><span class="uicontrol">Datatype</span></td><td><span class="uicontrol">Beschikbare filters</span></td></tr><tr><td>Tekenreeks</td><td>Berekening, Jokertekenovereenkomst, Null-waarden, Geselecteerde waarden</td></tr><tr><td>Getal</td><td>Berekening, Waardenbereik, Null-waarden, Geselecteerde Waarden</td></tr><tr><td>Datum en datum en tijd</td><td>Berekening, Datumbereik, Relatieve datum, Null-waarden, Geselecteerde waarden</td></tr></tbody></table>

## Waar zijn mijn filteropties?

Klik op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) in de profielkaart, in het dataraster of in het deelvenster Resultaten om de verschillende filteropties te zien die beschikbaar zijn voor uw velden. Als u het menu in het dataraster wilt zien, moet u eerst op de knop Profielvenster verbergen![Een pictogram van een rechthoek met daarboven twee kleinere rechthoeken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_hide_show_profileicon.png) klikken en daarna op Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png).

<table><tbody><tr><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_filter_context2.png" alt="Het menu Filter met meer opties voor een datumveld."></td><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_filterdatagrid2.png" alt="Het menu Filter met meer opties voor een tekstveld."></td></tr></tbody></table>

## Berekeningsfilter

Wanneer u Berekening selecteert, wordt het dialoogvenster Filter toevoegen geopend. Voer de berekening in, controleer of deze geldig is en klik dan op Opslaan. Vanaf versie 2021.4.1 kunt u ook parameters opnemen in berekeningsfilters. Zie [Gebruikersparameters toepassen op berekeningen met filters](https://help.tableau.com/current/prep/nl-nl/prep_parameters.htm#filter_parameters) voor meer informatie.

**Opmerking:** in de invoerstap is dit het enige type filter dat beschikbaar is. Alle andere filtertypen zijn beschikbaar in de profielkaarten, het dataraster of het deelvenster Resultaten.

![De editor berekeningen illustreert hoe u een filter aan een berekend veld toevoegt.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_filter_calc.png)

## Filter voor geselecteerde waarden

In Tableau Prep Builder versie 2019.2.3 en later en op het web kunt u het filter Geselecteerde waarden gebruiken om de waarden te selecteren die u voor een veld wilt behouden of uitsluiten. Zelfs waarden die niet in uw steekproef voorkomen. Klik in het rechterdeelvenster op het tabblad Alleen deze behouden of Uitsluiten om uw actie te selecteren. Voer vervolgens zoektermen in om naar waarden te zoeken of klik op Een waarde toevoegen ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) om waarden toe te voegen die wel in uw dataset voorkomen, maar niet in uw steekproef. Klik op Gereed om uw filter toe te passen.

**Opmerking:** deze filteroptie is niet beschikbaar voor de stappentypen Aggregatie of Draaien.

![Geselecteerde waarden voor een filter.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_select_filter2.png)

## Bereik van waardenfilter

Filter waarden die binnen een specifiek bereik vallen. Wanneer u Waardenbereik selecteert, kunt u een bereik opgeven of minimum- of maximumwaarden instellen.

![Het dialoogvenster Filter voor Datumbereik, met het tabblad Bereik.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_filter_range.png)

## Bereik van datumfilter

Filter waarden die binnen een specifiek datumbereik vallen. Wanneer u Bereik van datums selecteert, kunt u een datumbereik opgeven of een minimum- of maximumdatum instellen.

![Het dialoogvenster Filter voor Datumbereik, met het tabblad Minimum.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_filter_date_range.png)

## Relatieve-datumfilter

Gebruik het filter Relatieve datums om het exacte bereik van jaren, kwartalen, maanden, weken of dagen op te geven dat u in uw data wilt zien. U kunt ook een anker configureren ten opzichte van een specifieke datum en zo null-waarden opnemen.

**Opmerking**: de 'laatste’ datumperioden omvatten de volledige huidige tijdseenheid, zelfs als sommige datums nog niet hebben plaatsgevonden. Als u bijvoorbeeld de laatste maand selecteert en de huidige datum 7 januari is, geeft Tableau datums van 1 tot en met 31 januari weer.

![Het dialoogvenster Filter voor relatieve datums.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_filter_date.png)

## Filter voor jokertekenovereenkomst

Wanneer u Jokertekenovereenkomst selecteert, kunt u de veldwaarden filteren om waarden die overeenkomen met een patroon te behouden of uit te sluiten. Selecteer in de filtereditor het tabblad Alleen deze behouden of Uitsluiten, voer een waarde in die overeenkomt en stel vervolgens de criteria voor Overeenkomstopties in om de waarden te retourneren waarnaar u op zoek bent.

De gefilterde resultaten worden weergegeven in het linkerdeelvenster van de filtereditor, zodat u de resultaten kunt bekijken en ermee kunt experimenteren. Zodra u de gewenste resultaten hebt, klikt u op Gereed om uw wijziging door te voeren.

![Een filter waarmee gebruikers producten kunnen opnemen of uitsluiten die overeenkomen met een tekenreeks met een jokerteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_filter_wcmatch.png)

## Filter voor Null-waarden

Wanneer u Null-waarden selecteert, kunt u de waarden in het geselecteerde veld filteren om alleen null-waarden weer te geven of alle null-waarden uit te sluiten.

![Het dialoogvenster Filter voor Null-waarden.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_filter_null.png)