---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27d30c8988143e5f23a7d2d1e88efeaa4e1ad437ba6b470880b5a1bc24e13f01
title: Nummerfunktioner
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/functions_functions_number.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/functions_functions_number.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1f60fdd1d7c8a8d6a1da684fa8b5343ae81220a80186e9b2f9c0208f998bac4
description: Reference for Tableau number functions used in calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Nummerfunktioner

I den här artikeln beskrivs nummerfunktioner och hur de används i Tableau. Vi visar också hur du skapar en nummerberäkning med ett exempel .

## Varför ska jag använda nummerfunktioner?

Med nummerfunktioner kan du utföra beräkningar på datavärden i dina fält. Nummerfunktioner kan endast användas med fält som innehåller numeriska värden. Mer information finns i [Datatyper](https://help.tableau.com/current/public/desktop/sv-se/datafields_typesandroles_datatypes.htm).

Du kan till exempel ha ett fält som innehåller värden för variationer i budgeten som du har gett namnet Budgetvarians. Ett av dessa värden kan vara -7. Du kan använda ABS-funktionen för att returnera det absoluta värdet för det numret och alla andra nummer i det fältet.

Beräkningen kan se ut ungefär så här:

`ABS[Budget Variance]`

Och för det -7-värdet blir utdata 7.

## Nummerfunktioner som är tillgängliga i Tableau

### ABS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ABS(number)</code></td></tr><tr><td>Utdata</td><td>Nummer (positivt)</td></tr><tr><td>Definition</td><td>Returnerar det absoluta värdet för givet <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>ABS(-7) = 7<br>ABS([Budget Variance])</pre><p>I det andra exemplet returneras det absoluta värdet för alla nummer i fältet Budget Variance.</p></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#SIGN" class="xref">SIGN</a></code>.</td></tr></tbody></table>

### ACOS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ACOS(number)</code></td></tr><tr><td>Utdata</td><td>Nummer (vinkel i radianer)</td></tr><tr><td>Definition</td><td>Returnerar arcus cosinus (vinkeln) för givet <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>ACOS(-1) = 3.14159265358979</pre></td></tr><tr><td>Obs!</td><td>Den omvända funktionen, <code><a href="#COS" class="xref">COS</a></code>, tar vinkeln i radianer som argument och returnerar cosinus.</td></tr></tbody></table>

### ASIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ASIN(number)</code></td></tr><tr><td>Utdata</td><td>Nummer (vinkel i radianer)</td></tr><tr><td>Definition</td><td>Returnerar arcus sinus (vinkeln) för givet <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>ASIN(1) = 1.5707963267949</pre></td></tr><tr><td>Obs!</td><td>Den omvända funktionen, <code><a href="#SIN" class="xref">SIN</a></code>, tar vinkeln i radianer som argument och returnerar sinus.</td></tr></tbody></table>

### ATAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ATAN(number)</code></td></tr><tr><td>Utdata</td><td>Nummer (vinkel i radianer)</td></tr><tr><td>Definition</td><td>Returnerar arcus tangens (vinkeln) för givet <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>ATAN(180) = 1.5652408283942</pre></td></tr><tr><td>Obs!</td><td><p>Den omvända funktionen, <code>TAN</code>, tar vinkeln i radianer som argument och returnerar tangensen.</p><p>Se även <code><a href="#ATAN2" class="xref">ATAN2</a></code> och <code><a href="#COT" class="xref">COT</a></code>.</p></td></tr></tbody></table>

### ATAN2

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ATAN2(y number, x number)</code></td></tr><tr><td>Utdata</td><td>Nummer (vinkel i radianer)</td></tr><tr><td>Definition</td><td>Returnerar arcus tangens (vinkeln) mellan två nummer (x och y). Resultatet är i radianer.</td></tr><tr><td>Exempel</td><td><pre>ATAN2(2, 1) = 1.10714871779409</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> och <code><a href="#COT" class="xref">COT</a></code>.</td></tr></tbody></table>

### CEILING

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CEILING(number)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Avrundar ett <code>&lt;number&gt;</code> till närmaste heltal av samma eller högre värde.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">CEILING(2.1) = 3</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#FLOOR" class="xref">FLOOR</a></code> och <code><a href="#ROUND" class="xref">ROUND</a></code>.</td></tr><tr><td>Databasbegränsningar</td><td><p><code>CEILING</code> är tillgängligt via följande kopplingar: Microsoft Excel, textfil, statistikfil, publicerade datakällor, Amazon EMR Hadoop Hive, Amazon Redshift, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL&nbsp;Server, Salesforce och Spark&nbsp;SQL.</p></td></tr></tbody></table>

### COS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COS(number)</code><p>Nummerargumentet är vinkeln i radianer.</p></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar cosinus för en vinkel.</td></tr><tr><td>Exempel</td><td><pre>COS(PI( ) /4) = 0.707106781186548</pre></td></tr><tr><td>Obs!</td><td><p>Den omvända funktionen, <code><a href="#ACOS" class="xref">ACOS</a></code>, tar cosinus som argument och returnerar vinkeln i radianer.</p><p>Se även <code><a href="#PI" class="xref">PI</a></code>. Om du vill konvertera en vinkel från grader till radianer använder du <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</p></td></tr></tbody></table>

### COT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COT(number)</code><p>Nummerargumentet är vinkeln i radianer.</p></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar cotangens för en vinkel.</td></tr><tr><td>Exempel</td><td><pre>COT(PI( ) /4) = 1</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> och <code><a href="#PI" class="xref">PI</a></code>. Om du vill konvertera en vinkel från grader till radianer använder du <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### DEGREES

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DEGREES(number)</code><p>Nummerargumentet är vinkeln i radianer.</p></td></tr><tr><td>Utdata</td><td>Nummer (grader)</td></tr><tr><td>Definition</td><td>Konverterar en vinkel i radianer till grader.</td></tr><tr><td>Exempel</td><td><pre>DEGREES(PI( )/4) = 45.0</pre></td></tr><tr><td>Obs!</td><td><p>Den omvända funktionen, <code><a href="#RADIANS" class="xref">RADIANS</a></code>, tar en vinkel i grader och returnerar vinkeln i radianer.</p><p>Se även <code><a href="#PI" class="xref">PI</a>()</code>.</p></td></tr></tbody></table>

### DIV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DIV(integer1, integer2)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Returnerar heltalsdelen av en division, där <code>&lt;integer1&gt;</code> divideras med <code>&lt;integer2&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>DIV(11,2) = 5</pre></td></tr></tbody></table>

### EXP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>EXP(number)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar e upphöjt till givet <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>EXP(2) = 7.389<br>EXP(-[Growth Rate]*[Time])</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#LN" class="xref">LN</a></code>.</td></tr></tbody></table>

### FLOOR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FLOOR(number)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Avrundar ett nummer till närmaste <code>&lt;number&gt;</code> av samma eller lägre värde.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">FLOOR(7.9) = 7</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#CEILING" class="xref">CEILING</a></code> och <code><a href="#ROUND" class="xref">ROUND</a></code>.</td></tr><tr><td>Databasbegränsningar</td><td><p><code>FLOOR</code> är tillgängligt via följande kopplingar: Microsoft Excel, textfil, statistikfil, publicerade datakällor, Amazon EMR Hadoop Hive, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL&nbsp;Server, Salesforce och Spark&nbsp;SQL.</p></td></tr></tbody></table>

### HEXBINX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>HEXBINX(number, number)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Mappar en x-, y-koordinat till x-koordinaten för närmaste sexkantiga klass. Klasserna har sidolängd 1, så indata kan behöva skalas därefter.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">HEXBINX([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>Obs!</td><td><code>HEXBINX </code>och <code><a href="#HEXBINY" class="xref">HEXBINY</a></code> är grupperings- och plottningsfunktioner för sexkantiga klasser. Sexkantiga klasser är ett effektivt och elegant alternativ för visualisering av data på ett x/y-plan, som till exempel en karta. Eftersom klasserna är sexkantiga liknar varje klass en cirkel, vilket minimerar variationen i avstånd från datapunkten till mitten av klassen. Detta gör klustringen både mer korrekt och informativ.</td></tr></tbody></table>

### HEXBINY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>HEXBINY(number, number)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Mappar en x-, y-koordinat till y-koordinaten för närmaste sexkantiga klass. Klasserna har sidolängd 1, så indata kan behöva skalas därefter.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">HEXBINY([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#HEXBINX" class="xref">HEXBINX</a></code>.</td></tr></tbody></table>

### LN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LN(number)</code></td></tr><tr><td>Utdata</td><td><p>Nummer</p><p>Utdata är <code>Null</code> om argumentet är mindre än eller lika med noll.</p></td></tr><tr><td>Definition</td><td>Returnerar den naturliga logaritmen för ett <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">LN(50) = 3.912023005</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#EXP" class="xref">EXP</a></code> och <code><a href="#LOG" class="xref">LOG</a></code>.</td></tr></tbody></table>

### LOG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LOG(number, [base])</code><p>Om det valfria basargumentet inte finns, används bas 10.</p></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar logaritm för ett nummer för den givna basen.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">LOG(16,4) = 2</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#POWER" class="xref">POWER</a></code> <code><a href="#LN" class="xref">LN</a></code>.</td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAX(expression)</code> eller <code>MAX(expr1, expr2)</code></td></tr><tr><td>Utdata</td><td>Samma datatyp som argumentet, eller <code>NULL&nbsp;</code>om någon del av argumentet är null.</td></tr><tr><td>Definition</td><td><p>Returnerar det största värdet för de två argumenten, som måste vara av samma datatyp.</p><p><code>MAX</code> kan även tillämpas på ett enskilt fält som en aggregering.</p></td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>Obs!</td><td><p><b>För strängar</b></p><p><code>MAX</code> är vanligtvis det värde som kommer sist i alfabetisk ordning.</p><p class="note">För datakällor i databaser är strängvärdet <code>MAX</code> det högsta i den sorteringssekvens som definierats i databasen för den kolumnen.</p><p><b>För datum</b></p><p>För datum är <code>MAX</code> det senaste datumet. Om <code>MAX</code> är en aggregering kommer resultatet inte att ha någon datumhierarki. Om <code>MAX</code> är en jämförelse kommer resultatet att behålla datumhierarkin.</p><p><b>Som en aggregering</b></p><p><code>MAX(expression)</code> är en aggregerad funktion och returnerar ett enda aggregerat resultat. Detta visas som <code>AGG(expression)</code> i visualiseringen.</p><p><b>Som en jämförelse</b></p><p><code>MAX(expr1, expr2)</code> jämför de två värdena och returnerar ett värde på radnivå.</p><p>Se även <code><a href="#MIN" class="xref">MIN</a></code>.</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MIN(expression)</code> eller <code>MIN(expr1, expr2)</code></td></tr><tr><td>Utdata</td><td>Samma datatyp som argumentet, eller <code>NULL&nbsp;</code>om någon del av argumentet är null.</td></tr><tr><td>Definition</td><td><p>Returnerar det minsta värdet för de två argumenten, som måste vara av samma datatyp.</p><p><code>MIN </code>kan även tillämpas på ett enskilt fält som en aggregering.</p></td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>Obs!</td><td><p><b>För strängar</b></p><p><code>MIN</code> är vanligtvis det värde som kommer först i alfabetisk ordning.</p><p class="note">För datakällor i databaser är strängvärdet <code>MIN</code> det lägsta i den sorteringssekvens som definierats i databasen för den kolumnen.</p><p><b>För datum</b></p><p>För datum är <code>MIN</code> det tidigaste datumet. Om <code>MIN</code> är en aggregering kommer resultatet inte att ha någon datumhierarki. Om <code>MIN</code> är en jämförelse kommer resultatet att behålla datumhierarkin.</p><p><b>Som en aggregering</b></p><p><code>MIN(expression)</code> är en aggregerad funktion och returnerar ett enda aggregerat resultat. Detta visas som <code>AGG(expression)</code> i visualiseringen.</p><p><b>Som en jämförelse</b></p><p><code>MIN(expr1, expr2)</code> jämför de två värdena och returnerar ett värde på radnivå.</p><p>Se även <code><a href="#MAX" class="xref">MAX</a></code>.</p></td></tr></tbody></table>

### PI

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>PI()</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar den numeriska konstanten pi: 3,14159…</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">PI()&nbsp;= 3.14159</pre></td></tr><tr><td>Obs!</td><td>Användbar för trigonometriska funktioner som tar indata i radianer. Se även <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### POWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>POWER(number, power)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td><code>&lt;number&gt;</code> upphöjs till angiven <code>&lt;power&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">POWER(5,3) = 125<br>POWER([Temperature], 2)</pre></td></tr><tr><td>Obs!</td><td>Du kan även använda symbolen ^, som i <code>5^3 = POWER(5,3) = 125</code><p>Se även <code><a href="#EXP" class="xref">EXP</a></code>, <code><a href="#LOG" class="xref">LOG</a></code> och <code><a href="#SQUARE" class="xref">SQUARE</a></code>.</p></td></tr></tbody></table>

### RADIANS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>RADIANS(number)</code></td></tr><tr><td>Utdata</td><td>Nummer (vinkel i radianer)</td></tr><tr><td>Definition</td><td>Konverterar givet <code>&lt;number&gt;</code> från grader till radianer.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">RADIANS(180) = 3.14159</pre></td></tr><tr><td>Obs!</td><td>Den omvända funktionen, <code><a href="#DEGREES" class="xref">DEGREES</a></code>, tar en vinkel i radianer och returnerar vinkeln i grader.</td></tr></tbody></table>

### ROUND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ROUND(number, [decimals])</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td><p>Avrundar <code>&lt;number&gt;</code> till ett angivet antal siffror.</p><p>Det valfria <code>decimals</code>-argumentet anger hur många decimaler som ska inkluderas i slutresultatet. Om <code>decimals</code> utelämnas avrundas numret till närmaste heltal.</p></td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">ROUND(1/3, 2) = 0.33</pre></td></tr><tr><td>Obs!</td><td><p>Med vissa databaser, som SQL Server, kan du ange en negativ längd, där −1 avrundar nummer till tiotal, −2 avrundar till hundratal och så vidare. Detta gäller inte för alla databaser. Till exempel gäller det inte för Excel eller Access.</p><blockquote><p>[!TIP]</p><p><b>Tips:</b> Eftersom <code>ROUND</code> kan stöta på problem på grund av den underliggande flyttalsrepresentationen av tal – som 9,405 som avrundas till 9,40 – kan det vara bättre att <a href="https://help.tableau.com/current/pro/desktop/sv-se/formatting_specific_numbers.htm">formatera numret</a> till önskat antal decimaler istället för att avrunda det. Formatering av 9,405 till två decimaler ger det förväntade 9,41.</p></blockquote><p>Se även <code><a href="#CEILING" class="xref">CEILING</a></code> och <code><a href="#FLOOR" class="xref">FLOOR</a></code>.</p></td></tr></tbody></table>

### SIGN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SIGN(number)</code></td></tr><tr><td>Utdata</td><td>-1, 0 eller 1</td></tr><tr><td>Definition</td><td>Returnerar symbolen för ett <code>&lt;number&gt;</code>: Möjliga returvärden är -1 om numret är negativt, 0 om numret är noll och 1 om numret är positivt.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">SIGN(AVG(Profit)) = -1</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#ABS" class="xref">ABS</a></code>.</td></tr></tbody></table>

### SIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SIN(number)</code><p>Nummerargumentet är vinkeln i radianer.</p></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar sinus för en vinkel.</td></tr><tr><td>Exempel</td><td><pre>SIN(0) = 1.0<br>SIN(PI( )/4) = 0.707106781186548</pre></td></tr><tr><td>Obs!</td><td><p>Den omvända funktionen, <code><a href="#ASIN" class="xref">ASIN</a></code>, tar sinus som argument och returnerar vinkeln i radianer.</p><p>Se även <code><a href="#PI" class="xref">PI</a></code>. Om du vill konvertera en vinkel från grader till radianer använder du <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</p></td></tr></tbody></table>

### SQRT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SQRT(number)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar kvadratroten för ett <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">SQRT(25) = 5</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#SQUARE" class="xref">SQUARE</a></code>.</td></tr></tbody></table>

### SQUARE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SQUARE(number)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar kvadraten för ett <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">SQUARE(5) = 25</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#SQRT" class="xref">SQRT</a></code> och <code><a href="#POWER" class="xref">POWER</a></code>.</td></tr></tbody></table>

### TAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>TAN(number)</code><p>Nummerargumentet är vinkeln i radianer.</p></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar tangens för en vinkel.</td></tr><tr><td>Exempel</td><td><pre>TAN(PI ( )/4) = 1.0</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#ATAN2" class="xref">ATAN2</a></code>, <code><a href="#COT" class="xref">COT</a></code> och <code><a href="#PI" class="xref">PI</a></code>. Om du vill konvertera en vinkel från grader till radianer använder du <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### ZN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ZN(expression)</code></td></tr><tr><td>Utdata</td><td>Vad som helst eller 0</td></tr><tr><td>Definition</td><td><p>Returnerar <code>&lt;expression&gt;</code> om det inte är null. Annars returneras noll.</p><p>Använd den här funktionen för att ersätta null-värden med nollor.</p></td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">ZN(Grade) = 0</pre></td></tr><tr><td>Obs!</td><td>Det här är en mycket användbar funktion när du använder fält som kan innehålla null-värden i en beräkning. Att omge fältet med <code>ZN</code> kan förhindra fel orsakade av beräkning med null-värden.</td></tr></tbody></table>  

## Skapa en nummerfunktion

Följ stegen nedan för att lära dig hur du skapar en nummerfunktion.

1. I Tableau Desktop ansluter du till den sparade datakällan **Urval - Superstore**, som ingår i Tableau.
2. Navigera till ett arbetsblad och välj Analys > Skapa beräknat fält.
3. Gör följande i den beräkningsredigerare som visas:

- Namnge det beräknade fältet Minimiförsäljningstransaktion
- Ange följande formel:
    
    `MIN(Sales)`
- Klicka på OK när du är klar.

Den nya nummerberäkningen visas under **Mätvärden** i rutan **Data**. Precis som med de andra fälten kan du använda detta i en eller flera visualiseringar.

När Minimiförsäljning placeras på Text på kortet Markeringar i arbetsbladet ändras dess namn till **AGG(Minsta försäljning)**, vilket anger att det inte kan aggregeras ytterligare, eftersom det redan har aggregerats ner till den lägsta detaljnivån (det minsta försäljningsvärdet för alla poster).

Det här exemplet visar minimiförsäljningen per kategori.

![En tabell som visar kategorier och deras tillhörande värden.](/tableau/current/sv-se/public/desktop/sv-se/Img/number_function1.png)

När underkategorin tas med i vyn visas minimiförsäljningen för varje underkategori.

![En tabell som visar antalet artiklar inom olika kategorier och underkategorier.](/tableau/current/sv-se/public/desktop/sv-se/Img/number_function2.png)

## Se även

[Funktioner i Tableau](https://help.tableau.com/current/public/desktop/sv-se/functions.htm)

[Tableau-funktioner (i bokstavsordning)](https://help.tableau.com/current/public/desktop/sv-se/functions_all_alphabetical.htm)

[Tableau-funktioner (efter kategori)](https://help.tableau.com/current/public/desktop/sv-se/functions_all_categories.htm)

[Skriva beräkningar i Tableau](https://help.tableau.com/current/public/desktop/sv-se/functions_operators.htm)