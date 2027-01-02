---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99fffc9ef5cdabcf2292993cb649a5ecd2deb8ba354e7be3a300c2aa19d28c00
title: ISO-8601 kalender op weekbasis
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/dates_calendar.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/dates_calendar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63df5c8f4cc2aca7797df3f4ff67f5e96d3b143b8ef5084e7cd249915cdb23e7
description: Use the ISO-8601 week-based calendar in Tableau and build a 4-4-5 fiscal calendar.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# ISO-8601 kalender op weekbasis

De ISO-8601 kalender op weekbasis is een internationale standaard voor datumgerelateerde data. Het doel van de ISO-8601 kalender is om een consistente en duidelijke methode te bieden voor het weergeven en berekenen van datums. Bij ISO-8601 kalenders worden datums verdeeld in jaren, kwartalen, weken en weekdagen. In tegenstelling tot de Gregoriaanse kalender hebben ISO-8601 kalenders een consistent aantal weken in elk kwartaal en een consistent aantal dagen per week. Dit maakt de ISO-8601 kalender populair bij het berekenen van detailhandel- en financiële data.

## ISO-8601 instellen als de standaardkalender

Volg deze stappen om de ISO 8601-kalender voor een databron in te stellen:

1. Klik met de rechtermuisknop (control-klik op Mac) op de databron in het deelvenster Data om het dialoogvenster Datumeigenschappen te openen.
2. Stel het veld Standaardkalender in op ISO-8601 Op week gebaseerd.

![Vensters met datumeigenschappen, met opties voor het configureren van datums, zoals het standaardkalendertype, de begindag van de week, de beginmaand van het fiscale jaar en de datumnotatie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/date_properties.png)

Voor elk datumveld in de container kunt u het kalendertype afzonderlijk instellen. Klik in de container met de rechtermuisknop op een datumdimensie (Ctrl-klik op Mac) en selecteer ISO-8601 Op week gebaseerd.

### Verschillen tussen ISO-8601 en standaard Gregoriaanse kalenders

Niet alle datumniveaus zijn relevant in een fiscale kalender.

<table class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Gregoriaans</th><th>ISO-8601</th><th>Verschillen tussen kalenders</th></tr></thead><tbody><tr><td>Jaar</td><td>ISOYEAR</td><td>ISO-8601 jaren beginnen altijd op de eerste maandag die het dichtst bij 1 januari ligt. Dit betekent dat het jaar ergens tussen 29 december en 4 januari kan beginnen. Gregoriaanse kalenders beginnen het jaar altijd op 1 januari. Dit kan rond die data enige discrepantie in jaren tussen de twee kalendersystemen veroorzaken. Elk ISO-8601 jaar is ofwel een <i>lang</i> of een <i>kort</i> jaar, met 52 of 53 weken, afhankelijk van wanneer het ISO-8601 jaar begint.</td></tr><tr><td>Kwartaal</td><td>ISOQUARTER</td><td><p>De eerste drie kwartalen in ISO-8601 hebben altijd 13 weken. Het laatste kwartaal heeft 13 weken (in een kort jaar) of 14 weken (in een lang jaar).</p></td></tr><tr><td>Maand</td><td>&nbsp;</td><td>De ISO-8601 kalender op weekbasis gebruikt geen maanden. Veel detailhandel- en financiële systemen verdelen ISO-8601 kwartalen in drie segmenten van 4-4-5 weken, hoewel er ook andere 'maand'-patronen bestaan. Deze kunnen worden gedefinieerd met behulp van berekeningen. Zie <a href="#Create" class="xref">Een 4-4-5-kalender maken</a>.</td></tr><tr><td>Weeknummer</td><td>ISOWEEK</td><td><p>Alle weken in de ISO-8601 kalender op weekbasis hebben precies 7 dagen en beginnen op een maandag. Elke week behoort tot één jaar, in tegenstelling tot de Gregoriaanse kalender die het mogelijk maakt dat weken zich over jaren uitstrekken.&nbsp;Lange jaren hebben 53 weken, korte jaren hebben 52 weken.</p></td></tr><tr><td>Dag</td><td>&nbsp;</td><td>De ISO-8601 kalender op weekbasis gebruikt geen numerieke dagen (zoals de 14e of 23e).</td></tr><tr><td>Weekdag</td><td>ISOWEEKDAY</td><td>ISO-8601 weekdagen beginnen altijd op maandag en worden weergegeven als enkele cijfers. Maandag is 1, dinsdag is 2, tot en met 7 voor zondag.</td></tr></tbody></table>

## Datumfuncties die ISO-8601 ondersteunen

De volgende datumfuncties zijn compatibel met de ISO-8601 kalender op weekbasis.

#### DATEADD en DATEDIFF

