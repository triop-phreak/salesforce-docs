---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 730a6667020218dd5cc194da8c73d427a093e2604339fe05454017324109bfbe
title: Een veld converteren naar een datumveld
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_dateparse.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_dateparse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7e9633567521189b38234c45661ad297e8afc05f61a843ab827a60cf97e4a48
description: Convert a text or numeric field to a date using data type changes and the DATEPARSE function.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een veld converteren naar een datumveld

Verschillende databases slaan datumvelden op enigszins verschillende manieren op. Tableau doet zijn best bij het interpreteren van de datumvelden, maar soms wordt een veld in Tableau geïmporteerd als een tekstreeks of numeriek veld. Als dit gebeurt, zijn er een aantal stappen die we kunnen nemen om het probleem op te lossen.

> [!TIP]
> 
> de volgende informatie betreft het wijzigen van het datatype van een veld in een datum. Zie [Aangepaste datumopmaak](https://help.tableau.com/current/pro/desktop/nl-nl/dates_custom_date_formats.htm) als u een bestaand datumveld wilt opmaken en wilt bepalen hoe het in een visualisatie wordt weergegeven.

## Datumvelden verifiëren

Een datumveld kan worden weergegeven als een tekenreeks, met een pictogram voor het datatype Abc![Tekst of tekenreekswaarden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/symbol_text_row.png).

Wanneer datums worden geïnterpreteerd als tekenreeksen, verliest u alle functies en gemakken van het werken met datumvelden, zoals het weergeven van meer details, het gebruik van datumberekeningen en het schakelen tussen continue en discrete meetwaarden.

Als uw datums niet correct worden geïnterpreteerd, voert u de volgende stappen uit:

1. [Wijzig het datatype van het veld](#type)
2. [Maak een berekening met de functie DATEPARSE](#dateparse)
3. [Maak een berekening met de functie DATE](#date)

## Wijzig het datatype van het veld

De eerste stap bij het oplossen van een probleem met de interpretatie van datumvelden is ervoor zorgen dat het datatype is ingesteld op Datum of Datum en tijd.

1. In het venster Databron of Data klikt u op het pictogram Datatype voor het datumveld en wijzigt u het datatype in Datum of Datum en tijd.
    
    ![In een vervolgkeuzemenu worden de datatypen voor een veld weergegeven, waarbij de optie voor datum en tijd is gemarkeerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dateparse_type.png)
2. Bekijk de data in de weergave of het venster Databron. Als u veel null-waarden ziet, retourneert u het datatype naar Tekenreeks en gaat u verder naar [Maak een berekening met de functie DATEPARSE](#dateparse) om het probleem op te lossen.
    
    ![Null-waarden worden weergegeven in het scherm Databron.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dateparse_example_3.png "Er zijn null-waarden aanwezig.")

## Maak een berekening met de functie DATEPARSE

Datums worden opgeslagen in een vrijwel oneindige reeks notaties. Sommige datumvelden bevatten het jaar vóór de maand, andere scheiden de delen van de datum met een punt en weer andere gebruiken een combinatie van notaties. Wanneer Tableau een datumveld niet kan interpreteren, kan dit komen doordat de specifieke notatie niet kan worden vertaald.

Met de functie DATEPARSE kunt u duidelijk definiëren welke delen van uw veld welke delen van een datum zijn. In wezen maakt u dus een kaart die Tableau kan gebruiken om de tekenreeks naar een datumveld te vertalen. Deze kaart wordt de notatie genoemd.

**Opmerking:** Deze functie is beschikbaar via de volgende connectors: niet-verouderde Excel- en tekstbestandsverbindingen, Amazon EMR Hadoop Hive, Cloudera Hadoop, Google Spreadsheets, Hortonworks Hadoop Hive, MapR Hadoop Hive, MySQL, Oracle, PostgreSQL en Tableau-extracten. Sommige notaties zijn mogelijk niet voor alle verbindingen beschikbaar.  
  
DATEPARSE wordt niet ondersteund op Hive-varianten. Alleen Denodo, Drill en Snowflake worden ondersteund.

### De DATEPARSE-berekening maken

1. Inspecteer de huidige notatie van uw datumveld. Let op waar de maanden, jaren, uren en dagen in uw veld worden weergegeven. U hebt deze informatie nodig voor de functie DATEPARSE.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/dateparse_example4.png" alt="Datumparseringsformule met onderdelen van de formule gelabeld als A, B, C en D."></td><td><p><span class="uicontrol">A</span>. Dag van maand</p><p><span class="uicontrol">B</span>. Maand</p><p><span class="uicontrol">C</span>. Jaar</p><p><span class="uicontrol">D</span>. Uur, minuut, seconde, milliseconde, periode</p></td></tr></tbody></table>
2. Klik met uw rechtermuisknop op uw datumveld in het venster Dimensies en selecteer Maken > Berekend veld.
3. Schrijf in het dialoogvenster de functie DATEPARSE. De functie DATEPARSE bestaat uit twee delen: de notatie en de tekenreeks. De tekenreeks is het veld dat u wilt converteren. Dit moet een veld zijn met het datatype Tekenreeks ![Tekst of tekenreekswaarden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/symbol_text_row.png).
    
    <table class="table--plain" style="width: 100%;"><colgroup><col style="width: 569px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/dateparse_example_5.png" alt="Data-analyseformule met onderdelen van de formule gelabeld als A en B."></td><td><p><span class="uicontrol">A</span>. Notatie</p><p><span class="uicontrol">B</span>. Tekenreeks</p></td></tr></tbody></table>
    
    De indeling is de richtlijn die Tableau zal gebruiken om de tekenreeks als datum te interpreteren. Elk deel van een datum- of tijdtekenreeks heeft een bijbehorend symbool, zoals te zien is in de onderstaande tabel. De notatie moet exact overeenkomen met de manier waarop de datum wordt weergegeven. Als er bijvoorbeeld één jaarcode ('Y') wordt gebruikt terwijl de tekenreeks een 2-cijferige jaarcode heeft ('26'), kan de berekening mogelijk null-waarden opleveren.
    
    Opmerking: De uitzondering op de notatie die de weergegeven tekenreeks exact dupliceert, is dat lange delen van datums ('september') kunnen worden opgemaakt met vier symbolen ('september' = 'MMMM').
    
    De notatie moet alle spaties, streepjes en andere niet-alfanumerieke symbolen bevatten om de tekenreeks correct te kunnen interpreteren.
    
    ### Symbolen datumveld
    
    <table class="table-plain"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><th class="BodyE-Column1-Body1" style="font-weight: bold;">Gedeelte van datum</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">Symbool</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">Voorbeeld van uitvoer</th></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Jaar</td><td class="BodyE-Column1-Body2"><p>yy</p><p>y, yyyy</p><p>Y</p></td><td class="BodyE-Column1-Body2"><p>26</p><p>2026</p><p>2026 (gebruikt voor kalenders gebaseerd op de weken van het jaar)</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Kwartaal van jaar</td><td class="BodyE-Column1-Body1"><p>Q</p><p>QQ</p><p>QQQ</p><p>QQQQ</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>02</p><p>Q2</p><p>2de kwartaal</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Maand</td><td class="BodyE-Column1-Body1"><p>M</p><p>MM</p><p>MMM</p><p>MMMM</p></td><td class="BodyE-Column1-Body1"><p>9</p><p>09</p><p>Sep</p><p>September</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Week van het jaar</td><td class="BodyE-Column1-Body2">w, ww</td><td class="BodyE-Column1-Body2">47</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Dag van week</td><td class="BodyE-Column1-Body2"><p>E, EE, EEE</p><p>EEEE</p><p>EEEEE</p></td><td class="BodyE-Column1-Body2"><p>Ma</p><p>Maandag</p><p>M</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Dag van maand</td><td class="BodyE-Column1-Body1"><p>d</p><p>dd</p></td><td class="BodyE-Column1-Body1"><p>1, 15</p><p>01, 15</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Dag van jaar (1-365)</td><td class="BodyE-Column1-Body2">D</td><td class="BodyE-Column1-Body2">23, 143</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>Uur (1-12)</p></td><td class="BodyE-Column1-Body2"><p>h</p><p>hh</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Uur (0-23)</td><td class="BodyE-Column1-Body2"><p>H</p><p>HH</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Minuut</td><td class="BodyE-Column1-Body1"><p>m</p><p>mm</p></td><td class="BodyE-Column1-Body1"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Seconde in een minuut</td><td class="BodyE-Column1-Body2"><p>s</p><p>ss</p></td><td class="BodyE-Column1-Body2"><p>5</p><p>05</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Fractie van seconde</td><td class="BodyE-Column1-Body1"><p>S</p><p>SS</p><p>SSS</p><p>SSSS</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>23</p><p>235</p><p>2350</p></td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Milliseconden per dag</td><td class="BodyB-Column1-Body2">A</td><td class="BodyB-Column1-Body2">34532</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Periode (ochtend of avond)</td><td class="BodyE-Column1-Body1">a, aa, aaa</td><td class="BodyE-Column1-Body1">AM, am, PM</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Tijdzone</td><td class="BodyE-Column1-Body2"><p>z, zz, zzz</p><p>zzzz</p><p>Z, ZZ, ZZZ</p><p>ZZZZ</p></td><td class="BodyE-Column1-Body2"><p>PDT</p><p>Pacific Daylight Time</p><p>-0800</p><p>PST-08:00</p></td></tr></tbody></table>
    
    Zie [Overzicht datum- en tijdopmaak voor internationale componenten](https://unicode-org.github.io/icu/userguide/format_parse/datetime/) (in het Engels) voor de Unicode-pagina voor een volledige lijst met datumsymbolen.
    
    **Opmerking:** bepaalde datumopmaak wordt niet door alle databases en bestandstypen ondersteund.
4. Controleer uw notatie aan de hand van de tekenreeks die wordt weergegeven in Tableau. Als de symbolen en notatie correct zijn, selecteert u OK om het nieuwe berekende veld te maken. Het berekende veld fungeert in uw weergave als datumveld.
    
    ![Een diagram van de DATEPARSE-functie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dateparse_example_6.png "Vergelijk de notatie met de tekenreeks.")

### Hyper-extracten

Voor .hyper-extractdatabronnen worden de symbolen gedefinieerd door het Unicode Consortium. Ga voor meer informatie naar [Opmaaksyntaxis in de DATEPARSE-functie voor extractdatabronnen](https://help.tableau.com/current/public/desktop/nl-nl/dates_custom_date_formats.htm#dateparse) om een subset van veldtypen en symbolen te zien die kunnen worden gebruikt met de functie DATEPARSE in .hyper-extracten.

### Overwegingen voor landinstelling

De functie DATEPARSE is afhankelijk van de landinstelling die is opgegeven door uw computerinstellingen om de tekenreeksen die u wilt converteren te interpreteren en vervolgens weer te geven. Met andere woorden: de landinstelling heeft invloed op de vraag of een bepaalde notatie kan worden herkend. Dit betekent dat als een notatie niet wordt ondersteund door de landinstelling, er mogelijk een null-waarde of geen waarde wordt geretourneerd. Stel dat u bijvoorbeeld de volgende tekenreeks in uw data hebt:

`12Sep2026:9:8:8.6546`

De waarden die door de functie DATEPARSE voor deze tekenreeks worden geretourneerd, verschillen per landinstelling. In de Engelse landinstelling krijgt u een bepaalde waarde, maar voor de Japanse landinstelling krijgt u geen waarde. In dit geval wordt er geen waarde geretourneerd omdat de Japanse landinstelling 'Sep' niet herkent.

**Datum/tijd-waarde**

| Engelse landinstelling | Japanse landinstelling |
| --- | --- |
| #9/12/2026 9:08:09 AM# | \- |

Zoals bij alle datums zal Tableau, nadat u de functie DATEPARSE hebt gebruikt om een tekenreeks naar een datum/tijd-type te converteren, standaard de datum/tijd-waarde weergeven in de standaardnotatie van uw landinstelling. Als de landinstelling verandert, kan het resultaat van de functie DATEPARSE uw nieuwe datum/tijd-waarde in een andere notatie weergeven.

## Maak een berekening met de functie DATE

Als de functie DATEPARSE niet beschikbaar is voor de data waarmee u werkt of als het veld dat u probeert te converteren een getaldatatype is, kunt u in plaats daarvan de functie DATE gebruiken.

De functie DATE converteert een getal, tekenreeks of datumexpressie naar een datumtype. Wanneer u een berekening maakt die de functie DATE gebruikt, maakt Tableau een nieuw veld in uw Tableau-databron waarmee u kunt communiceren met uw datumdata als een datum. Om datumwaarden te produceren uit een getal, tekenreeks of datumexpressie met behulp van de functie DATE, moet Tableau de componenten van de tekenreeks in datumdelen kunnen interpreteren. Nadat de componenten van de datum zijn geïdentificeerd, gebruikt Tableau de landinstelling van de computer om de standaardnotatie van de datum te bepalen.

Stel bijvoorbeeld dat de tabel waarmee u werkt een kolom met datumdata bevat met de naam 'Originele datum'.De kolom 'Originele datum' is een tekenreekstype.

- **Originele datum**: 03Jan2026, 05Jan2026, 07Mar2026, 19Mar2026, 30Apr2026

In dit geval kunt u een berekend veld maken met de naam 'Nieuwe datum', dat een expressie in een functie DATE gebruikt om de tekenreekswaarden in het veld 'Originele datum' te converteren naar datumwaarden.

`DATE (LEFT([Original Date], 2) + "/" + MID([Original Date],3,3) + "/" + RIGHT([Original Date],4))`

Voor dit voorbeeld bestaat de datumexpressie uit de functie LEFT om de dagcomponent te isoleren, de functie MID om de maandcomponent te isoleren en de functie RIGHT om de jaarcomponent te isoleren.

De berekening 'Nieuwe datum' levert de volgende kolom op:

- **Nieuwe datum**: 1/3/2026, 1/5/2026, 3/7/2026, 3/19/2026, 4/30/2026

In dit voorbeeld zijn de nieuwe datumwaarden gebaseerd op een Engelse landinstelling en standaardnotatie.

## Zie ook

[Aangepaste datumopmaak](https://help.tableau.com/current/public/desktop/nl-nl/dates_custom_date_formats.htm)

[Datums opmaken met weken en jaren volgens ISO-8601](https://help.tableau.com/current/public/desktop/nl-nl/dates_custom_date_formats_week.htm)

[Datumfuncties](https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_date.htm)

[Alle functies (per categorie): Datum](https://help.tableau.com/current/public/desktop/nl-nl/functions_all_categories.htm#Date)

[De functie STR() negeert de standaardnotatie voor datum en getal](http://kb.tableau.com/articles/Issue/str-function-ignores-date-and-number-formatting?lang=nl-nl) (Tableau-knowledgebase)