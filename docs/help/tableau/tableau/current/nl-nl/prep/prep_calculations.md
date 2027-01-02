---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c072728a4e3e68de5c2cdc0c756c330ade724090e02a8b265d5440634033755c
title: Berekeningen voor detailniveau, rangschikking en tegels maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_calculations.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_calculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6620e7fb8ecb95d3834096996863b2ce9c1914be02a53188557176dfff0ec04e
description: Create level of detail, rank, and tile calculations in Tableau Prep.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Berekeningen voor detailniveau, rangschikking en tegels maken

**Opmerking**: vanaf versie 2020.4.1 kunt u flows maken en bewerken in Tableau Server en Tableau Cloud. De inhoud van dit onderwerp is van toepassing op alle platforms, tenzij specifiek anders vermeld. Zie **Tableau Prep op het web** in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm) en [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_web_auth.htm) voor meer informatie over het maken van flows op het web.

U kunt berekende velden gebruiken om nieuwe data maken op basis van data die al in uw databron aanwezig zijn. Tableau Prep ondersteunt veel van dezelfde berekeningstypen als Tableau Desktop. Zie [Aan de slag met berekeningen in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields_create.htm) voor algemene informatie over het maken van berekeningen.

**Opmerking**: wanneer u een berekend veld maakt, mag u niet de gereserveerde naam 'Aantal records' gebruiken. Als u deze gereserveerde naam gebruikt, ontstaat er een machtigingsfout.

Vanaf versie 2020.1.3 van Tableau Prep Builder en op internet kunt u de analytische functies FIXED Level of Detail (LOD) en RANK en ROW\_NUMBER gebruiken om complexere berekeningen uit te voeren.

Voeg bijvoorbeeld een FIXED LOD-berekening toe om de granulariteit van velden in uw tabel te wijzigen, gebruik de analytische functie ROW\_NUMBER () om snel dubbele rijen te vinden of gebruik een van de RANK ()-functies om de bovenste N- of onderste N-waarden te vinden voor een selectie rijen met vergelijkbare data. Als u liever meer begeleid wordt bij het maken van dit soort expressies, kunt u de visuele berekeningseditor gebruiken.

Vanaf versie 2021.4.1 van Tableau Prep Builder en op internet kunt u de tegelfunctie gebruiken om rijen in een bepaald aantal buckets te verdelen.

**Opmerking**: Sommige functies die worden ondersteund in Tableau Desktop, worden mogelijk nog niet ondersteund in Tableau Prep. Bekijk de functielijst in de berekeningseditor om de beschikbare functies voor Tableau Prep te bekijken.

## Detailniveau berekenen

Wanneer u data op meerdere niveaus van granulariteit in dezelfde tabel moet berekenen, kunt u hiervoor een LOD-expressie (Level of Detail) schrijven. Als u bijvoorbeeld de totale verkoop voor elke regio wilt weten, kunt u een berekening schrijven zoals `{FIXED [Region] : SUM([Sales])}`.

Tableau Prep ondersteunt de FIXED-LOD-expressie en gebruikt de syntaxis `{FIXED [Field1],[Field2] : Aggregation([Field)}`.

LOD-expressies bestaan uit twee delen van de vergelijking die gescheiden worden door een dubbele punt.

- **VAST \[Veld\]** (verplicht): Dit is het veld of de velden waarvan u de waarden wilt berekenen. Als u bijvoorbeeld de totale verkoop per klant en regio wilt weten, voert u `FIXED [Customer ID], [Region]:` in. Als u geen velden selecteert, komt dit neer op het uitvoeren van de aggregatie die aan de rechterkant van de dubbele punt is gedefinieerd en het herhalen van die waarde voor elke rij.
- **Aggregatie (\[Veld\])** (verplicht): Selecteer wat u wilt berekenen en welk aggregatieniveau u wilt. Als u bijvoorbeeld de totale verkoop wilt weten, voert u `SUM([Sales]` in.

Wanneer u deze functie in Tableau Prep gebruikt, zijn de volgende vereisten van toepassing:

