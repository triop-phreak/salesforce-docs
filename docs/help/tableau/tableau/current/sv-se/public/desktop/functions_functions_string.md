---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32c72f0c24f540149caceed6edc7a9fc4ebf307da335d32aee6a4dc6fdb714f0
title: Strängfunktioner
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/functions_functions_string.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/functions_functions_string.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae83cd90d6b0194b73543fb7ee9f2832b17132aeeec66c39d2e9d4e41ca400d5
description: Reference for Tableau string functions used to manipulate text data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Strängfunktioner

I den här artikeln beskrivs strängfunktioner och deras användning i Tableau. Den visar också hur du skapar en strängberäkning med hjälp av ett exempel.

## Varför använda strängfunktioner?

Strängfunktioner gör att du kan manipulera strängdata (dvs. data som består av text). Tableau använder det nuvarande International Components for Unicode-biblioteket (ICU) för att jämföra strängar. Sättet som strängar sorteras och jämförs på är baserat på både språk och språkzon, och visualiseringar kan ändras eftersom ICU kontinuerligt uppdateras för bättre språkstöd.

Du kan till exempel ha ett fält som innehåller alla dina kunders för- och efternamn. Ett exempel på en medlem kan vara Jane Johnson. Du kan hämta efternamnen från alla dina kunder till ett nytt fält med hjälp av en strängfunktion.

Beräkningen kan se ut ungefär så här:

`SPLIT([Customer Name], ' ', 2)`

Därför, `SPLIT('Jane Johnson' , ' ', 2) =` 'Johnson'.

## Bekanta dig med andra textkoncept

Det finns flera andra avsnitt som kan vara av intresse men som inte ingår i Strängfunktioner:

