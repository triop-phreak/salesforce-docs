---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71ed8ba9523be5359bfec21579062bee9a2f5c0cf0612d4797d6221aa3d1d0d9
title: Getallen en null-waarden opmaken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/formatting_specific_numbers.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/formatting_specific_numbers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0d7906a6a8f55e1122d1bcd017836b2e969d4144e7657dab415f964ea730f38
description: Format numbers and null values, including custom number formats and currency.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Getallen en null-waarden opmaken

U kunt de opmaak opgeven voor numerieke waarden die in uw visualisatie worden weergegeven, inclusief meetwaarden, dimensies, parameters, berekende velden en aslabels.Bij het opgeven van een getalopmaak kunt u kiezen uit een reeks standaardopmaak, zoals getal, valuta, wetenschappelijk en percentage.U kunt ook een aangepaste getalopmaak definiëren, waarbij u de optie hebt om speciale tekens toe te voegen.

Wanneer een meetwaarde null-waarden bevat, kunt u opmaak gebruiken om de null-waarden op een andere manier te verwerken. U kunt bijvoorbeeld null-waarden vervangen door nullen of ze verbergen.

## Voor Tableau Desktop

### Een getalopmaak opgeven

1. Klik met de rechtermuisknop (control+klik op Mac) op een getal in de weergave en selecteer Opmaak.
2. Klik in het deelvenster Opmaak op het vervolgkeuzemenu Getallen.
3. Selecteer een getalopmaak.
    
    Voor sommige opmaken zijn aanvullende instellingen nodig.Als u bijvoorbeeld Wetenschappelijk selecteert, moet u ook het aantal decimalen opgeven.
    
    ![Het deelvenster Opmaak met opties om het aantal decimalen voor wetenschappelijke getallen te selecteren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/numbers1.png)

Hier vindt u de getalopmaken en bijbehorende opties die beschikbaar zijn in Tableau.

<table class="table--plain"><tbody><tr><td style="text-align: center;">GETALOPMAAK</td><td style="text-align: center;">OPMAAKOPTIES</td></tr><tr><td><b>Automatisch</b>: de opmaak wordt automatisch geselecteerd op basis van de opmaak die is opgegeven door de databron of op basis van de data in het veld.</td><td>Geen.</td></tr><tr><td><b>Getal (standaard)</b>: de opmaak is gebaseerd op de geselecteerde landinstelling.</td><td><b>Landinstelling</b>: de getalopmaak verandert op basis van de geselecteerde geografische locatie.</td></tr><tr><td><b>Getal (aangepast)</b>: de opmaak wordt aangepast aan uw keuze.</td><td><p><b>Decimalen</b>: het aantal decimalen dat moet worden weergegeven.</p><p><b>Negatieve waarden</b>: hoe negatieve waarden worden weergegeven.</p><p><b>Eenheden</b>: het getal wordt weergegeven in de opgegeven eenheden.Als het getal bijvoorbeeld 20.000 is en de eenheden duizendtallen, wordt het getal weergegeven als 20K.</p><p><b>Voorvoegsel/achtervoegsel</b>: tekens die voorafgaan aan en volgen na elk weergegeven nummer.</p><p><b>Scheidingstekens voor duizendtallen opnemen</b>: geeft aan of het getal scheidingstekens per duizendtal bevat (bijvoorbeeld: 100.000 versus 100000).</p></td></tr><tr><td><b>Valuta (standaard)</b>: de opmaak en het valutasymbool zijn gebaseerd op de geselecteerde landinstellingen.</td><td><b>Landinstelling</b>: valuta-opmaak op basis van de geselecteerde geografische locatie.</td></tr><tr><td><b>Valuta (aangepast)</b>: de opmaak en het valutasymbool worden naar uw keuze aangepast.</td><td><p><b>Decimalen</b>: het aantal decimalen dat moet worden weergegeven.</p><p><b>Negatieve waarden</b>: hoe negatieve waarden worden weergegeven.</p><p><b>Eenheden</b>: het getal wordt weergegeven in de opgegeven eenheden.Als het getal bijvoorbeeld 20.000 is en de eenheden duizendtallen, wordt het getal weergegeven als 20K.</p><p><b>Voorvoegsel/achtervoegsel</b>: tekens die voorafgaan aan en volgen na elk weergegeven nummer.</p><p><b>Scheidingstekens voor duizendtallen opnemen</b>: geeft aan of het getal scheidingstekens per duizendtal bevat (bijvoorbeeld: 100.000 versus 100000).</p></td></tr><tr><td><b>Wetenschappelijk</b>: getallen worden weergegeven in wetenschappelijke opmaak.</td><td><b>Decimaal</b>: het aantal decimalen dat moet worden weergegeven.</td></tr><tr><td><b>Percentage</b>: getallen worden weergegeven als percentage met het procentsymbool.De waarde van 1 wordt geïnterpreteerd als 100% en 0 als 0%</td><td><b>Decimaal</b>: het aantal decimalen dat moet worden weergegeven.</td></tr><tr><td><b>Aangepast</b>: de opmaak is geheel gebaseerd op wat is opgegeven in de opties voor opmaak.</td><td><b>Aangepast</b>: typ de opmaak die u wilt gebruiken, inclusief speciale tekens (optioneel).Zie 'Een aangepaste getalopmaak definiëren' in dit onderwerp voor meer informatie.</td></tr></tbody></table>