- `INCLUDE` en `EXCLUDE` LOD-expressies worden niet ondersteund.
- Aggregatieberekeningen worden alleen ondersteund binnen een LOD-expressie. Bijvoorbeeld `SUM([Sales])` zou niet geldig zijn, maar `{FIXED [Region] : SUM([Sales])}` is wel geldig.
- Het nesten van expressies binnen een LOD-expressie wordt niet ondersteund. Bijvoorbeeld `{ FIXED [Region] : AVG( [Sales] ) / SUM( [Profit] )}` wordt niet ondersteund.
- Het combineren van een LOD-expressie met een andere expressie wordt niet ondersteund. Bijvoorbeeld `[Sales]/{ FIXED [Country / Region]:SUM([Sales])}` wordt niet ondersteund.

### Detailniveau van berekeningen (LOD) maken

Om een detailniveau van berekeningen te maken, kunt u de berekeningseditor gebruiken om zelf een berekening te schrijven. Als u een meer begeleide ervaring wilt, kunt u de visuele berekeningseditor gebruiken, waarin u uw velden selecteert en Tableau Prep de berekening voor u schrijft.

#### Editor berekeningen

1. Klik in de werkbalk van het deelvenster Profiel op Berekend veld maken, of klik in een profielkaart of dataraster op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken > Aangepaste berekening.
    
    ![Het menu Meer opties met de optie om een aangepaste berekening te maken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_lod_rank_menu_tile.png)
2. Voer in de berekeningseditor een naam in voor uw berekening en voer de expressie in.
    
    Om bijvoorbeeld het gemiddelde aantal dagen te berekenen waarop producten per stad verzonden moeten worden, kunt u een berekening maken zoals hieronder getoond.
    
    ![Het dialoogvenster Editor berekeningen met de berekeningssyntaxis om het gemiddelde aantal dagen tot verzending per product te berekenen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_LOD_expression_example2.png)

#### Visuele berekeningseditor

Selecteer velden uit een lijst en Tableau Prep maakt de berekening voor u terwijl u uw selecties maakt. In het linkerdeelvenster wordt een voorbeeld van de resultaten getoond, zodat u de resultaten van uw selecties direct kunt bekijken.

1. Klik in een profielkaart of het deelvenster Resultaten op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken >Vast LOD.
    
    ![Een menu met keuzes voor een berekend veld.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_LOD_visual_menu_tile.png)