Het resultaat kapt een ISO-8601 datum af tot het dichtstbijzijnde ISO-niveau als niet-ISO-8601 gedeelten van datum (`day` van `month`) worden gebruikt. Als u bijvoorbeeld een maand toevoegt aan een ISO-8601 datum, resulteert dit in verandering in de `iso-week`.

#### DATENAME

Het resultaat is een Gregoriaanse datum, tenzij u de gedeelten van datum `iso-year`, `iso-quarter`, `iso-week`, of `iso-weekday` gebruikt.

#### DATEPART

Het resultaat is een Gregoriaanse datum, tenzij u de gedeelten van datum `iso-year`, `iso-quarter`, `iso-week`, of `iso-weekday` gebruikt.

#### DATETRUNC

Kapt een ISO-8601 datum af tot het dichtstbijzijnde ISO-niveau. Hoewel de ISO-8601 geen maanden gebruikt, wordt bijvoorbeeld bij het afkappen van de ISO-datum op 'maand' de eerste `iso-week` van de Gregoriaanse maand weergegeven.

![Een tabel met het ISO-jaar, kwartaal en week van een maand.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dates_calendar_4.png)

## Een 4-4-5-kalender maken

De ISO-8601 kalender op weekbasis gebruikt geen maanden. Veel detailhandel- en financiële systemen verdelen ISO-8601 kwartalen in drie segmenten van 4-4-5 weken, hoewel er ook andere segmentsystemen bestaan.

Volg deze stappen om te leren hoe u een 4-4-5-kalender in Tableau Desktop implementeert.

### Stap 1: De visualisatie instellen

1. Open Tableau Desktop en maak verbinding met de opgeslagen databron Voorbeeld - Superstore.
2. Klik met de rechtermuisknop op de databron in het deelvenster Data om het dialoogvenster Datumeigenschappen te openen. Wijzig de standaardkalender naar ISO-8601 Op week gebaseerd.
3. Sleep Besteldatum van het deelvenster Data naar de container Rijen.
4. Klik in de container Rijen op het pictogram '+' op ISOYEAR(Order Date) om ISOQUARTER(Order Date) uit te vouwen.
5. Sleep Verkoop vanuit het deelvenster Data naar de container Kolommen.

![Een contextmenu voor een datumveld, met opties om de datum op verschillende manieren weer te geven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dates_calendar_2.png)

### Stap 2: Het aantal weken in elk kwartaal opzoeken

In een kalender met 4-4-5-segmenten is elk kwartaal verdeeld in 3 segmenten (analoog aan maanden) met daarin 4 of 5 weken. We moeten uitzoeken hoeveel weken er in elk kwartaal zitten om ze in segmenten te verdelen.

1. Selecteer Analyse > Berekend veld maken.
2. Geef het berekende veld de naam **Week van het kwartaal**
3. Voer de volgende berekening in het berekeningsdialoogvenster in:
    
    DATEPART('iso-week', \[Order Date\]) - (DATEPART('iso-quarter', \[Order Date\])-1)\*13

### Stap 3: De 4-4-5-kalenderberekening maken

1. Selecteer Analyse > Berekend veld maken.
2. Geef het berekende veld de naam **4-4-5-segment**.
3. Voer de volgende berekening in het berekeningsdialoogvenster in:
    
    IF(\[Week of Quarter\] <= 4) THEN "1" ELSEIF (\[Week of Quarter\] <= 8) THEN "2" ELSE "3" END
    
    _De waarden 1, 2, 3 zijn labels voor de drie segmenten en kunnen worden vervangen door elke waarde die u kiest._
4. Sleep vanuit het deelvenster Data het berekende veld **4-4-5-segment** naar de container Rijen.

In de resulterende visualisatie is elk kwartaal nu opgesplitst in drie segmenten.

![Staafdiagramweergave van de omzet per jaar en kwartaal.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dates_calendar_3.png)

#### Het patroon wijzigen

In de berekening **4-4-5-segment** komen de grenswaarden `<=4` en `<=8` uit het 4-4-5-patroon.

De grenswaarde van het eerste segment is `<=4` voor de eerste vier weken (1-4). De grenswaarde van het tweede segment is `<=8` (beslaat weken 5-8), en de resterende weken (9-13) zijn vastgelegd in het ELSE-gedeelte. (IF-instructies worden berekend totdat een voorwaarde waar is, dus het tweede segment hoeft alleen de bovengrens op te geven.)

Deze grenswaarden kunnen worden aangepast voor andere patronen. Specifiek:

- 4-5-4-grenswaarden: `4` (voor de eerste vier weken, 1–4) en `9` (voor de volgende vijf weken, 5–9)
- 5-4-4-grenswaarden: `5` en `9`

## Zie ook

[Datums en tijden](https://help.tableau.com/current/public/desktop/nl-nl/dates.htm)

[Datumfuncties](https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_date.htm)