### Waarden automatisch schalen

Met het token `[scale]` kunt u aangepaste getaltekenreeksen opmaken om waarden dynamisch te schalen en de juiste SI-achtervoegsels (International System of Units) toevoegen op basis van hun grootte.

Dit token is ideaal wanneer een enkel veld meerdere grote getallen omvat (zoals duizenden en miljoenen), waardoor elke waarde duidelijk leesbaar wordt weergegeven, waardoor er geen uniforme eenheid in de kolom nodig is.

Terwijl weergave-eenheden (zoals voor duizenden, miljoenen of miljarden) één vaste eenheid afdwingen voor alle waarden in een veld, past het token `[scale]` dynamische schaling toe per individuele waarde.

- **Eenheden weergeven**: de beste optie voor het afdwingen van uniforme eenheden voor alle getallen.
- **`[scale]`\-token**: de beste optie voor adaptieve opmaak op waardeniveau binnen één veld.

#### Hoe het token `[scale]` werkt

Als u `[scale]` toepast op een aangepaste opmaak, wordt het volgende proces geactiveerd:

- Tableau evalueert elk datapunt afzonderlijk.
- Waarden worden, indien van toepassing, gedeeld door machten van 1000, afhankelijk van de grootte, dus door 1000, 1.000.000, 1.000.000.000, enz.
- Aan de uitvoer wordt een bijpassend SI-achtervoegsel toegevoegd.

#### Voorbeelden van opmaak met geschaalde waarden

Bij gebruik van 0.0`[scale]`:

- 12 wordt weergegeven als 12,0
- 1.000 wordt weergegeven als 1,0 k
- 1.500.000 wordt weergegeven als 1,5 miljoen
- 2.300.000.000 wordt weergegeven als 2,3 G
- 0,004 wordt weergegeven als 4,0 m

#### `[scale]` gebruiken in een aangepaste waardetekenreeks

1. Klik met de rechtermuisknop (of Control-klik op macOS) op het doelgetal in uw weergave en selecteer Opmaken.
2. Klik in het deelvenster Opmaak op het vervolgkeuzemenu Getallen en selecteer Aangepast.
3. Plaats het token `[scale]` in het invoervak Opmaken (bijvoorbeeld `0.0[scale]`).

#### Belangrijke opmerkingen over achtervoegsels en eenheden

- `[scale]` maakt gebruik van standaard SI-voorvoegsels, waaronder: `k`, `M`, `G`, en `T` voor grotere getallen, en `m`, `µ`, en `n` voor kleinere getallen.
- Voorvoegsels voor SI-eenheden verschillen van de standaardlabels voor weergave-eenheden.Bijvoorbeeld, 1.000.000.000 weergaven met `G` (giga) in plaats van `B` (miljard).
- Het token `[scale]` wordt rechtstreeks in de aangepaste teksttekenreeks voor getalopmaak getypt.

### Een aangepaste getalopmaak definiëren

Een aangepaste getalopmaak in uw visualisatie toepassen:

1. Klik met de rechtermuisknop (control+klik op Mac) op een getal in de weergave en selecteer Opmaak.
2. Klik in het deelvenster Opmaak op het vervolgkeuzemenu Getallen en selecteer Aangepast.
3. Definieer uw opmaakvoorkeuren in het veld Opmaak met gebruik van de volgende syntaxis: `Positive number format;Negative number format;Zero values`.

Houd bij het definiëren van uw code voor getalopmaak rekening met het volgende:

- U kunt de opmaak voor maximaal drie typen getallen opgeven in de volgende volgorde: positieve getallen, negatieve getallen en nullen.
- Elk type getal moet worden gescheiden door een puntkomma (;).
- Als u slechts één getaltype opgeeft, wordt de opmaak van dat type voor alle getallen gebruikt.
- Als u twee getaltypen opgeeft, wordt de opmaak voor het eerste type toegepast op positieve getallen en nullen, terwijl de opmaak voor het tweede type wordt toegepast op negatieve getallen.
- Als u typen overslaat in uw code voor getalopmaak, moet u voor elk ontbrekend type een puntkomma (;) toevoegen.