2. Doe het volgende in de visuele berekeningseditor:
    
    - Selecteer in de sectie Groeperen op de velden waarvoor u de waarden wilt berekenen. Het veld waar u de menuoptie Berekend veld maken >Vast LOD hebt geselecteerd, is standaard toegevoegd. Klik op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) om extra velden toe te voegen aan uw berekening. Dit vult de linkerkant van de vergelijking `{FIXED [Field1],[Field2] :`.
    - Selecteer in de sectie Berekenen met het veld dat u wilt gebruiken om uw nieuwe waarden te berekenen. Selecteer vervolgens uw aggregatie. Dit vult de rechterkant van de vergelijking `Aggregation([Field)}`.
        
        Een grafiek onder het veld toont de verdeling van de waarden en een totaaltelling voor elke waardecombinatie. Afhankelijk van het type data kan dit een boxplot, een waardenbereik of de werkelijke waarden zijn.
        
        ![Een vaste LOD-tabel met verkoopdata van klanten met een boxplotdiagram.](https://help.tableau.com/tableau/current/nl-nl/prep/nl-nl/Img/prep_LOD_visual.png)
        
        **Opmerking**: De beschikbare aggregatiewaarden variëren afhankelijk van het datatype dat aan het veld is toegewezen.
    - Om een veld te verwijderen, klikt u met de rechtermuisknop of met Ctrl+Klik (MacOS) in het vervolgkeuzevak voor de velden in de sectie Groeperen op en selecteert u Veld verwijderen.
    - Dubbelklik in het linkerdeelvenster op de veldkop en voer een naam in voor uw berekening.
3. Klik op Gereed om uw nieuwe berekende veld toe te voegen. In het deelvenster Wijzigingen ziet u de berekening die door Tableau Prep is gegenereerd. Klik op Bewerken om de visuele berekeningseditor te openen en wijzigingen aan te brengen.
    
    ![De syntaxis voor een FIXED Level of Detail (LOD)-expressie in het deelvenster Wijzigingen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_LOD_changes.png)

## Rangschikking of rijnummer berekenen

Met analytische functies, soms ook wel vensterberekeningen genoemd, kunt u berekeningen uitvoeren op de gehele tabel of op een selectie rijen (partitie) in uw dataset. Wanneer u bijvoorbeeld een rangschikking toepast op een selectie rijen, gebruikt u de volgende berekeningssyntaxis:

`{PARTITION [field]: {ORDERBY [field]: RANK() }}`

- **PARTITION** (optioneel): Geef aan op welke rijen u de berekening wilt uitvoeren. U kunt meer dan één veld opgeven, maar als u de volledige tabel wilt gebruiken, laat u dit onderdeel van de functie weg. Tableau Prep behandelt dan alle rijen als de partitie. Bijvoorbeeld `{ORDERBY [Sales] : RANK() }`.
- **ORDERBY** (verplicht): Geef een of meer velden op die u wilt gebruiken om de volgorde voor de rangschikking te genereren.
- **Rangschikking ()** (verplicht): Geef het type rangschikking of ROW\_NUMBER () op dat u wilt berekenen. Tableau Prep ondersteunt de functies RANK(), RANK\_DENSE(), RANK\_MODIFIED(), RANK\_PERCENTILE() en ROW\_NUMBER().
- **DESC** of **ASC** (optioneel): Geeft een aflopende (DESC) of oplopende (ASC) volgorde weer. Standaard wordt de rangschikking in aflopende volgorde gesorteerd. U hoeft dit dus niet in de expressie op te geven. Als u de sorteervolgorde wilt wijzigen, voegt u ASC toe aan de expressie.
    
    U kunt ook beide opties in de functie opnemen. Als u bijvoorbeeld een selectie rijen wilt rangschikken, maar de rijen in oplopende volgorde wilt sorteren en vervolgens de rangschikking in aflopende volgorde wilt toepassen, moet u deze twee opties in de expressie opnemen. Bijvoorbeeld: `{PARTITION [Country], [State]: {ORDERBY [Sales] ASC,[Customer Name] DESC: RANK() }}`

Bij gebruik van deze functie zijn de volgende vereisten van toepassing:

- Het nesten van expressies binnen een RANK ()-functie wordt niet ondersteund. Bijvoorbeeld `[Sales]/{PARTITION [Country]: {ORDERBY [Sales]: RANK() }} / SUM( [Profit] )}` wordt niet ondersteund.
- Het combineren van een RANK ()-functie met een andere expressie wordt niet ondersteund. Bijvoorbeeld `[Sales]/{PARTITION [Country]: {ORDERBY [Sales]: RANK() }}` wordt niet ondersteund.

### Ondersteunde analytische functies

<table style="width: 100%;" class="simple-table"><colgroup><col><col style="width: 390px;"><col></colgroup><tbody><tr><th><b>Functie</b></th><th><b>Beschrijving</b></th><th><b>Resultaat</b></th></tr><tr><td>RANK ()</td><td><p>Wijst aan elke rij een gehele nummerrangschikking toe, beginnend bij 1, in oplopende of aflopende volgorde. Als rijen dezelfde waarde hebben, delen ze de rangschikking die is toegewezen aan het eerste exemplaar van de waarde. Het aantal rijen met dezelfde rangschikking wordt toegevoegd bij het berekenen van de rangschikking voor de volgende rij. Het is dus mogelijk dat u geen opeenvolgende rangschikkingswaarden krijgt.</p><p><strong>Voorbeeldberekening</strong>:<code>{ORDERBY [Commission] DESC: RANK()}</code></p></td><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_rank_example_new.png" alt="Een tabel met de verkoopcommissies die vijf verkopers hebben verdiend en hun rangschikking."></td></tr><tr><td>RANK_DENSE()</td><td><p>Wijst aan elke rij een gehele nummerrangschikking toe, beginnend bij 1, in oplopende of aflopende volgorde. Als rijen dezelfde waarde hebben, delen ze de rangschikking die is toegewezen aan het eerste exemplaar van de waarde. Er worden echter geen rangschikkingswaarden overgeslagen, zodat u opeenvolgende rangschikkingswaarden ziet.</p><p><strong>Voorbeeldberekening</strong>:<code>{ORDERBY [Commission] DESC: RANK_DENSE()}</code></p></td><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_rank_dense_example_new.png" alt="Een tabel met verkopers, hun commissiebedragen, de regio's die zij bedienen en hun 'dense'-rangschikking."></td></tr><tr><td>RANK_MODIFIED()</td><td><p>Wijst aan elke rij een gehele nummerrangschikking toe, beginnend bij 1, in oplopende of aflopende volgorde. Als rijen dezelfde waarde hebben, delen ze de rangschikking die is toegewezen aan het laatste exemplaar van de waarde. Rank_Modified wordt berekend als <code>Rank  + (Rank + Number of duplicate rows - 1)</code>.</p><p><strong>Voorbeeldberekening</strong>:<code>{ORDERBY [Commission] DESC: RANK_MODIFIED()}</code></p></td><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_rank_modified_example_new.png" alt="Een tabel met de verkoopcommissies die vijf verkopers hebben verdiend en hun rangschikking met behulp van de RANK_MODIFIED-methode."></td></tr><tr><td>RANK_PERCENTILE()</td><td><p>Wijst aan elke rij een percentiele rangschikking toe van 0 tot 1 in oplopende of aflopende volgorde. RANK_PERCENTILE wordt berekend als <code>(Rank-1)/(Total  rows-1)</code>.</p><p><strong>Voorbeeldberekening</strong>:<code>{ORDERBY [Commission] DESC: RANK_PERCENTILE()}</code></p><p class="note"><b>Opmerking:</b> Bij een gelijke waarde rondt Tableau Prep de rangschikking naar beneden af, vergelijkbaar met PERCENT_RANK() in SQL.</p></td><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_rank_percentile_example_new.png" alt="Een tabel met rangpercentiel, verkoper, regio en commissie."></td></tr><tr><td>ROW_NUMBER()</td><td><p>Wijst een unieke sequentiële rij-ID toe aan elke unieke rij. Er worden geen rijnummerwaarden overgeslagen. Als u dubbele rijen hebt en deze berekening gebruikt, kunnen uw resultaten elke keer dat u de flow uitvoert, wijzigen als de volgorde van de rijen wijzigt.</p><p><strong>Voorbeeldberekening</strong>:<code>{ORDERBY [Commission] DESC: ROW_NUMBER()}</code></p></td><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_rank_row_number_example_new.png" alt="Een tabel met verkopers, hun regio, het commissiebedrag en het rijnummer."></td></tr></tbody></table>

Het volgende voorbeeld toont een vergelijking van elk van de bovenstaande functies toegepast op dezelfde dataset.

![Een tabel met rang, 'dense'-rangschikking, aangepaste rang en rangpercentiel.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_rank_example_all.png)

### Berekeningen voor rangschikking of rijnummers maken

Om berekeningen van een rangschikking of Row\_Number te maken, kunt u de berekeningseditor gebruiken om zelf een berekening te schrijven. Als u een meer begeleide ervaring wilt, kunt u de visuele berekeningseditor gebruiken, waarin u uw velden selecteert en Tableau Prep de berekening voor u schrijft.

**Opmerking**: ROW\_NUMBER () berekeningen zijn niet beschikbaar in de visuele berekeningseditor.

#### Editor berekeningen

Gebruik de berekeningseditor om een van de ondersteunde RANK ()- of ROW\_NUMBER()-berekeningen te maken. De lijst met ondersteunde analytische berekeningen wordt getoond in de berekeningseditor in de vervolgkeuzelijst Referentie onder Analytisch.

1. Klik in de werkbalk van het deelvenster Profiel op Berekend veld maken, of klik in een profielkaart of dataraster op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken > Aangepaste berekening.
    
    ![Het menu Meer opties met de optie om een aangepaste berekening te maken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_lod_rank_menu_tile.png)
2. Voer in de berekeningseditor een naam in voor uw berekening en voer de expressie in.
    
    Om bijvoorbeeld de laatste klantorder te vinden, maakt u een berekening zoals hieronder getoond en behoudt u alleen de rijen met klantorders die zijn gerangschikt met het nummer 1.
    
    ![De berekeningseditor voegt een berekend veld toe, 'Laatste klantorder', dat gebruikmaakt van de RANK-functie.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_rank_example2.png)

**Voorbeeld**: Gebruik ROW\_NUMBER om dubbele waarden te zoeken en te verwijderen.

In dit voorbeeld wordt de steekproefdataset Superstore in Tableau Prep Builder gebruikt om exacte dubbele waarden voor het veld Rij-ID te zoeken en te verwijderen met behulp van de functie ROW\_NUMBER.

1. Open de flow Voorbeeld Superstore.
2. In het deelvenster Flow klikt u voor de invoerstap Orders West op de opschoningsstap Naam staten wijzigen.
3. Klik in de werkbalk op Berekend veld maken.
4. Geef het nieuwe veld in de berekeningseditor de naam Duplicaten en gebruik de functie `ROW_NUMBER` om een rijnummer toe te voegen aan het veld Rij-ID met behulp van de expressie `{PARTITION [Row ID]: {ORDERBY[Row ID]:ROW_NUMBER()}}` en klik op Opslaan.
    
    ![De berekeningseditor toont de berekeningssyntaxis voor het verwijderen van dubbele waarden met behulp van de functie ROW\_NUMBER().](/tableau/current/nl-nl/prep/nl-nl/Img/prep_calc_row_number.png)
5. Klik in het nieuwe berekende veld met de rechtermuisknop of op Cmd+Klik (MacOS) op de veldwaarde 1 en selecteer Alleen deze behouden in het menu.
    
    ![De optie 'Alleen deze behouden' uit een lijst met duplicaten.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_ROW_NUM_Example.png)
    
    <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 253px;"><col></colgroup><tbody><tr><th>Voor</th><th>Na</th></tr><tr><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_ROW_NUM_example3.png" alt="De tabel met data voordat deze in een berekening worden gebruikt."></td><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_ROW_NUM_example2.png" alt="De tabel met data uit een berekening."></td></tr></tbody></table>

#### Visuele berekeningseditor

Net als bij het maken van een detailniveau van berekeningen, kunt u de visuele berekeningseditor gebruiken om een rangschikkingsberekening te maken. Selecteer de velden die u in de berekening wilt opnemen. Selecteer vervolgens de velden die u wilt gebruiken om de rijen te rangschikken en het type rangschikking dat u wilt berekenen. In het linkerdeelvenster wordt een voorbeeld van de resultaten getoond, zodat u de resultaten van uw selecties direct kunt bekijken.

1. Klik in een profielkaart of het deelvenster Resultaten op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken >Rangschikking.
    
    ![Het menu Meer opties toont het submenu Berekend veld maken voor Rang.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_rank_visual_nav_tile_r.png)
2. Doe het volgende in de visuele berekeningseditor:
    
    - Selecteer in de sectie Groeperen op de velden met rijen waarvoor u waarden wilt berekenen. Hiermee wordt het Partitie-deel van de berekening gemaakt.
        
        Nadat u uw eerste veld hebt geselecteerd, klikt u op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) om extra velden toe te voegen aan uw berekening. Als u alle rijen wilt opnemen of een geselecteerd veld wilt verwijderen, klikt u met de rechtermuisknop of op Cmd+Klik (MacOS) in het vervolgkeuzevak voor de velden in de sectie Groeperen op en selecteert u Veld verwijderen.
    - Selecteer in de sectie Ordenen op de velden die u wilt gebruiken om uw nieuwe waarden te rangschikken. Het veld waar u de menuoptie Berekend veld maken >Rangschikking hebt geselecteerd, is standaard toegevoegd.
        
        Klik op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) om extra velden toe te voegen aan uw berekening en selecteer vervolgens uw type Rangschikking. Klik op het sorteerpictogram ![Het pictogram Sorteren.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_rank_visual_order.png) om de rangschikking te wijzigen van aflopend (DESC) naar oplopend (ASC).
        
        **Opmerking**: Rangschikkingswaarden variëren afhankelijk van het datatype dat aan het veld is toegewezen.
    - Dubbelklik in het linkerdeelvenster op de veldkop en voer een naam in voor uw berekening.
        
        ![De Visual Calc-editor die wordt gebruikt om de rangschikking voor een reeks velden te berekenen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_rank_visual_calc_editor.png)