- [Formatera på arbetsboksnivå](https://help.tableau.com//current/pro/desktop/sv-se/formatting_workbook.htm)
- [Använda anpassade teckensnitt](https://help.tableau.com//current/pro/desktop/sv-se/formatting_create_custom_fonts.htm)
- [Formatera fält och fältetiketter](https://help.tableau.com//current/pro/desktop/sv-se/formatting_specific_fields.htm)

> [!TIP]
> 
> **Tips**: Information om att arbeta med textfält finns i [Formatera text](https://help.tableau.com/current/public/desktop/sv-se/formatting_fonts_beta.htm) och relaterade avsnitt. Med strängfunktionerna på den här sidan kan du ändra innehåll i fält, inte ange hur de formateras när de visas.

## Strängfunktioner i Tableau

### ASCII

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ASCII(string)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar ASCII-koden för det första tecknet i en <code>&lt;string&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>ASCII('A') = 65</pre></td></tr><tr><td>Obs!</td><td>Det här är den omvända funktionen till <code>CHAR</code>-funktionen.</td></tr></tbody></table>

### CHAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CHAR(number)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar det tecken som kodats med ASCII-koden <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>CHAR(65) = 'A'</pre></td></tr><tr><td>Obs!</td><td>Det här är den omvända funktionen till <code>ASCII</code>-funktionen.</td></tr></tbody></table>

### CONTAINS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CONTAINS(string, substring)</code></td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Definition</td><td>Returnerar Sant om den givna strängen innehåller den angivna understrängen.</td></tr><tr><td>Exempel</td><td><pre>CONTAINS("Calculation", "alcu") = true</pre></td></tr><tr><td>Obs!</td><td><p>Läs mer om den <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_logical.htm" target="_blank">logiska funktionen</a> <code>IN</code> och om reguljära uttryck som stöds i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</p><p>CONTAINS kan vara skiftlägeskänsligt, beroende på datakälla. Det innebär att <code>CONTAINS("Calculation", "ALCU") = false</code>, men <code>CONTAINS("Calculation", "alcu") = true</code> för vissa datakällor. Se även <a href="#UPPER" class="xref">UPPER</a>, <a href="#LOWER" class="xref">LOWER</a> och <a href="#PROPER" class="xref">PROPER</a>.</p></td></tr></tbody></table>

### ENDSWITH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ENDSWITH(string, substring)</code></td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Definition</td><td>Returnerar Sant om den givna strängen slutar med den angivna understrängen. Efterföljande blanksteg ignoreras.</td></tr><tr><td>Exempel</td><td><pre>ENDSWITH("Tableau", "leau") = true</pre></td></tr><tr><td>Obs!</td><td>Läs mer om reguljära uttryck som stöds i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</td></tr></tbody></table>

### FIND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FIND(string, substring, [start])</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td><p>Returnerar indexpositionen för understrängen i strängen eller 0 om understrängen inte hittas. Det första tecknet i strängen är position 1.</p><p>Om det valfria numeriska argumentet <code>start</code> läggs till ignorerar funktionen alla instanser av understrängen som visas före startpositionen.</p></td></tr><tr><td>Exempel</td><td><pre>FIND("Calculation", "alcu") = 2</pre><pre>FIND("Calculation", "Computer") = 0</pre><pre xml:space="preserve">FIND("Calculation", "a", 3) = 7</pre><pre xml:space="preserve">FIND("Calculation", "a", 2) = 2</pre><pre xml:space="preserve">FIND("Calculation", "a", 8) = 0</pre></td></tr><tr><td>Obs!</td><td>Läs mer om reguljära uttryck som stöds i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</td></tr></tbody></table>

### FINDNTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FINDNTH(string, substring, occurrence)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar positionen för den n:e gången understrängen förekommer i den angivna strängen, där n definieras av förekomstargumentet.</td></tr><tr><td>Exempel</td><td><pre>FINDNTH("Calculation", "a", 2) = 7</pre></td></tr><tr><td>Obs!</td><td><p><code>FINDNTH</code> är inte tillgängligt för alla datakällor.</p><p>Lär mer om reguljära uttryck som stöds i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</p></td></tr></tbody></table>

### LEFT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>	LEFT(string, number)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar <code>&lt;number&gt;</code> tecken längst till vänster i strängen.</td></tr><tr><td>Exempel</td><td><pre>LEFT("Matador", 4) = "Mata"</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#MID" class="xref">MID</a> och <a href="#RIGHT" class="xref">RIGHT</a>.</td></tr></tbody></table>

### LEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LEN(string)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar längden på strängen.</td></tr><tr><td>Exempel</td><td><pre>LEN("Matador") = 7</pre></td></tr><tr><td>Obs!</td><td>Ej att förväxla med den <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_spatial.htm" target="_blank">spatiala funktionen</a> <code>LENGTH</code>.</td></tr></tbody></table>

### LOWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LOWER(string)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar angiven <code>&lt;string&gt;</code> med gemener.</td></tr><tr><td>Exempel</td><td><pre>LOWER("ProductVersion") = "productversion"</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#UPPER" class="xref">UPPER</a> och <a href="#PROPER" class="xref">PROPER</a>.</td></tr></tbody></table>

### LTRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>	LTRIM(string)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar angiven <code>&lt;string&gt;</code> med eventuella inledande blanksteg borttagna.</td></tr><tr><td>Exempel</td><td><pre>LTRIM(" Matador ") = "Matador "</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#RTRIM" class="xref">RTRIM</a>.</td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAX(expression)</code> eller <code>MAX(expr1, expr2)</code></td></tr><tr><td>Utdata</td><td>Samma datatyp som argumentet, eller <code>NULL&nbsp;</code>om någon del av argumentet är null.</td></tr><tr><td>Definition</td><td><p>Returnerar det största värdet för de två argumenten, som måste vara av samma datatyp.</p><p><code>MAX</code> kan även tillämpas på ett enskilt fält som en aggregering.</p></td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>Obs!</td><td><p><b>För strängar</b></p><p><code>MAX</code> är vanligtvis det värde som kommer sist i alfabetisk ordning.</p><p class="note">För datakällor i databaser är strängvärdet <code>MAX</code> det högsta i den sorteringssekvens som definierats i databasen för den kolumnen.</p><p><b>För datum</b></p><p>För datum är <code>MAX</code> det senaste datumet. Om <code>MAX</code> är en aggregering kommer resultatet inte att ha någon datumhierarki. Om <code>MAX</code> är en jämförelse kommer resultatet att behålla datumhierarkin.</p><p><b>Som en aggregering</b></p><p><code>MAX(expression)</code> är en aggregerad funktion och returnerar ett enda aggregerat resultat. Detta visas som <code>AGG(expression)</code> i visualiseringen.</p><p><b>Som en jämförelse</b></p><p><code>MAX(expr1, expr2)</code> jämför de två värdena och returnerar ett värde på radnivå.</p><p>Se även <code><a href="#MIN" class="xref">MIN</a></code>.</p></td></tr></tbody></table>

### MID

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>(MID(string, start, [length])</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td><p>Returnerar en sträng som börjar vid angiven <code>start</code>-position. Det första tecknet i strängen är position 1.</p><p>Om det valfria numeriska argumentet <code>length</code> läggs till inkluderar den returnerade strängen bara det antalet tecken.</p></td></tr><tr><td>Exempel</td><td><pre>MID("Calculation", 2) = "alculation"</pre><pre>MID("Calculation", 2, 5) ="alcul"</pre></td></tr><tr><td>Obs!</td><td>Läs mer om reguljära uttryck som stöds i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MIN(expression)</code> eller <code>MIN(expr1, expr2)</code></td></tr><tr><td>Utdata</td><td>Samma datatyp som argumentet, eller <code>NULL&nbsp;</code>om någon del av argumentet är null.</td></tr><tr><td>Definition</td><td><p>Returnerar det minsta värdet för de två argumenten, som måste vara av samma datatyp.</p><p><code>MIN </code>kan även tillämpas på ett enskilt fält som en aggregering.</p></td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>Obs!</td><td><p><b>För strängar</b></p><p><code>MIN</code> är vanligtvis det värde som kommer först i alfabetisk ordning.</p><p class="note">För datakällor i databaser är strängvärdet <code>MIN</code> det lägsta i den sorteringssekvens som definierats i databasen för den kolumnen.</p><p><b>För datum</b></p><p>För datum är <code>MIN</code> det tidigaste datumet. Om <code>MIN</code> är en aggregering kommer resultatet inte att ha någon datumhierarki. Om <code>MIN</code> är en jämförelse kommer resultatet att behålla datumhierarkin.</p><p><b>Som en aggregering</b></p><p><code>MIN(expression)</code> är en aggregerad funktion och returnerar ett enda aggregerat resultat. Detta visas som <code>AGG(expression)</code> i visualiseringen.</p><p><b>Som en jämförelse</b></p><p><code>MIN(expr1, expr2)</code> jämför de två värdena och returnerar ett värde på radnivå.</p><p>Se även <code><a href="#MAX" class="xref">MAX</a></code>.</p></td></tr></tbody></table>

### PROPER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>PROPER(string)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td><p>Returnerar angiven <code>&lt;string&gt;</code> där den första bokstaven i varje ord är en versal och de återstående bokstäverna är gemener.</p></td></tr><tr><td>Exempel</td><td><pre>PROPER("PRODUCT name") = "Product Name"</pre><pre>PROPER("darcy-mae") = "Darcy-Mae"</pre></td></tr><tr><td>Obs!</td><td><p>Blanksteg och icke-alfanumeriska tecken som skiljetecken behandlas som avgränsare.</p><p>Se även <a href="#LOWER" class="xref">LOWER</a> och <a href="#UPPER" class="xref">UPPER</a>.</p></td></tr> <tr><td>Databasbegränsningar</td><td>PROPER är endast tillgängligt för vissa platta filer och i extrakt. Om du behöver använda PROPER i en datakälla som annars inte har stöd för det, överväg att använda ett extrakt.</td></tr></tbody></table>

### REPLACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>REPLACE(string, substring, replacement</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Söker i <code>&lt;string&gt;</code> efter <code>&lt;substring&gt;</code> och ersätter den med <code>&lt;replacement&gt;</code>. Om <code>&lt;substring&gt;</code> inte hittas, ändras inte strängen.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">REPLACE("Version 3.8", "3.8", "4x") = "Version 4x"</pre></td></tr><tr><td>Obs!</td><td>Se även <code>REGEXP_REPLACE</code> i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</td></tr></tbody></table>

### RIGHT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>RIGHT(string, number)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar <code>&lt;number&gt;</code> tecken längst till höger i strängen.</td></tr><tr><td>Exempel</td><td><pre>RIGHT("Calculation", 4) = "tion"</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#LEFT" class="xref">LEFT</a> och <a href="#MID" class="xref">MID</a>.</td></tr></tbody></table>

### RTRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>RTRIM(string)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar angiven <code>&lt;string&gt;</code> med eventuella efterföljande blanksteg borttagna.</td></tr><tr><td>Exempel</td><td><pre>RTRIM(" Calculation ") = " Calculation"</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#LTRIM" class="xref">LTRIM</a> och <a href="#TRIM" class="xref">TRIM</a>.</td></tr></tbody></table>

### SPACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SPACE(number)</code></td></tr><tr><td>Utdata</td><td>Sträng (specifikt, bara blanksteg)</td></tr><tr><td>Definition</td><td>Returnerar en sträng som utgörs av det angivna antalet upprepade blanksteg.</td></tr><tr><td>Exempel</td><td><pre>SPACE(2) = "  "</pre></td></tr></tbody></table>

### SPLIT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SPLIT(string, delimiter, token number)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar en understräng till en sträng, med en avgränsare för att dela upp strängen i en sekvens av token.</td></tr><tr><td>Exempel</td><td><pre>SPLIT ("a-b-c-d", "-", 2) = "b"</pre><pre>SPLIT ("a|b|c|d", "|", -2) = "c"</pre></td></tr><tr><td>Obs!</td><td><p>Strängen tolkas som en alternerande sekvens av avgränsare och token. Så för strängen <code>abc-defgh-i-jkl</code>, där avgränsaren är ”<code>-</code>”, är token (1) <code>abc</code>, (2) <code>defgh</code>, (3) <code>i</code> och (4) <code>jlk</code>.</p><p><code>SPLIT</code> returnerar det token som motsvarar tokennumret. När tokennumret är positivt räknas token med början från strängens vänstra del. När tokennumret är negativt räknas token med början från höger.</p><p>Läs mer om reguljära uttryck som stöds i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</p></td></tr><tr><td>Databasbegränsningar</td><td><p>Kommandona Dela och Anpassad delning är tillgängliga för följande datakällor: Tableau-dataextrakt, Microsoft Excel, textfiler, PDF-filer, Salesforce, OData, Microsoft Azure Market Place, Google Analytics, Vertica, Oracle, MySQL, PostgreSQL, Teradata, Amazon Redshift, Aster Data, Google Big Query, Cloudera Hadoop Hive, Hortonworks Hive och Microsoft SQL Server.</p><p>Vissa datakällor har begränsningar vad gäller strängdelning. Läs mer om SPLIT-funktionens begränsningar längre fram i det här avsnittet.</p></td></tr></tbody></table>

### STARTSWITH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>STARTSWITH(string, substring)</code></td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Definition</td><td>Returnerar Sant om <code>string</code> börjar med <code>substring</code>. Inledande blanksteg ignoreras.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">STARTSWITH("Matador, "Ma") = TRUE</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#CONTAINS" class="xref">CONTAINS</a> och läs mer om reguljära uttryck som stöds i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</td></tr></tbody></table>

### TRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>TRIM(string)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar angiven <code>&lt;string&gt;</code> med inledande och efterföljande blanksteg borttagna.</td></tr><tr><td>Exempel</td><td><pre>TRIM(" Calculation ") = "Calculation"</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#LTRIM" class="xref">LTRIM</a> och <a href="#RTRIM" class="xref">RTRIM</a>.</td></tr></tbody></table>

### UPPER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>UPPER(string)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar angiven <code>&lt;string&gt;</code> med versaler.</td></tr><tr><td>Exempel</td><td><pre>UPPER("Calculation") = "CALCULATION"</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#PROPER" class="xref">PROPER</a> och <a href="#LOWER" class="xref">LOWER</a>.</td></tr></tbody></table>  

## Skapa en strängberäkning

Följ stegen nedan för att lära dig skapa en strängberäkning.

1. I Tableau Desktop ansluter du till den sparade datakällan **Urval - Superstore**, som ingår i Tableau.
2. Navigera till ett arbetsblad.
3. I rutan **Data**, under Dimensioner, drar du Order-ID till hyllan Rader.
    
    ![Ett kalkylblad med en lista med order-ID:n i en kolumn.](/tableau/current/sv-se/public/desktop/sv-se/Img/stringfunctions1.png)
    
    Observera att varje order-ID innehåller värden för land (t.ex. CA och USA), år (2011) och ordernummer (100006). I det här exemplet skapar du en beräkning för att endast hämta ordernumret från fältet.
4. Välj Analys > Skapa beräknat fält.
5. Gör följande i den beräkningsredigerare som visas:

- Namnge de beräknade fälten **Order-ID-nummer**.
- Ange följande formel:
    
    `RIGHT([Order ID], 6)`
    
    Den här formeln tar de angivna siffrorna (6) från höger om strängen och drar in dem i ett nytt fält.
    
    Därför, `RIGHT('CA-2011-100006' , 6)` = '100006'.
- Klicka på **OK** när du är klar.
    
    Det nya beräknade fältet visas under **Dimensioner** i rutan **Data**. Precis som med de andra fälten kan du använda detta i en eller flera visualiseringar.

7. Från rutan **Data** drar du Order-ID-nummer till hyllan Rader. Placera den till höger om order-ID:et.
    
    Observera hur fälten skiljer sig åt nu.
    
    ![Ett kalkylblad med en lista med order-ID:n i en kolumn.](/tableau/current/sv-se/public/desktop/sv-se/Img/stringfunctions2.png)

## SPLIT-begränsningar efter datakälla

En del datakällor har begränsningar vad gäller strängdelning. I följande tabell visas vilka datakällor som har stöd för negativa tokennummer (delning från höger) och huruvida det finns en gräns för hur många delningar som går att göra per datakälla.

En `SPLIT`\-funktion som anger ett negativt tokennummer, och som kan användas med andra datakällor, returnerar felet _”Att dela upp från höger stöds inte av datakällan.”_ med dessa datakällor:

<table class="table--plain"><colgroup></colgroup><tbody><tr><td><b>Datakälla</b></td><td><b>Begränsningar för vänster/höger</b></td><td><b>Maximalt antal delningar</b></td><td><b>Versionsbegränsningar</b></td></tr><tr><td style="font-weight: bold;">Tableau-dataextrakt</td><td>Båda</td><td>Oändlig</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Microsoft Excel</td><td>Båda</td><td>Oändlig</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Textfil</td><td>Båda</td><td>Oändlig</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Salesforce</td><td>Båda</td><td>Oändlig</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">OData</td><td>Båda</td><td>Oändlig</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Google Analytics</td><td>Båda</td><td>Oändlig</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Tableau Data Server</td><td>Båda</td><td>Oändlig</td><td>Stöds i version 9.0.</td></tr><tr><td style="font-weight: bold;">Vertica</td><td>Endast vänster</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Oracle</td><td>Endast vänster</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">MySQL</td><td>Båda</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">PostgreSQL</td><td>Endast vänster före version 9.0. Båda för version 9.0 och senare.</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Teradata</td><td>Endast vänster</td><td>10</td><td>Version 14 och senare</td></tr><tr><td style="font-weight: bold;">Amazon Redshift</td><td>Endast vänster</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Aster-databas</td><td>Endast vänster</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Google BigQuery</td><td>Endast vänster</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Hortonworks Hadoop Hive</td><td>Endast vänster</td><td>10</td><td>&nbsp;</td></tr><tr><td style="font-weight: bold;">Cloudera Hadoop</td><td>Endast vänster</td><td>10</td><td>Impala stöds från och med version 2.3.0.</td></tr><tr><td style="font-weight: bold;">Microsoft SQL Server</td><td>Båda</td><td>10</td><td>2008 och senare</td></tr></tbody></table>

## Se även

[Funktioner i Tableau](https://help.tableau.com/current/public/desktop/sv-se/functions.htm)

[Tableau-funktioner (i bokstavsordning)](https://help.tableau.com/current/public/desktop/sv-se/functions_all_alphabetical.htm)

[Tableau-funktioner (efter kategori)](https://help.tableau.com/current/public/desktop/sv-se/functions_all_categories.htm)

[Skriva beräkningar i Tableau](https://help.tableau.com/current/public/desktop/sv-se/functions_operators.htm)