#### Voorbeelden van aangepaste getalopmaken

Raadpleeg de volgende tabel voor voorbeelden van veelgebruikte aangepaste codes voor getalopmaak die u in uw visualisatie kunt gebruiken.

De syntaxis bestaat uit drie delen: `<positive number format>;<negative number format>;<zero format>` gescheiden door puntkomma's.

<table class="table--plain"><tbody><tr><td style="text-align: center;">GEBRUIKSCASE</td><td><p style="text-align: center;">NUMMERCODE SYNTAXIS</p></td><td style="text-align: center;">VOORBEELD VAN UITVOER</td></tr></tbody><tbody><tr><td>Alleen positieve waarden weergeven</td><td><p>#,##; ;</p><p>(let op de spatie na de 2e en 3e puntkomma)</p></td><td>Positieve waarden: 1.234<br>Negatieve waarden: (alleen de lege ruimte wordt weergegeven)<br>Nulwaarden: (alleen de lege ruimte wordt weergegeven)</td></tr><tr><td>Alleen negatieve waarden weergeven</td><td>;-#,##;</td><td>Positieve waarden: (er wordt niets weergegeven)<br>Negatieve waarden: -1.234<br>Nulwaarden: (er wordt niets weergegeven)</td></tr><tr><td>Alleen nulwaarden weergeven</td><td>;;0;</td><td>Positieve waarden: (er wordt niets weergegeven)<br>Negatieve waarden: (er wordt niets weergegeven)<br>Nulwaarden: 0</td></tr><tr><td>Nulwaarden verbergen</td><td>#,###;-#,###;;</td><td>Positieve waarden: 1.234<br>Negatieve waarden: -1.234<br>Nulwaarden: (er wordt niets weergegeven)</td></tr><tr><td>Negatieve waarden tussen haakjes weergeven</td><td>#,###;(#,###);;</td><td>Positieve waarden: 1.234<br>Negatieve waarden: (1.234)<br>Nulwaarden: (er wordt niets weergegeven)</td></tr><tr><td>Een tekenvoorvoegsel aan een waarde toevoegen</td><td>$#,###.##;-$#,###.##;$0;</td><td>Positieve waarden: DOCSPORTALPRESERVEDHTML1TOKENnbsp;1.234,56<br>Negatieve waarden: -DOCSPORTALPRESERVEDHTML1TOKENnbsp;1.234,56<br>Nulwaarden: DOCSPORTALPRESERVEDHTML1TOKENnbsp;0</td></tr><tr><td>Een tekenachtervoegsel aan een waarde toevoegen</td><td>#%;-#%;0%;</td><td>Positieve waarden: 12%<br>Negatieve waarden: -34%<br>Nulwaarden: 0%</td></tr><tr><td>Tekstbeschrijvingen toevoegen</td><td>"$"#,#" Overschot";"$"-##" Tekort"; "$"0;</td><td>Positieve waarden: DOCSPORTALPRESERVEDHTML1TOKENnbsp;1.234 overschot<br>Negatieve waarden: DOCSPORTALPRESERVEDHTML1TOKENnbsp;-1.234 tekort<br>Nulwaarden: DOCSPORTALPRESERVEDHTML1TOKENnbsp;0</td></tr></tbody></table>