3. Klik op Gereed om uw nieuwe berekende veld toe te voegen. In het deelvenster Wijzigingen kunt u de berekening zien die Tableau Prep Builder heeft gegenereerd. Klik op Bewerken om de visuele berekeningseditor te openen en wijzigingen aan te brengen.
    
    ![Het deelvenster Wijzigingen in een flow met vijf berekende velden voor 'dense'-rang, rang, rangpercentiel, rang gewijzigd en rijnummer.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_rank_changes_pane.png)

## Tegels berekenen

Met de tegelfunctie kunt u rijen verdelen over een bepaald aantal buckets door een berekend veld te maken. U selecteert de velden waarover u wilt verdelen en het aantal groepen (tegels) dat u wilt gebruiken. U kunt ook extra velden selecteren voor het maken van partities waarbij de tegelrijen in groepen worden verdeeld. Gebruik de berekeningseditor om de syntaxis handmatig in te voeren of gebruik de visuele berekeningseditor om de velden te selecteren, waarna Tableau Prep de berekening voor u schrijft.

Als u bijvoorbeeld rijen met studentdata hebt en wilt zien welke studenten tot de bovenste 50% en onderste 50% behoren, kunt u de data in twee tegels groeperen.

![Een tabel met studenten, hun vakken en hun cijfers.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tiles_calc_excel.png)

Het volgende voorbeeld toont twee groepen voor de bovenste en onderste helft van de cijfers van studenten. De syntaxis voor deze methode is:

`{ORDERBY [Grade] DESC:NTILE(2)}`

![Een tabel met namen van studenten, vakken en cijfers.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tiles_calc_students.png)

U kunt ook een partitie maken, waarbij elke waarde van een veld een aparte partitie is, en de data voor elke partitie in groepen verdelen.

Het volgende voorbeeld laat zien hoe u partities maakt voor het veld Onderwerp. Voor elk onderwerp wordt een partitie gemaakt en voor het veld Cijfer worden twee groepen (tegels) gemaakt. De rijen worden vervolgens gelijkmatig verdeeld over de twee groepen voor de drie partities. De syntaxis voor deze methode is:

`{PARTITION [Subject]:{ORDERBY [Grade] DESC:NTILE(2)}}`

![Een tabel toont de berekening, de student, het vak en het cijfer. Onderwerp is gehighlight.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tiles_calc_partition.png)

### Tegelberekeningen maken

Om tegelberekeningen te maken, kunt u de berekeningseditor gebruiken om zelf een berekening te schrijven. Als u een meer begeleide ervaring wilt, kunt u de visuele berekeningseditor gebruiken, waarin u uw velden selecteert en Tableau Prep de berekening voor u schrijft.