Er zijn verschillende manieren om de getalopmaak aan te passen aan uw wensen.Zie [De richtlijnen voor het aanpassen van getalopmaak bekijken](https://support.microsoft.com/nl-nl/office/review-guidelines-for-customizing-a-number-format-c0a1d1fa-d3f4-4018-96b7-9c9354dd99f5) in de Microsoft-knowledgebase voor meer codebegeleiding en -voorbeelden.

**Opmerking:** er zijn kleine verschillen tussen de opties die Microsoft beschrijft en de opties die beschikbaar zijn in Tableau.Aangepaste getalopmaken die tekst binnen kolommen uitlijnen, zijn bijvoorbeeld niet relevant in Tableau.Bovendien zijn aangepaste getalopmaken voor het kleuren van tekst niet van toepassing, omdat u kleur op tekst kunt toepassen met gebruik van de kaart Markeringen.(Zie [Het uiterlijk van markeringen in de weergave bepalen](https://help.tableau.com/current/pro/desktop/nl-nl/viewparts_marks_markproperties.htm) voor meer informatie over het toepassen van kleuren.)Zorg dat u alleen aangepaste getalopmaken gebruikt die van toepassing zijn in Tableau.

#### Speciale tekens opnemen in een aangepaste getalopmaak

Een van de voordelen van aangepaste getalopmaak is de mogelijkheid om speciale tekens of symbolen toe te voegen.Met symbolen kunt u sneller vergelijkingen maken tussen meetwaarden en berekeningen in uw visualisatie.

Stel dat u bijvoorbeeld een maand-op-maandvergelijking wilt maken van de winst van drie van de best verkochte producten van uw bedrijf.In plaats van het standaardlabel te gebruiken om aan te geven dat de winst voor deze producten met 5%, -2% en 0% is gewijzigd ten opzichte van de vorige maand, kunt u de aangepaste getalopmaak als volgt instellen om deze wijzigingen weer te geven als ▲5%, ▼2% en ►0.

![Aangepaste getalopmaak gedefinieerd met gebruik van speciale tekens](/tableau/current/nl-nl/public/desktop/nl-nl/Img/CustomNumberFormatCode.png)

### De standaardgetalopmaak voor een veld instellen

Klik met de rechtermuisknop (control-klik op Mac) op het veld in het deelvenster Data en selecteer Standaardeigenschappen > Getalopmaak.

Geef in het volgende dialoogvenster een getalopmaak op die moet worden gebruikt wanneer het veld aan de weergave wordt toegevoegd.De standaardgetalopmaak wordt samen met de werkmap opgeslagen.Deze opmaak wordt ook geëxporteerd wanneer u de verbindingsgegevens exporteert.

**Opmerking:** getallen opmaken met gebruik van het deelvenster Opmaak overschrijft alle elders toegepaste getalopmaken.

### Een meetwaarde opmaken als valuta

De onderstaande afbeelding toont de winst in de loop van de tijd.De winstcijfers op de verticale as zijn niet als valuta opgemaakt.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/FormattingNumbersDates_InitialView.png)

**De getallen als valuta opmaken:**

1. Klik met de rechtermuisknop op de as Winst en kies **Opmaak**.
    
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/FormattingNumbersDates_FormatAxis.png)
2. Selecteer op het tabblad As in het deelvenster Opmaak onder Schalen de vervolgkeuzelijst **Getallen**. Selecteer vervolgens een van de volgende opties:
    
    **Valuta (standaard)** om een dollarteken en twee decimalen aan de cijfers toe te voegen.
    
    ![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/FormattingNumbersDates_FormatCurrency.png)
    
    **Valuta (aangepast)** om op te geven wat het aantal decimalen is, hoe negatieve waarden worden weergegeven, wat de eenheden zijn, of er een voor- of achtervoegsel moet worden gebruikt en of er een scheidingsteken moet worden gebruikt.

### De landinstelling gebruiken om getalopmaken op te geven

Tableau gebruikt standaard de land- en taalinstellingen van uw computer om getallen op te maken.Maar u kunt expliciet een andere landinstelling instellen in het deelvenster **Opmaak**.

De volgende stappen laten zien hoe u de Zwitsers-Duitse valuta instelt, waarbij u dezelfde weergave gebruikt als in de vorige sectie.

1. Klik met de rechtermuisknop op de as Winst en selecteer **Opmaak**.
2. Selecteer op het tabblad As onder Schalen de vervolgkeuzelijst **Getallen** en vervolgens **Valuta (standaard)**.
3. In de vervolgkeuzelijst **Landinstelling** worden items getoond in de opmaak **Taal (Land)**.Selecteer voor dit voorbeeld **Duits (Zwitserland)**.Het overzicht wordt bijgewerkt en toont de verkoopcijfers als Zwitserse franken, opgemaakt voor de Duitse taal.

**Tip:** u kunt de instelling voor standaardvaluta wijzigen, zodat elke keer dat u de meetwaarde Winst naar een weergave sleept, uw gewenste instellingen worden gebruikt.Klik in het deelvenster Data met de rechtermuisknop op **Winst** (of een andere monetaire meetwaarde) en selecteer **Standaardeigenschappen** > **Getalopmaak**.Maak het veld vervolgens op zoals hierboven weergegeven.

### Null-waarden opmaken

Wanneer een meetwaarde null-waarden bevat, worden deze in een weergave doorgaans als nul weergegeven.Soms verandert dat de weergave echter en wilt u liever alle null-waarden onderdrukken.U kunt elke meetwaarde opmaken, zodat null-waarden op een unieke manier worden verwerkt.

**Null-waarden voor een bepaald veld opmaken:**

1. Klik met de rechtermuisknop (control-klik op Mac) op het veld in de weergave met de null-waarde en kies Opmaak.
2. Ga naar het tabblad **Deelvenster**.
3. Geef in het gebied Speciale waarden aan of u de null-waarde wilt weergeven met een indicator in de rechterbenedenhoek van de weergave, de waarde wilt weergeven op een standaardwaarde (zoals nul voor numerieke velden), de waarde wilt verbergen maar de lijn wilt verbinden of de lijn wilt verbergen en verbreken om aan te geven dat er een null-waarde bestaat.
    
    ![Het deelvenster Opmaak met opties voor het weergeven van null-waarden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/nullvalues3.png)
4. Als u tekst opgeeft in het veld **Tekst**, wordt deze in de weergave getoond voor een null-waarde wanneer markeringslabels zijn ingeschakeld.Zie [Markeringslabels tonen en verbergen](https://help.tableau.com/current/pro/desktop/nl-nl/annotations_marklabels_showhideworksheet.htm#show-and-hide-individual-mark-labels).

**Opmerking**: het gebied Speciale waarden is niet beschikbaar voor dimensies of discrete meetwaarden.

## Voor Tableau Server of Tableau Cloud

### Een getalopmaak opgeven

Wanneer u een weergave op internet maakt, kunt u de getalopmaak voor een veld opgeven die in de weergave wordt gebruikt.

1. Klik in de modus Webbewerking met de rechtermuisknop op een meetwaarde in de weergave en selecteer **Nummer opmaken**.
    
    ![Contextmenu voor meetwaarden met optie om getallen op te maken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_numbers_web1.png)
2. Selecteer een getalopmaak in het dialoogvenster dat wordt getoond.
    
    Sommige opmaken bieden aanvullende instellingen.Als u bijvoorbeeld Valuta selecteert, kunt u ook het aantal decimalen en de eenheden opgeven en of u scheidingstekens, zoals komma's, wilt opnemen.
    
    In dit voorbeeld wordt Verkoop weergegeven als valuta met nul decimalen en eenheden in duizendtallen (k).De verkoopcijfers in de weergave worden met deze instellingen bijgewerkt.Labels en knopinfo worden ook bijgewerkt.
    
    ![Een vervolgkeuzemenu met opties voor het opmaken van getallen als automatisch, standaardgetal, aangepast getal, standaardvaluta, aangepaste valuta, percentage, wetenschappelijk of aangepast.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_numbers_web2.png)
    
    Hier vindt u de getalopmaken en bijbehorende opties die beschikbaar zijn in Tableau.
    
    <table class="table--plain"><tbody><tr><td style="text-align: center;">GETALOPMAAK</td><td style="text-align: center;">OPMAAKOPTIES</td></tr></tbody><tbody><tr><td><b>Automatisch</b>: de opmaak wordt automatisch geselecteerd op basis van de opmaak die is opgegeven door de databron of op basis van de data in het veld.</td><td>Geen.</td></tr><tr><td><b>Getal (aangepast)</b>: de opmaak wordt aangepast aan uw keuze.</td><td><p><b>Decimalen</b>: het aantal decimalen dat moet worden weergegeven.</p><p><b>Eenheden</b>: het getal wordt weergegeven in de opgegeven eenheden.Als het getal bijvoorbeeld 20.000 is en de eenheden duizendtallen, wordt het getal weergegeven als 20K.</p><p><b>Scheidingstekens opnemen</b>: of het getal scheidingstekens om de duizend bevat (bijvoorbeeld: 100.000 versus 100000).</p></td></tr><tr><td><b>Valuta (aangepast)</b>: de opmaak en het valutasymbool worden naar uw keuze aangepast.</td><td><p><b>Decimalen</b>: het aantal decimalen dat moet worden weergegeven.</p><p><b>Eenheden</b>: het getal wordt weergegeven in de opgegeven eenheden.Als het getal bijvoorbeeld 20.000 is en de eenheden duizendtallen, wordt het getal weergegeven als 20K.</p><p><b>Scheidingstekens opnemen</b>: of het getal scheidingstekens om de duizend bevat (bijvoorbeeld: 100.000 versus 100000).</p></td></tr><tr><td><b>Percentage (aangepast)</b>: getallen worden weergegeven als percentage met het procentsymbool.De waarde van 1 wordt geïnterpreteerd als 100% en 0 als 0%</td><td><b>Decimalen</b>: het aantal decimalen dat moet worden weergegeven.</td></tr><tr><td><b>Wetenschappelijk (aangepast)</b>: getallen worden weergegeven in wetenschappelijke opmaak.</td><td><b>Decimalen</b>: het aantal decimalen dat moet worden weergegeven.</td></tr></tbody></table>