#### Visuele berekeningseditor

Wanneer u de visuele berekeningseditor gebruikt om een tegelberekening te maken, wordt in het linkerdeelvenster een voorbeeld van de resultaten weergegeven.

1. Selecteer een profielkaart om een tegelberekening te maken.
2. Klik op het menu Meer opties en selecteer Berekend veld maken > Tegel.
    
    ![Maak een tegelberekening met de visuele berekeningseditor.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tiles_calc_visual_menu.png)
    
    De geselecteerde profielkaart wordt toegevoegd als een ORDERBY-veld.
3. Doe het volgende in de visuele berekeningseditor:
    
    - Selecteer het aantal tegelgroeperingen dat u wilt. De standaardwaarde voor Tegels is 1.
    - Selecteer in de sectie Groeperen op de velden voor de rijen waarvoor u waarden wilt berekenen. Hiermee wordt het onderdeel `PARTITION` van de berekening gemaakt. U kunt meerdere velden Groeperen op gebruiken voor één berekening.
        
        Klik op het pluspictogram ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) om extra velden toe te voegen aan uw berekening. Als u alle rijen wilt opnemen of een geselecteerd veld wilt verwijderen, klikt u met de rechtermuisknop of op Cmd+Klik (MacOS) in het vervolgkeuzevak voor de velden in de sectie Groeperen op en selecteert u Veld verwijderen.
    - Dubbelklik in het linkerdeelvenster op de veldkop en voer een naam in voor uw berekening.
    - Selecteer in de sectie Ordenen op een of meer velden die u wilt gebruiken om uw nieuwe waarden te groeperen en te distribueren. U moet minimaal één veld Ordenen op hebben. Het veld waar u de menuoptie Berekend veld maken >Tegel hebt geselecteerd, is standaard toegevoegd.
        
        ![Een tabel met verkoopcijfers, geordend per regio.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tiles_calc_visual_create.png)
4. Om de resultaten te sorteren, doet u het volgende:
    
    - Klik op een van de Berekeningsrijen om de resultaten voor de geselecteerde groepering te filteren
    - Wijzig de oplopende of aflopende volgorde van het veld Ordenen op.
5. Klik op Gereed om uw nieuwe berekende veld toe te voegen.
6. In het deelvenster Wijzigingen ziet u de berekening die Tableau Prep Builder heeft gegenereerd. Klik op Bewerken om de visuele berekeningseditor te openen en wijzigingen aan te brengen.
    
    Het volgende voorbeeld toont een kwartielverdeling van rijen. Er wordt een partitie gemaakt op basis van vier regio's in de VS en vervolgens worden de data uit het veld Verkoop gelijkmatig over de partities gegroepeerd.
    
    ![Houd het berekende veld als een tegel.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tile_calc.gif)

#### Editor berekeningen

1. Klik in de werkbalk van het deelvenster Profiel op Berekend veld maken of klik in een profielkaart of dataraster op het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) en selecteer Berekend veld maken > Aangepaste berekening.
    
    ![Het menu Meer opties met de optie om een aangepaste berekening te maken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_lod_rank_menu_tile.png)
2. Voer in de berekeningseditor een naam in voor uw berekening en voer de expressie in. Om bijvoorbeeld rijen studenten per cijfers in twee groepen te ordenen en ze vervolgens per onderwerp te groeperen, gebruikt u: `{PARTITION [Subject]:{ORDERBY [Grade] DESC:NTILE(2)}}`.
    
    ![Een formulier voor het toevoegen van een berekend veld, met een vervolgkeuzemenu met berekeningsopties.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_tiles_calc_menu.png)
    
    Tegelberekeningen bevatten de volgende elementen: 
    
    - **PARTITION** (optioneel): Een partitieclausule verdeelt de rijen van een set met resultaten in partities waarvoor de NTILE()-functie wordt gebruikt.
    - **ORDERBY** (verplicht) De ORDER BY-clausule definieert de distributie van rijen in elke partitie waarvoor NTILE() wordt gebruikt.
    - **NTILE** (verplicht): NTILE is het gehele getal waarin de rijen worden verdeeld.
        
        **Opmerking**: Wanneer alle rijen deelbaar zijn door de NTILE-clausule, verdeelt de functie de rijen gelijkmatig over het aantal tegels. Wanneer het aantal rijen niet deelbaar is door de NTILE-clausule, worden de resulterende groepen verdeeld in bins van verschillende grootte.
    - **DESC** of **ASC** (optioneel): Geeft een aflopende (DESC) of oplopende (ASC) volgorde weer. Standaard wordt de tegel in aflopende volgorde gesorteerd. U hoeft dit dus niet in de expressie op te geven. Als u de sorteervolgorde wilt wijzigen, voegt u ASC toe aan de expressie.
3. Klik op Opslaan.
    
    Het gegenereerde veld toont de toewijzingen van de tegelgroeperingen (bins) die aan elke rij in de tabel zijn gekoppeld.