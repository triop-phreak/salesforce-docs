---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c37287fdb9d5b315cda95fd4a3fcae4f02054f90742f63c5512664ff874913cb
title: Alla funktioner (i alfabetisk ordning)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/functions_all_alphabetical.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/functions_all_alphabetical.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d30ab99791c05f945842a0194823193c09f0b60b67db3cf26a1c8e8da4a1fbe
description: Reference of all Tableau calculation functions organized in alphabetical order.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau-funktioner (i bokstavsordning)

Tableau-funktionerna i denna referens är ordnade i bokstavsordning. Klicka på en bokstav för att hoppa till den platsen i listan. Du kan också använda Ctrl+F (Cmd-F på en Mac) för att öppna en sökruta och söka efter en specifik funktion.

[A](#A) [B](#B) [C](#C) [D](#D) [E](#E) [F](#F) [G](#G) [H](#H) [I](#I) [J](#J) [K](#K) [L](#L) [M](#M) [N](#N) [O](#O) [P](#P) [Q](#Q) [R](#R) [S](#S) [T](#T) [U](#U) [V](#V) [W](#W) [X](#X) [Y](#Y) [Z](#Z)

  

## A

### ABS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ABS(number)</code></td></tr><tr><td>Utdata</td><td>Nummer (positivt)</td></tr><tr><td>Definition</td><td>Returnerar det absoluta värdet för givet <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>ABS(-7) = 7<br>ABS([Budget Variance])</pre><p>I det andra exemplet returneras det absoluta värdet för alla nummer i fältet Budget Variance.</p></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#SIGN" class="xref">SIGN</a></code>.</td></tr></tbody></table>

### ACOS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ACOS(number)</code></td></tr><tr><td>Utdata</td><td>Nummer (vinkel i radianer)</td></tr><tr><td>Definition</td><td>Returnerar arcus cosinus (vinkeln) för givet <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>ACOS(-1) = 3.14159265358979</pre></td></tr><tr><td>Obs!</td><td>Den omvända funktionen, <code><a href="#COS" class="xref">COS</a></code>, tar vinkeln i radianer som argument och returnerar cosinus.</td></tr></tbody></table>

### AND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>&lt;expr1&gt; AND &lt;expr2&gt;</code></td></tr><tr><td>Definition</td><td>Utför en logisk konjunktion av två uttryck. (Om båda sidor är sanna returnerar det logiska testet sant.)</td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Exempel</td><td><pre>IF [Season] = "Spring" AND "[Season] = "Fall" <br>THEN "It's the apocalypse and footwear doesn't matter" <br>END</pre><p><i>”Om både (Season = Spring) och (Season = Fall) är sanna samtidigt returneras It's the apocalypse and footwear doesn't matter.”</i></p></td></tr><tr><td>Obs!</td><td><p>Används ofta med <a href="#IF" class="xref">IF</a> och <a href="#IIF" class="xref">IIF</a>. Se även <a href="#NOT" class="xref">NOT</a> och <a href="#OR" class="xref">OR</a>.</p><p>Om båda uttrycken är <code>TRUE</code> (d.v.s. inte <code>FALSE</code> eller <code>NULL</code>) är resultatet <code>TRUE</code>. Om något av uttrycken är <code>NULL</code> är resultatet <code>NULL</code>. I alla andra fall är resultatet <code>FALSE</code>.</p><p>Om du skapar en beräkning där resultatet av en <code>AND</code>-jämförelse visas på ett arbetsblad visar Tableau <code>TRUE</code> och <code>FALSE</code>. Om du vill ändra detta använder du området Formatera i formatdialogrutan.</p><p class="note"><b>Obs!</b> Med <code>AND</code>-operatorn används <i>kortslutningsutvärdering</i>. Detta innebär att om det första uttrycket bedöms vara <code>FALSE</code>, så utvärderas inte det andra uttrycket alls. Detta kan vara till hjälp om det andra uttrycket resulterar i ett fel när det första uttrycket är <code>FALSE</code>, eftersom det andra uttrycket i det här fallet aldrig utvärderas.</p></td></tr></tbody></table>

### AREA

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>AREA(Spatial Polygon, 'units')</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar den totala ytan för en <code>&lt;spatial polygon&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">AREA([Geometry], 'feet')</pre></td></tr><tr><td>Obs!</td><td><p>Enhetsnamn som stöds (måste stå inom citattecken i beräkningen, t.ex. <code>'miles'</code>):</p><ul><li><i>meter</i>: meter, m</li><li><i>kilometer</i>: kilometer, km</li><li><i>miles</i>: miles, mi</li><li><i>fot</i>: fot</li></ul><p></p></td></tr></tbody></table>

### ASCII

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ASCII(string)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar ASCII-koden för det första tecknet i en <code>&lt;string&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>ASCII('A') = 65</pre></td></tr><tr><td>Obs!</td><td>Det här är den omvända funktionen till <code>CHAR</code>-funktionen.</td></tr></tbody></table>

### ASIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ASIN(number)</code></td></tr><tr><td>Utdata</td><td>Nummer (vinkel i radianer)</td></tr><tr><td>Definition</td><td>Returnerar arcus sinus (vinkeln) för givet <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>ASIN(1) = 1.5707963267949</pre></td></tr><tr><td>Obs!</td><td>Den omvända funktionen, <code><a href="#SIN" class="xref">SIN</a></code>, tar vinkeln i radianer som argument och returnerar sinus.</td></tr></tbody></table>

### ATAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ATAN(number)</code></td></tr><tr><td>Utdata</td><td>Nummer (vinkel i radianer)</td></tr><tr><td>Definition</td><td>Returnerar arcus tangens (vinkeln) för givet <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>ATAN(180) = 1.5652408283942</pre></td></tr><tr><td>Obs!</td><td><p>Den omvända funktionen, <code>TAN</code>, tar vinkeln i radianer som argument och returnerar tangensen.</p><p>Se även <code><a href="#ATAN2" class="xref">ATAN2</a></code> och <code><a href="#COT" class="xref">COT</a></code>.</p></td></tr></tbody></table>

### ATAN2

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ATAN2(y number, x number)</code></td></tr><tr><td>Utdata</td><td>Nummer (vinkel i radianer)</td></tr><tr><td>Definition</td><td>Returnerar arcus tangens (vinkel) mellan två tal (<code>&lt;y number&gt;</code> och <code>&lt;x number&gt;</code>). Resultatet är i radianer.</td></tr><tr><td>Exempel</td><td><pre>ATAN2(2, 1) = 1.10714871779409</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> och <code><a href="#COT" class="xref">COT</a></code>.</td></tr></tbody></table>

### ATTR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ATTR(expression)</code></td></tr><tr><td>Definition</td><td>Returnerar värdet för <code>&lt;expression&gt;</code> om det har ett enda värde för alla rader. Returnerar i annat fall en asterisk. Null-värden ignoreras.</td></tr></tbody></table>

### AVG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>AVG(expression)</code></td></tr><tr><td>Definition</td><td>Returnerar genomsnittet för alla värden i <code>&lt;expression&gt;</code>. Null-värden ignoreras.</td></tr><tr><td>Obs!</td><td><code>AVG</code> kan endast användas med numeriska fält.</td></tr></tbody></table>

[Överst på sidan](#top)

## B

### BUFFER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>BUFFER(Spatial Point, distance, 'units')</code></td></tr><tr><td>Utdata</td><td>Geometri</td></tr><tr><td>Definition</td><td>Returnerar en polygonform centrerad över en <code>&lt;spatial point&gt;</code>, med en radie som bestäms av värdena på <code>&lt;distance&gt;</code> och <code>&lt;unit&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>BUFFER([Spatial Point Geometry], 25, 'mi')</pre><pre>BUFFER(MAKEPOINT(47.59, -122.32), 3, 'km')</pre></td></tr><tr><td>Obs!</td><td><p>Enhetsnamn som stöds (måste stå inom citattecken i beräkningen, t.ex. <code>'miles'</code>):</p><ul><li><i>meter</i>: meter, m</li><li><i>kilometer</i>: kilometer, km</li><li><i>miles</i>: miles, mi</li><li><i>fot</i>: fot</li></ul></td></tr></tbody></table>

[Överst på sidan](#top)

## C

### CASE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code><b>CASE</b> &lt;expression&gt; 
							<br>WHEN &lt;value1&gt; THEN &lt;then1&gt; 
							<br>WHEN &lt;value2&gt; THEN &lt;then2&gt; 
							<br>...
						<br>[ELSE &lt;default&gt;]<br>END</code></td></tr><tr><td>Utdata</td><td>Beror på datatypen för <code>&lt;then&gt;</code>-värdena.</td></tr><tr><td>Definition</td><td><p>Utvärderar <code>expression</code> och jämför det med de angivna alternativen (<code>&lt;value1&gt;</code>, <code>&lt;value2&gt;</code> o.s.v.). När ett <code>value</code> som stämmer överens med uttrycket påträffas returnerar CASE motsvarande <code>return</code>. Om inga matchningar hittas returneras det (valfria) standardvärdet. Om det inte finns något standardvärde och inga värden stämmer överens returneras null.</p></td></tr><tr><td>Exempel</td><td><pre><code><b>CASE</b> [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br>END</code></pre><p><i>”Titta på fältet Season. Om värdet är Summer returneras Sandals. Om värdet är Winter returneras Boots. Om inget av alternativen i beräkningen matchar det som finns i fältet Season returneras Sneakers.”</i></p></td></tr><tr><td>Obs!</td><td><p>Se även <a href="#IF" class="xref">IF</a> och <a href="#IIF" class="xref">IIF</a>.</p><p>Används med <a href="#WHEN" class="xref">WHEN</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> och <a href="#END" class="xref">END</a>.</p><blockquote><p>[!TIP]</p><p><b>Tips</b>: Många gånger kan du använda en grupp för att få samma resultat som en komplicerad CASE-funktion eller använda CASE för att ersätta den inbyggda grupperingsfunktionen, som i föregående exempel. Det kan vara en bra idé att testa vilket som fungerar bäst i ditt fall.</p></blockquote></td></tr></tbody></table>

### CEILING

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CEILING(number)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Avrundar ett <code>&lt;number&gt;</code> till närmaste heltal av samma eller högre värde.</td></tr><tr><td>Exempel</td><td><pre>CEILING(2.1) = 3</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#FLOOR" class="xref">FLOOR</a></code> och <code><a href="#ROUND" class="xref">ROUND</a></code>.</td></tr><tr><td>Databasbegränsningar</td><td><p><code>CEILING</code> är tillgängligt via följande kopplingar: Microsoft Excel, textfil, statistikfil, publicerade datakällor, Amazon EMR&nbsp;Hadoop Hive, Amazon Redshift, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL&nbsp;Server, Salesforce och Spark SQL.</p></td></tr></tbody></table>

### CHAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CHAR(number)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar det tecken som kodats med ASCII-koden <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>CHAR(65) = 'A'</pre></td></tr><tr><td>Obs!</td><td>Det här är den omvända funktionen till <code>ASCII</code>-funktionen.</td></tr></tbody></table>

### COLLECT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COLLECT(spatial)</code></td></tr><tr><td>Definition</td><td>En aggregerad beräkning som kombinerar värdena i argumentfältet. Null-värden ignoreras.</td></tr><tr><td>Obs!</td><td><code>COLLECT</code> kan endast användas med spatiala fält.</td></tr></tbody></table>

### CONTAINS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CONTAINS(string, substring)</code></td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Definition</td><td>Returnerar sant om den givna <code>&lt;string&gt;</code> innehåller den angivna <code>&lt;substring&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>CONTAINS("Calculation", "alcu") = true</pre></td></tr><tr><td>Obs!</td><td>Läs mer om den <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_logical.htm" target="_blank">logiska funktionen</a> <code>IN</code> och om reguljära uttryck som stöds i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</td></tr></tbody></table>

### CORR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CORR(expression1, expression2)</code></td></tr><tr><td>Utdata</td><td>Nummer från -1 till 1</td></tr><tr><td>Definition</td><td>Returnerar Pearson-korrelationskoefficient för två uttryck.</td></tr><tr><td>Exempel</td><td><pre>example</pre></td></tr><tr><td>Obs!</td><td><p>Pearson-korrelationen mäter den linjära relationen mellan två variabler. Resultat sträcker sig från -1 till och med +1, där 1 betyder en exakt positiv linjär relation, 0 betyder att det inte finns någon linjär relation mellan variansen och -1 är en exakt negativ relation.</p><p>Kvadratroten av ett CORR-resultat motsvarar R-kvadratvärdet för en modell med linjär trendlinje. Mer information finns i <a href="https://help.tableau.com/current/pro/desktop/sv-se/trendlines_add.htm#Terms" target="_blank">Termer för trendlinjemodeller</a>.</p><p><b>Användning med LOD-uttryck på tabellnivå:</b></p><p>Du kan använda CORR för att visualisera korrelation i ett uppdelat punktdiagram med hjälp av ett <a href="https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_lod.htm#Table" target="_blank">LOD-uttryck på tabellnivå</a>. Till exempel:</p><pre>{CORR(Sales, Profit)}</pre><p>Med ett LOD-uttryck körs korrelationen på alla rader. Om du använder en formel som <code>CORR(Sales, Profit)</code> (utan de omgivande parenteserna för att göra det till ett LOD-uttryck), visar vyn korrelationen för varje enskild punkt i punktdiagrammet med alla de andra punkterna, som är odefinierad.</p></td></tr><tr><td>Databasbegränsningar</td><td><p><code>CORR</code> är tillgängligt med följande datakällor: Tableau-dataextrakt, Cloudera Hive, EXASolution, Firebird (version 3.0 och senare), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata och Vertica.</p><p>För andra datakällor bör du överväga att antingen extrahera data eller använda <code>WINDOW_CORR</code>. Se <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm" target="_blank">Funktioner för tabellberäkning</a>.</p></td></tr></tbody></table>

### COS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COS(number)</code><p>Nummerargumentet är vinkeln i radianer.</p></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar cosinus för en vinkel.</td></tr><tr><td>Exempel</td><td><pre>COS(PI( ) /4) = 0.707106781186548</pre></td></tr><tr><td>Obs!</td><td><p>Den omvända funktionen, <code><a href="#ACOS" class="xref">ACOS</a></code>, tar cosinus som argument och returnerar vinkeln i radianer.</p><p>Se även <code><a href="#PI" class="xref">PI</a></code>.</p></td></tr></tbody></table>

### COT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COT(number)</code><p>Nummerargumentet är vinkeln i radianer.</p></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar cotangens för en vinkel.</td></tr><tr><td>Exempel</td><td><pre>COT(PI( ) /4) = 1</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> och <code><a href="#PI" class="xref">PI</a></code>.</td></tr></tbody></table>

### COUNT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COUNT(expression)</code></td></tr><tr><td>Definition</td><td>Returnerar antalet poster. Null-värden räknas inte.</td></tr></tbody></table>

### COUNTD

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COUNTD(expression)</code></td></tr><tr><td>Definition</td><td>Returnerar antalet distinkta poster i en grupp. Null-värden räknas inte.</td></tr></tbody></table>

### COVAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COVAR(expression1, expression2)</code></td></tr><tr><td>Definition</td><td>Returnerar <i>urvalskovariansen</i> för två uttryck.</td></tr><tr><td>Obs!</td><td><p>Kovarians kvantifierar hur två variabler ändras tillsammans. En positiv kovarians indikerar att variablerna tenderar att röra sig i samma riktning, som när större värden i en variabel tenderar att motsvara större värden i den andra variabeln. <i>Urvalskovariansen</i> använder antalet icke-null-datapunkter n – 1 för att normalisera kovariansberäkningen, snarare än n, som används av populationskovariansen (tillgänglig med <code>COVARP</code>-funktionen). Urvalskovarians är rätt val när data är ett slumpmässigt urval som används för att uppskatta kovariansen för en större population.</p><p>Om <code>&lt;expression1&gt;</code> och <code>&lt;expression2&gt;</code> är samma, till exempel <code>COVAR([profit], [profit])</code>, returnerar <code>COVAR</code> ett värde som indikerar hur brett värdena distribueras.</p><p>Värdet för <code>COVAR(X, X)</code> motsvarar värdet för <code>VAR(X)</code> och även värdet för <code>STDEV(X)^2</code>.</p></td></tr><tr><td>Databasbegränsningar</td><td><p><code>COVAR</code> är tillgängligt med följande datakällor: Tableau-dataextrakt, Cloudera Hive, EXASolution, Firebird (version 3.0 och senare), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata och Vertica.</p><p>För andra datakällor bör du överväga att antingen extrahera data eller använda <code>WINDOW_COVAR</code>. Se <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm" target="_blank">Funktioner för tabellberäkning</a>.</p></td></tr></tbody></table>

### COVARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COVARP(expression 1, expression2)</code></td></tr><tr><td>Definition</td><td>Returnerar <i>populationskovariansen</i> för två uttryck.</td></tr><tr><td>Obs!</td><td><p>Kovarians kvantifierar hur två variabler ändras tillsammans. En positiv kovarians indikerar att variablerna tenderar att röra sig i samma riktning, som när större värden i en variabel tenderar att motsvara större värden i den andra variabeln. <i>Populationskovariansen</i> är urvalskovariansen multiplicerad med (n-1)/n, där n är det totala antalet icke-null-datapunkter. Populationskovarians är rätt val när det finns data tillgängliga för alla frågor av intresse, till skillnad från när det endast finns en slumpmässig delmängd, i vilket fall urvalskovarians (med <code>COVAR</code>-funktionen) är rätt val.</p><p>Om <code>&lt;expression1&gt;</code> och <code>&lt;expression2&gt;</code> är samma, till exempel <code>COVARP([profit], [profit])</code>, returnerar <code>COVARP</code> ett värde som indikerar hur brett värdena distribueras. Obs! Värdet för <code>COVARP(X, X)</code> motsvarar värdet för <code>VARP(X)</code> och även värdet för <code>STDEVP(X)^2</code>.</p></td></tr><tr><td>Databasbegränsningar</td><td><p><code>COVARP</code> är tillgängligt med följande datakällor: Tableau-dataextrakt, Cloudera Hive, EXASolution, Firebird (version 3.0 och senare), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata och Vertica</p><p>För andra datakällor bör du överväga att antingen extrahera data eller använda <code>WINDOW_COVAR</code>. Se <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm" target="_blank">Funktioner för tabellberäkning</a>.</p></td></tr></tbody></table>

[Överst på sidan](#top)

## D

### DATE

Typkonverteringsfunktion som ändrar stränguttryck och numeriska uttryck till datum, så länge de har ett igenkännbart format.

<table class="table--plain"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATE(expression)</code></td></tr><tr><td>Utdata</td><td>Datum</td></tr><tr><td>Definition</td><td>Returnerar ett datum givet ett nummer, en sträng eller ett <code>&lt;expression&gt;</code> för datum.</td></tr><tr><td>Exempel</td><td><pre>DATE([Employee Start Date])</pre><pre>DATE("September 22, 2018") </pre><pre>DATE("9/22/2018")</pre><pre>DATE(#2018-09-22 14:52#)</pre></td></tr><tr><td>Obs!</td><td><p>Till skillnad från <code><a href="#DATEPARSE" class="xref">DATEPARSE</a></code> behöver du inte ange något mönster, eftersom <code>DATE</code> automatiskt identifierar många standarddatumformat. Om <code>DATE</code> emellertid inte kan identifiera inmatningen kan du prova med <code>DATEPARSE</code> och ange formatet.</p><p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code> är en annan liknande funktion, men <code>MAKEDATE</code> kräver inmatning av numeriska värden för år, månad och dag.</p></td></tr></tbody></table>

### DATEADD

Lägger till ett specificerat antal datumdelar (månader, dagar osv.) till startdatumet.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATEADD(date_part, interval, date)</code></td></tr><tr><td>Utdata</td><td>Datum</td></tr><tr><td>Definition</td><td>Returnerar det angivna datumet med det angivna nummer<code>&lt;interval&gt;</code> tillagt i den angivna <code>&lt;date_part</code> för det datumet. Till exempel läggs tre månader eller 12&nbsp;dagar till i ett startdatum.</td></tr><tr><td>Exempel</td><td><p>Förskjuta alla förfallodatum med en vecka</p><pre>DATEADD('week', 1, [due date])</pre><p>Lägga till 280 dagar till datumet 20 februari 2021</p><pre>DATEADD('day', 280, #2/20/21#) = #November 27, 2021#</pre></td></tr><tr><td>Obs!</td><td>Stödjer ISO 8601-datum.</td></tr></tbody></table>

### DATEDIFF

Returnerar antalet datumdelar (veckor, år osv.) mellan två datum.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATEDIFF(date_part, date1, date2, [start_of_week])</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Returnerar skillnaden mellan <code>date1</code> och <code>date2</code> uttryckt i enheter av <code>date_part</code>. Till exempel kan du subtrahera datumen då någon blev medlem i och gick ur ett band för att se hur länge de var med i bandet.</td></tr><tr><td>Exempel</td><td><p>Antal dagar mellan 25 mars 1986 och 20 februari 2021</p><pre>DATEDIFF('day', #3/25/1986#, #2/20/2021#) = 12,751</pre><p>Hur många månader någon var i ett band</p><pre>DATEDIFF('month', [date joined band], [date left band])</pre></td></tr><tr><td>Obs!</td><td>Stödjer ISO 8601-datum.</td></tr></tbody></table>

### DATENAME

Returnerar namnet på det angivna datumet som en diskret sträng.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATENAME(date_part, date, [start_of_week])</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar <code>&lt;date_part&gt;</code> av datumet som en sträng.</td></tr><tr><td>Exempel</td><td><pre>DATENAME('year', #3/25/1986#) = "1986"</pre><pre>DATENAME('month', #1986-03-25#) = "March"</pre></td></tr><tr><td>Obs!</td><td><p>Stödjer ISO 8601-datum.</p><p>En mycket likartad beräkning är <a href="#DATEPART" class="xref">DATEPART</a>, som returnerar värdet för den angivna datumdelen som ett kontinuerligt heltal. <code>DATEPART</code> kan vara snabbare eftersom det är en numerisk åtgärd.</p><p>Genom att ändra attributen för beräkningens resultat (dimension eller mätvärde, kontinuerligt eller diskret) och datumformateringen kan resultaten för <code>DATEPART</code> och <code>DATENAME</code> formateras så att de är identiska.</p><p>En omvänd funktion är <code><a href="#DATEPARSE" class="xref">DATEPARSE</a></code>, som tar ett strängvärde och formaterar det som ett datum.</p></td></tr></tbody></table>

### DATEPARSE

Returnerar specifikt formaterade strängar som datum.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATEPARSE(date_format, date_string)</code></td></tr><tr><td>Utdata</td><td>Datum</td></tr><tr><td>Definition</td><td>Argumentet <code>&lt;date_format&gt;</code> beskriver hur fältet <code>&lt;date_string&gt;</code> är ordnat. På grund av de många olika sätt som strängfält kan sorteras måste <code>&lt;date_format&gt;</code> matcha exakt. En fullständig förklaring finns i <a href="https://help.tableau.com/current/pro/desktop/sv-se/data_dateparse.htm" target="_blank">Konvertera ett fält till ett datumfält</a>.</td></tr><tr><td>Exempel</td><td><pre>DATEPARSE('yyyy-MM-dd', "1986-03-25") = #March 25, 1986#</pre></td></tr><tr><td>Obs!</td><td><p><code><a href="#DATE" class="xref">DATE</a></code> är en liknande funktion som automatiskt identifierar många standarddatumformat. <code>DATEPARSE</code> kan vara ett bättre alternativ om <code>DATE</code> inte kan identifiera inmatningsmönstret.</p><p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code> är en annan liknande funktion, men <code>MAKEDATE</code> kräver inmatning av numeriska värden för år, månad och dag.</p><p>Omvända funktioner, som delar upp datum och returnerar värdet av deras delar, är <code><a href="#DATEPART" class="xref">DATEPART</a></code> (heltalsutdata) och <code><a href="#DATENAME" class="xref">DATENAME</a></code> (strängutdata).</p></td></tr><tr><td>Databasbegränsningar</td><td><p><code>DATEPARSE</code> är tillgängligt via följande kopplingar:&nbsp;icke föråldrade versioner av Excel- och textfilskopplingar, Amazon EMR Hadoop Hive, Cloudera Hadoop, Google Kalkylark, Hortonworks Hadoop Hive, MapR Hadoop Hive, MySQL, Oracle, PostgreSQL och Tableau-extrakt. Vissa format kanske inte är tillgängliga för alla kopplingar.</p><p><code>DATEPARSE</code> stöds inte av Hive-varianter. Endast Denodo, Drill och Snowflake stöds.</p></td></tr></tbody></table>

### DATEPART

Returnerar namnet på det angivna datumet som ett heltal.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATEPART(date_part, date, [start_of_week])</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Returnerar <code>&lt;date_part&gt;</code> för ett datum som ett heltal.</td></tr><tr><td>Exempel</td><td><pre>DATEPART('year', #1986-03-25#) = 1986</pre><pre>DATEPART('month', #1986-03-25#) = 3</pre></td></tr><tr><td>Obs!</td><td><p>Stödjer ISO 8601-datum.</p><p>En mycket likartad beräkning är <code><a href="#DATENAME" class="xref">DATENAME</a></code>, som returnerar namnet på den angivna datumdelen som en diskret sträng. <code>DATEPART</code> kan vara snabbare eftersom det är en numerisk åtgärd. Genom att ändra attributen för fältet (dimension eller mätvärde, kontinuerligt eller diskret) och datumformateringen kan resultaten för <code>DATEPART</code> och <code>DATENAME</code> formateras så att de är identiska.</p><p>En omvänd funktion är <code><a href="#DATEPARSE" class="xref">DATEPARSE</a></code>, som tar ett strängvärde och formaterar det som ett datum.</p></td></tr></tbody></table>

### DATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATETIME(expression)</code></td></tr><tr><td>Utdata</td><td>Datum/tid</td></tr><tr><td>Definition</td><td>När ett nummer, en sträng eller ett datumuttryck anges returernas datum/tid.</td></tr><tr><td>Exempel</td><td><pre>DATETIME("April 15, 2005 07:59:00") = April 15, 2005 07:59:00</pre></td></tr></tbody></table>

### DATETRUNC

Den här funktionen kan ses som datumavrundning. Den tar ett specifikt datum och returnerar en version av datumet med önskad specificitet. Eftersom varje datum måste ha ett värde för dag, månad, kvartal och år ställer `DATETRUNC` in värdena som det lägsta värdet för varje datumdel fram till den angivna datumdelen. Se exemplet för mer information.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATETRUNC(date_part, date, [start_of_week])</code></td></tr><tr><td>Utdata</td><td>Datum</td></tr><tr><td>Definition</td><td>Trunkerar <code>&lt;date&gt;</code> till den noggrannhet som anges av <code>&lt;date_part&gt;</code>. Den här funktionen returnerar ett nytt datum. När du till exempel trunkerar ett datum som är i mitten av månaden på månadsnivå returnerar den här funktionen den första dagen i månaden.</td></tr><tr><td>Exempel</td><td><pre>DATETRUNC('day', #9/22/2018#) = #9/22/2018#</pre><pre>DATETRUNC('iso-week', #9/22/2018#) = #9/17/2018#</pre><p>(måndagen i veckan som innehåller 9/22/2018)</p><pre>DATETRUNC(quarter, #9/22/2018#) = #7/1/2018# </pre><p>(den första dagen i kvartalet som innehåller 9/22/2018)</p><p class="note">Obs! För vecka och ISO-vecka kommer <code>start_of_week</code> in i bilden. ISO-veckor börjar alltid med måndag. För språkzonen för detta exempel innebär en ospecificerad <code>start_of_week</code> att veckan börjar med söndag.</p></td></tr><tr><td>Obs!</td><td><p>Stödjer ISO 8601-datum.</p><p>Använd inte <code>DATETRUNC</code> för att till exempel sluta visa tiden för ett datum- och tidsfält i en visualisering. Om du vill trunkera <i>visningen</i> av ett datum istället för att avrunda dess exakthet <a href="https://help.tableau.com/current/pro/desktop/sv-se/dates_custom_date_formats.htm" target="_blank">justerar du formateringen</a>.</p><p>Till exempel skulle <code>DATETRUNC('day', #5/17/2022 3:12:48 PM#)</code>, om det formaterats till att visa sekunder i visualiseringen, visas som <code>5/17/2022 12:00:00 AM</code>.</p></td></tr></tbody></table>

### DAY

Returnerar dagen i månaden (1–31) som ett heltal.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DAY(date)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Returnerar dagen för givet <code>&lt;date&gt;</code> som ett heltal.</td></tr><tr><td>Exempel</td><td><pre>Day(#September 22, 2018#) = 22</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">Kvartal</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> och ISO-motsvarigheterna</td></tr></tbody></table>

### DEGREES

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DEGREES(number)</code><p>Nummerargumentet är vinkeln i radianer.</p></td></tr><tr><td>Utdata</td><td>Nummer (grader)</td></tr><tr><td>Definition</td><td>Konverterar en vinkel i radianer till grader.</td></tr><tr><td>Exempel</td><td><pre>DEGREES(PI( )/4) = 45.0</pre></td></tr><tr><td>Obs!</td><td><p>Den omvända funktionen, <code><a href="#RADIANS" class="xref">RADIANS</a></code>, tar en vinkel i grader och returnerar vinkeln i radianer.</p><p>Se även <code><a href="#PI" class="xref">PI</a>()</code>.</p></td></tr></tbody></table>

### DISTANCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DISTANCE(&lt;SpatialPoint1&gt;, &lt;SpatialPoint2&gt;, 'units')</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar avståndet mellan två punkter i angiva <code>units</code>.</td></tr><tr><td>Exempel</td><td><pre>DISTANCE([Origin Point],[Destination Point], 'km')</pre></td></tr><tr><td>Obs!</td><td><p>Enhetsnamn som stöds (måste stå inom citattecken i beräkningen):</p><ul><li><i>meter</i>: meter, m</li><li><i>kilometer</i>: kilometer, km</li><li><i>miles</i>: miles, mi</li><li><i>fot</i>: fot</li></ul></td></tr><tr><td>Databasbegränsningar</td><td>Den här funktionen kan endast skapas med en liveanslutning, men fortsätter att fungera om datakällan konverteras till ett extrakt.</td></tr></tbody></table>

### DIV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DIV(integer1, integer2)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Returnerar heltalsdelen av en division, där <code>&lt;integer1&gt;</code> divideras med <code>&lt;integer2&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>DIV(11,2) = 5</pre></td></tr></tbody></table>

### DOMAIN

`DOMAIN(string_url)`

Stöds endast vid anslutning till Google BigQuery. Du hittar mer information i [Fler funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm).

[Överst på sidan](#top)

## E

### ELSE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CASE &lt;expression&gt; 
							<br>WHEN &lt;value1&gt; THEN &lt;then1&gt; 
							<br>WHEN &lt;value2&gt; THEN &lt;then2&gt; 
							<br>...
						<br>[<b>ELSE</b> &lt;default&gt;]<br>END</code></td></tr><tr><td>Definition</td><td>En valfri del av ett <code>IF</code>- eller <code>CASE</code>-uttryck som används för att ange ett standardvärde som returneras om inga av de testade uttrycken är sanna.</td></tr><tr><td>Exempel</td><td><pre>IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br><b>ELSE</b>&nbsp;'Sneakers'&nbsp;<br>END</pre><pre>CASE [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br><b>ELSE</b> 'Sneakers' <br>END</pre></td></tr><tr><td>Obs!</td><td><p>Används med <a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a> och <a href="#END" class="xref">END</a></p><p><code>ELSE</code> är valfritt med <code>CASE</code> och <code>IF</code>. I en beräkning där <code>ELSE</code> inte anges, och om inga av <code>&lt;test&gt;</code> är sanna, returnerar den övergripande beräkningen null.</p><p><code>ELSE</code> kräver inte ett villkor (t.ex. <code>[Season] = "Winter"</code>) och kan ses som en form av hantering av null-värden.</p></td></tr></tbody></table>

### ELSEIF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>[<b>ELSEIF</b> &lt;test2&gt; THEN &lt;then2&gt;]</code></td></tr><tr><td>Definition</td><td>En valfri del av ett <code>IF</code>-uttryck som används för att ange ytterligare villkor utöver den ursprungliga IF-satsen.</td></tr><tr><td>Exempel</td><td><pre>IF [Season] = "Summer" THEN 'Sandals' <br><b>ELSEIF</b> [Season] = "Winter" THEN 'Boots' <br><b>ELSEIF</b> [Season] = "Spring" THEN 'Sneakers' <br><b>ELSEIF</b> [Season] = "Autumn" THEN 'Sneakers'<br>ELSE 'Bare feet' <br>END</pre></td></tr><tr><td>Obs!</td><td><p>Används med <a href="#IF" class="xref">IF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> och <a href="#END" class="xref">END</a></p><p><code>ELSEIF</code> kan ses som ytterligare <code>IF</code>-satser. <code>ELSEIF</code> är valfritt och kan upprepas flera gånger.</p><p>Till skillnad från <code>ELSE</code> kräver <code>ELSEIF</code> ett villkor (t.ex. <code>[Season] = "Winter"</code>).</p></td></tr></tbody></table>

### END

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Definition</td><td>Används för att stänga ett <code>IF</code>- eller <code>CASE</code>-uttryck.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br><b>END</b></pre><p><i>”Om Season = Summer returneras Sandals. Om inte, titta på nästa uttryck. Om Season = Winter returneras Boots. Om inget av uttrycken är sant returneras Sneakers.”</i></p><pre>CASE [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br><b>END</b></pre><p><i>”Titta på fältet Season. Om värdet är Summer returneras Sandals. Om värdet är Winter returneras Boots. Om inget av alternativen i beräkningen matchar det som finns i fältet Season returneras Sneakers.”</i></p></td></tr><tr><td>Obs!</td><td><p>Används med <a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a> och <a href="#ELSE" class="xref">ELSE</a>.</p></td></tr></tbody></table>

### ENDSWITH

### ENDSWITH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ENDSWITH(string, substring)</code></td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Definition</td><td>Returnerar sant om den givna <code>&lt;string&gt;</code> slutar med den angivna <code>&lt;substring&gt;</code>. Efterföljande blanksteg ignoreras.</td></tr><tr><td>Exempel</td><td><pre>ENDSWITH("Tableau", "leau") = true</pre></td></tr><tr><td>Obs!</td><td>Läs mer om reguljära uttryck som stöds i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</td></tr></tbody></table>

### EXCLUDE

Du hittar mer information i [LOD-uttryck (detaljnivå)](https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_lod.htm).

### EXP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>EXP(number)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar e upphöjt till givet <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>EXP(2) = 7.389<br>EXP(-[Growth Rate]*[Time])</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#LN" class="xref">LN</a></code>.</td></tr></tbody></table>

[Överst på sidan](#top)

## F

### FIND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FIND(string, substring, [start])</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td><p>Returnerar indexpositionen för <code>&lt;substring&gt;</code> i <code>&lt;string&gt;</code> eller 0 om understrängen inte hittas. Det första tecknet i strängen är position 1.</p><p>Om det valfria numeriska argumentet <code>start</code> läggs till ignorerar funktionen alla instanser av understrängen som visas före startpositionen.</p></td></tr><tr><td>Exempel</td><td><pre>FIND("Calculation", "alcu") = 2</pre><pre>FIND("Calculation", "Computer") = 0</pre><pre>FIND("Ca<b>l</b>culation", "a", <b>3</b>) = 7</pre><pre>FIND("C<b>a</b>lculation", "a", <b>2</b>) = 2</pre><pre>FIND("Calcula<b>t</b>ion", "a", <b>8</b>) = 0</pre></td></tr><tr><td>Obs!</td><td>Läs mer om reguljära uttryck som stöds i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</td></tr></tbody></table>

### FINDNTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FINDNTH(string, substring, occurrence)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar positionen för den n:e förekomsten av <code>&lt;substring&gt;</code> i den angivna <code>&lt;string&gt;</code>, där n definieras av argumentet <code>&lt;occurence&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>FINDNTH("Calculation", "a", 2) = 7</pre></td></tr><tr><td>Obs!</td><td><p><code>FINDNTH</code> är inte tillgängligt för alla datakällor.</p><p>Läs mer om reguljära uttryck som stöds i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</p></td></tr></tbody></table>

### FIRST

`FIRST()`

Mer information finns i [Funktioner för tabellberäkning](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm).

### FIXED

Du hittar mer information i [LOD-uttryck (detaljnivå)](https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_lod.htm).

### FLOAT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FLOAT(expression)</code></td></tr><tr><td>Utdata</td><td>Flyttalsvärde (decimalt)</td></tr><tr><td>Definition</td><td>Sänder argumentet som ett flyttalsnummer.</td></tr><tr><td>Exempel</td><td><pre>FLOAT(3) = 3.000</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#INT" class="xref">INT</a></code>, som returnerar ett heltal.</td></tr></tbody></table>

### FLOOR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FLOOR(number)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Avrundar ett <code>&lt;number&gt;</code> till närmaste heltal av samma eller mindre värde.</td></tr><tr><td>Exempel</td><td><pre>FLOOR(7.9) = 7</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#CEILING" class="xref">CEILING</a></code> och <code><a href="#ROUND" class="xref">ROUND</a></code>.</td></tr><tr><td>Databasbegränsningar</td><td><p><code>FLOOR</code> är tillgängligt via följande kopplingar: Microsoft Excel, textfil, statistikfil, publicerade datakällor, Amazon EMR&nbsp;Hadoop Hive, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL&nbsp;Server, Salesforce och Spark SQL.</p></td></tr></tbody></table>

### FULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FULLNAME( )</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td><p>Returnerar det fullständiga namnet på den aktuella användaren.</p></td></tr><tr><td>Exempel</td><td><pre>FULLNAME( )</pre><p>Detta returnerar det fullständiga namnet på den inloggade användaren, till exempel ”Hamlin Myrer”.</p><pre>[Manager] = FULLNAME( )</pre><p>Om chefen ”Hamlin Myrer” är inloggad returnerar det här exemplet endast TRUE om fältet Manager i vyn innehåller ”Hamlin Myrer”.</p></td></tr><tr><td>Obs!</td><td><p>Den här funktionen kontrollerar följande:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> och <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;den inloggade användarens fullständiga namn</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: det fullständiga lokala namnet eller nätverksnamnet för användaren</li></ul><p><b>Användarfilter</b></p><p>När ett beräknat fält som <code>[Username field] = FULLNAME( )</code> används som ett filter kan det användas för att skapa ett användarfilter som endast visar data som är relevanta för den person som är inloggad på servern.</p></td></tr></tbody></table>

[Överst på sidan](#top)

## G

### GET\_JSON\_OBJECT

`GET_JSON_OBJECT(JSON string, JSON path)`

Stöds enbart vid anslutning till Hadoop Hive. Du hittar mer information i [Fler funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm).

### GROUP\_CONCAT

`GROUP_CONCAT(expression)`

Stöds endast vid anslutning till Google BigQuery. Du hittar mer information i [Fler funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm).

[Överst på sidan](#top)

## H

### HEXBINX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>HEXBINX(number, number)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Mappar en x-, y-koordinat till x-koordinaten för närmaste sexkantiga klass. Klasserna har sidolängd 1, så indata kan behöva skalas därefter.</td></tr><tr><td>Exempel</td><td><pre>HEXBINX([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>Obs!</td><td><code>HEXBINX </code>och <code><a href="#HEXBINY" class="xref">HEXBINY</a></code> är grupperings- och plottningsfunktioner för sexkantiga klasser. Sexkantiga klasser är ett effektivt och elegant alternativ för visualisering av data på ett x/y-plan, som till exempel en karta. Eftersom klasserna är sexkantiga liknar varje klass en cirkel, vilket minimerar variationen i avstånd från datapunkten till mitten av klassen. Detta gör klustringen både mer korrekt och informativ.</td></tr></tbody></table>

### HEXBINY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>HEXBINY(number, number)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Mappar en x-, y-koordinat till y-koordinaten för närmaste sexkantiga klass. Klasserna har sidolängd 1, så indata kan behöva skalas därefter.</td></tr><tr><td>Exempel</td><td><pre>HEXBINY([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#HEXBINX" class="xref">HEXBINX</a></code>.</td></tr></tbody></table>

### HOST

`HOST(string_url)`

Stöds endast vid anslutning till Google BigQuery. Du hittar mer information i [Fler funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm).

[Överst på sidan](#top)

## I

### IF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code><b>IF</b> &lt;test1&gt; THEN &lt;then1&gt; <br>[ELSEIF &lt;test2&gt; THEN &lt;then2&gt;...]<br>[ELSE &lt;default&gt;] <br>END</code></td></tr><tr><td>Utdata</td><td>Beror på datatypen för <code>&lt;then&gt;</code>-värdena.</td></tr><tr><td>Definition</td><td><p>Testar en serie med uttryck och returnerar värdet <code>&lt;then&gt;</code> för det första <code>&lt;test&gt;</code> som är sant.</p></td></tr><tr><td>Exempel</td><td><pre>IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br><b>END</b></pre><p><i>”Om Season = Summer returneras Sandals. Om inte, titta på nästa uttryck. Om Season = Winter returneras Boots. Om inget av uttrycken är sant returneras Sneakers.”</i></p></td></tr><tr><td>Obs!</td><td><p>Se även <a href="#IF" class="xref">IF</a> och <a href="#IIF" class="xref">IIF</a>.</p><p>Används med <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> och <a href="#END" class="xref">END</a></p></td></tr></tbody></table>

### IFNULL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>IFNULL(expr1, expr2)</code></td></tr><tr><td>Utdata</td><td>Beror på datatypen för <code>&lt;expr&gt;</code>-värdena.</td></tr><tr><td>Definition</td><td><p>Returnerar <code>&lt;expr1&gt;</code> om det inte är null. Annars returneras <code>&lt;expr2&gt;</code>.</p></td></tr><tr><td>Exempel</td><td><pre>IFNULL([Assigned Room], "TBD")</pre><p><i>”Om fältet Assigned Room inte är null returneras dess värde. Om fältet Assigned Room är null returneras TBD istället.”</i></p></td></tr><tr><td>Obs!</td><td><p>Jämför med <a href="#ISNULL" class="xref">ISNULL</a>. <code>IFNULL</code> returnerar alltid ett värde. <code>ISNULL</code>&nbsp;returnerar ett booleskt värde (sant eller falskt).</p><p>Se även <a href="#ZN" class="xref">ZN</a>.</p></td></tr></tbody></table>

### IIF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code><b>IIF</b>(&lt;test&gt;, &lt;then&gt;, &lt;else&gt;, [&lt;unknown&gt;])</code></td></tr><tr><td>Utdata</td><td>Beror på datatypen för värdena i uttrycket.</td></tr><tr><td>Definition</td><td>Kontrollerar om ett villkor uppfylls (<code>&lt;test&gt;</code>) och returnerar <code>&lt;then&gt;</code> om testet är sant, <code>&lt;else&gt;</code>&nbsp;om testet är falskt och ett valfritt värde för <code>&lt;unknown&gt;</code> om testet är null. Om det valfria okända värdet inte anges returnerar <code>IIF</code> null.</td></tr><tr><td>Exempel</td><td><pre>IIF([Season] = 'Summer', 'Sandals', 'Other footwear')</pre><p><i>”Om Season = Summer returneras Sandals. Om inte returneras Other footwear.”</i></p><pre>IIF([Season] = 'Summer', 'Sandals', <br>   IIF('Season' = 'Winter', 'Boots',  'Other footwear')<br>)</pre><p><i>”Om Season = Summer returneras Sandals. Om inte, titta på nästa uttryck. Om Season = Winter returneras Boots. Om inget av uttrycken är sant returneras Sneakers.”</i></p><pre>IIF('Season' = 'Summer', 'Sandals', <br>   IIF('Season' = 'Winter', 'Boots',  <br>      IIF('Season' = 'Spring', 'Sneakers', 'Other footwear')<br>   )<br>)</pre><p><i>”Om Season = Summer returneras Sandals. Om inte, titta på nästa uttryck. Om Season = Winter returneras Boots. Om inget av uttrycken är sant returneras Sneakers.”</i></p></td></tr><tr><td>Obs!</td><td><p>Se även <a href="#IF" class="xref">IF</a> och <a href="#CASE" class="xref">CASE</a>.</p><p><code>IIF</code> har ingen motsvarighet till <code>ELSEIF</code> (som <code>IF</code>)&nbsp;eller upprepade <code>WHEN</code>-satser (som <code>CASE</code>). Istället kan flera tester utvärderas sekventiellt genom inkapsling av <code>IIF</code>-satser som <code>&lt;unknown&gt;</code>-elementet. Det första (yttersta) sanna värdet returneras.</p><p>I beräkningen nedan blir resultatet alltså Red, inte Orange, eftersom uttrycket slutar utvärderas så snart A = A utvärderas som sant:</p><p><code>IIF('A' = 'A', 'Red', IIF('B' = 'B', 'Orange',  IIF('C' = 'D', 'Yellow', 'Green')))</code></p></td></tr></tbody></table>

### IN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>&lt;expr1&gt; IN &lt;expr2&gt;</code></td></tr><tr><td>Utdata</td><td>Boolesk (sant eller falskt)</td></tr><tr><td>Definition</td><td>Returnerar <code>TRUE</code> om något värde i <code>&lt;expr1&gt;</code> matchar något värde i <code>&lt;expr2&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>SUM([Cost]) IN&nbsp;(1000, 15, 200)</pre><p><i>”Är värdet i fältet Cost 1&nbsp;000, 15 eller 200?”</i></p><pre>[Field] IN&nbsp;[Set]</pre><p><i>”Finns fältets värde i uppsättningen?”</i></p></td></tr><tr><td>Obs!</td><td><p>Värdena i <code>&lt;expr2&gt;</code> kan vara en uppsättning, en lista med bokstavliga värden eller ett kombinerat fält.</p><p>Se även <a href="#WHEN" class="xref">WHEN</a>.</p></td></tr></tbody></table>

### INCLUDE

Du hittar mer information i [LOD-uttryck (detaljnivå)](https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_lod.htm).

### INDEX

`INDEX( )`

Mer information finns i [Funktioner för tabellberäkning](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm).

### INT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>INT(expression)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Sänder argumentet som ett heltal. För uttryck trunkerar den här funktionen resultat till närmaste heltal, mot noll.</td></tr><tr><td>Exempel</td><td><pre>INT(8/3) = 2</pre><pre>INT(-9.7) = -9</pre></td></tr><tr><td>Obs!</td><td><p>När en sträng konverteras till ett heltal konverteras det först till ett flyttal och avrundas sedan.</p><p>Se även <code><a href="#FLOAT" class="xref">FLOAT</a></code>, som returnerar en decimal.<br>Se även <a href="#ROUND" class="xref">ROUND</a>, <a href="#CEILING" class="xref">CEILING</a> och <a href="#FLOOR" class="xref">FLOOR</a></p></td></tr></tbody></table>

### INTERSECTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>INTERSECTS (&lt;geometry1&gt;, &lt;geometry2&gt;)</code></td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Definition</td><td>Returnerar sant eller falskt och anger om två geometrier överlappar varandra i rymden.</td></tr><tr><td>Obs!</td><td>Kombinationer som stöds: point/polygon (punkt/polygon), line/polygon (linje/polygon) och polygon/polygon.</td></tr></tbody></table>

### ISDATE

Kontrollerar om strängen är ett giltigt datumformat.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISDATE(string)</code></td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Definition</td><td>Returnerar sant om en given <code>&lt;string&gt;</code> är ett giltigt datum.</td></tr><tr><td>Exempel</td><td><pre>ISDATE(09/22/2018) = true</pre><pre>ISDATE(22SEP18) = false</pre></td></tr><tr><td>Obs!</td><td>Det obligatoriska argumentet måste vara en sträng. ISDATE kan inte användas för ett fält med en datumdatatyp – beräkningen returnerar ett fel.</td></tr></tbody></table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISFULLNAME("User Full Name")</code></td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Definition</td><td><p>Returnerar <code>TRUE</code> om den aktuella användarens fullständiga namn stämmer överens med det angivna fullständiga namnet eller <code>FALSE</code> om det inte stämmer överens.</p></td></tr><tr><td>Exempel</td><td><pre>ISFULLNAME("Hamlin Myrer")</pre></td></tr><tr><td>Obs!</td><td><p>Argumentet <code>&lt;"User Full Name"&gt;</code> måste vara en litteralsträng, inte ett fält.</p><p>Den här funktionen kontrollerar följande:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> och <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;den inloggade användarens fullständiga namn</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: det fullständiga lokala namnet eller nätverksnamnet för användaren</li></ul></td></tr></tbody></table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISMEMBEROF("Group Name")</code></td></tr><tr><td>Utdata</td><td>Booleskt värde eller null</td></tr><tr><td>Definition</td><td><p>Returnerar <code>TRUE</code> om personen som för närvarande använder Tableau är medlem i en grupp som matchar den givna strängen, <code>FALSE</code> om personen inte är medlem och <code>NULL</code> om personen inte är inloggad.</p></td></tr><tr><td>Exempel</td><td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre></td></tr><tr><td>Obs!</td><td><p>Argumentet <code>&lt;"Group Full Name"&gt;</code> måste vara en litteralsträng, inte ett fält.</p><p>Om användaren är inloggad på <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> eller <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> fastställs gruppmedlemskapet av Tableaus grupper. Funktionen returnerar TRUE om den givna strängen är ”All Users”.</p><p>Funktionen <code>ISMEMBEROF( )</code> accepterar också Active&nbsp;Directory-domäner. Active Directory-domänen måste deklareras i beräkningen med gruppnamnet.</p></td></tr></tbody></table>

### ISNULL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISNULL(expression)</code></td></tr><tr><td>Utdata</td><td>Boolesk (sant eller falskt)</td></tr><tr><td>Definition</td><td><p>Returnerar sant om <code>&lt;expression&gt;</code> är NULL (innehåller inte giltiga data).</p></td></tr><tr><td>Exempel</td><td><pre>ISNULL([Assigned Room])</pre><p><i>”Är fältet Assigned Room null?”</i></p></td></tr><tr><td>Obs!</td><td><p>Jämför med <a href="#IFNULL" class="xref">IFNULL</a>. <code>IFNULL</code> returnerar alltid ett värde. <code>ISNULL</code> returnerar ett booleskt värde.</p><p>Se även <a href="#ZN" class="xref">ZN</a>.</p></td></tr></tbody></table>

### ISOQUARTER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISOQUARTER(date)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Returnerar kvartalet enligt ISO8601-veckokalendern för ett givet <code>&lt;date&gt;</code> som ett heltal.</td></tr><tr><td>Exempel</td><td><pre>ISOQUARTER(#1986-03-25#) = 1</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> och icke-ISO-motsvarigheterna.</td></tr></tbody></table>

### ISOWEEK

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISOWEEK(date)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Returnerar veckan enligt ISO8601-veckokalendern för ett givet <code>&lt;date&gt;</code> som ett heltal.</td></tr><tr><td>Exempel</td><td><pre>ISOWEEK(#1986-03-25#) = 13</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> och icke-ISO-motsvarigheterna.</td></tr></tbody></table>

### ISOWEEKDAY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISOWEEKDAY(date)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Returnerar veckodagen enligt ISO8601-veckokalendern för ett givet <code>&lt;date&gt;</code> som ett heltal.</td></tr><tr><td>Exempel</td><td><pre>ISOWEEKDAY(#1986-03-25#) = 2</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> och icke-ISO-motsvarigheterna</td></tr></tbody></table>

### ISOYEAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISOYEAR(date)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Returnerar året enligt ISO8601-veckokalendern för ett angivet datum som ett heltal.</td></tr><tr><td>Exempel</td><td><pre>ISOYEAR(#1986-03-25#) = 1,986</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code> och icke-ISO-motsvarigheterna.</td></tr></tbody></table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISUSERNAME("username")</code></td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Definition</td><td>Returnerar <code>TRUE</code> om den aktuella användarens användarnamn matchar det angivna <code>&lt;username&gt;</code> eller <code>FALSE</code> om de inte matchar.</td></tr><tr><td>Exempel</td><td><pre>ISUSERNAME("hmyrer")</pre></td></tr><tr><td>Obs!</td><td><p>Argumentet <code>&lt;"username"&gt;</code> måste vara en litteralsträng, inte ett fält.</p><p>Den här funktionen kontrollerar följande:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> och <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;den inloggade användarens användarnamn</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: användarens lokala användarnamn eller nätverksanvändarnamn</li></ul></td></tr></tbody></table>

[Överst på sidan](#top)

## J

[Överst på sidan](#top)

## K

[Överst på sidan](#top)

## L

### LAST

`LAST()`

Mer information finns i [Funktioner för tabellberäkning](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm).

### LEFT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>	LEFT(string, number)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar <code>&lt;number&gt;</code> tecken längst till vänster i strängen.</td></tr><tr><td>Exempel</td><td><pre>LEFT("Matador", 4) = "Mata"</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#MID" class="xref">MID</a> och <a href="#RIGHT" class="xref">RIGHT</a>.</td></tr></tbody></table>

### LEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LEN(string)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar längden på <code>&lt;string&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>LEN("Matador") = 7</pre></td></tr><tr><td>Obs!</td><td>Ej att förväxla med den spatiala funktionen <code><a href="#LENGTH" class="xref">LENGTH</a></code>.</td></tr></tbody></table>

### LENGTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LENGTH(geometry, 'units')</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar den geodetiska längden för linjesträngen eller -strängarna i <code>&lt;geometry&gt;</code> med hjälp av givna <code>&lt;units&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>LENGTH([Spatial], 'metres')</pre></td></tr><tr><td>Obs!</td><td><p>Resultatet är <code>&lt;NaN&gt;</code> om geometriargumentet inte har några linjesträngar, även om andra element tillåts.</p><p>Ej att förväxla med strängfunktionen <code><a href="#LEN" class="xref">LEN</a></code>.</p></td></tr></tbody></table>

### LN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LN(number)</code></td></tr><tr><td>Utdata</td><td><p>Nummer</p><p>Utdata är <code>Null</code> om argumentet är mindre än eller lika med noll.</p></td></tr><tr><td>Definition</td><td>Returnerar den naturliga logaritmen för ett <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>LN(50) = 3.912023005</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#EXP" class="xref">EXP</a></code> och <code><a href="#LOG" class="xref">LOG</a></code>.</td></tr></tbody></table>

### LOG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LOG(number, [base])</code><p>Om det valfria basargumentet inte finns, används bas&nbsp;10.</p></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar logaritmen för ett <code>&lt;number&gt;</code> för den givna <code>&lt;base&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">LOG(16,4) = 2</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#POWER" class="xref">POWER</a></code> <code><a href="#LN" class="xref">LN</a></code>.</td></tr></tbody></table>

### LOG2

`LOG2(number)`

Stöds endast vid anslutning till Google BigQuery. Du hittar mer information i [Fler funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm).

### LOOKUP

`LOOKUP(expression, [offest])`

Mer information finns i [Funktioner för tabellberäkning](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm).

### LOWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LOWER(string)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar angiven <code>&lt;string&gt;</code> med gemener.</td></tr><tr><td>Exempel</td><td><pre>LOWER("ProductVersion") = "productversion"</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#UPPER" class="xref">UPPER</a> och <a href="#PROPER" class="xref">PROPER</a>.</td></tr></tbody></table>

### LTRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>	LTRIM(string)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar angiven <code>&lt;string&gt;</code> med eventuella inledande blanksteg borttagna.</td></tr><tr><td>Exempel</td><td><pre>LTRIM(" Matador ") = "Matador "</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#RTRIM" class="xref">RTRIM</a>.</td></tr></tbody></table>

### LTRIM\_THIS

`LTRIM_THIS(string, string)`

Stöds endast vid anslutning till Google BigQuery. Du hittar mer information i [Fler funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm).

[Överst på sidan](#top)

## M

### MAKEDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKEDATE(year, month, day)</code></td></tr><tr><td>Utdata</td><td>Datum</td></tr><tr><td>Definition</td><td>Returnerar ett datumvärde utifrån angiven <code>&lt;year&gt;</code>, <code>&lt;month&gt;</code> och <code>&lt;day&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>MAKEDATE(1986,3,25) = #1986-03-25#</pre></td></tr><tr><td>Obs!</td><td><p class="note"><b>Obs!</b> Felaktigt inmatade värden justeras till ett datum, t.ex. <code>MAKEDATE(2020,4,31) = May 1, 2020</code>, i&nbsp;stället för att returnera ett fel om att den 31&nbsp;april inte finns.</p><p>Tillgängligt för Tableau-dataextrakt. Kontrollera om det är tillgängligt i andra datakällor.</p><p><code>MAKEDATE</code> kräver numeriska indata för datumdelarna. Om data är en sträng som ska vara ett datum kan du prova <code><a href="#DATE" class="xref">DATE</a></code>-funktionen. <code>DATE</code> identifierar automatiskt många standarddatumformat. Om <code>DATE</code> inte kan identifiera indata kan du prova att använda <code><a href="#DATEPARSE" class="xref">DATEPARSE</a></code>.</p></td></tr></tbody></table>

### MAKEDATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKEDATETIME(date, time)</code></td></tr><tr><td>Utdata</td><td>Datum/tid</td></tr><tr><td>Definition</td><td>Returnerar datum och tid där ett <code>&lt;date&gt;</code> och en <code>&lt;time&gt;</code> kombineras. Datumet kan vara ett datum, datum/tid eller en sträng. Tidpunkten måste vara datum/tid.</td></tr><tr><td>Exempel</td><td><pre>MAKEDATETIME("1899-12-30", #07:59:00#) = #12/30/1899 7:59:00 AM#</pre><pre>MAKEDATETIME([Date], [Time]) = #1/1/2001 6:00:00 AM#</pre></td></tr><tr><td>Obs!</td><td><p>Den här funktionen finns endast tillgänglig för MySQL-kompatibla anslutningar (för Tableau är dessa MySQL och Amazon Aurora).</p><p><code><a href="#MAKETIME" class="xref">MAKETIME</a></code> är en liknande funktion som är tillgänglig för Tableau-dataextrakt och vissa andra datakällor.</p></td></tr></tbody></table>

### MAKELINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td></tr><tr><td>Utdata</td><td>Geometri (linje)</td></tr><tr><td>Definition</td><td>Genererar en linjemarkering mellan två punkter</td></tr><tr><td>Exempel</td><td><pre>MAKELINE(MAKEPOINT(47.59, -122.32), MAKEPOINT(48.5, -123.1))</pre></td></tr><tr><td>Obs!</td><td>Användbart för att ta fram ursprung-destinationskartor.</td></tr></tbody></table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td></tr><tr><td>Utdata</td><td>Geometri (punkt)</td></tr><tr><td>Definition</td><td><p>Konverterar data från <code>&lt;latitude&gt;</code>- och <code>&lt;longitude&gt;</code>-kolumner till spatiala objekt.</p><p>Om det valfria argumentet <code>&lt;SRID&gt;</code> läggs till kan indata bestå av andra projicerade geografiska koordinater.</p></td></tr><tr><td>Exempel</td><td><pre>MAKEPOINT(48.5, -123.1)</pre><pre>MAKEPOINT([AirportLatitude], [AirportLongitude])</pre><pre>MAKEPOINT([Xcoord],[Ycoord], 3493)</pre></td></tr><tr><td>Obs!</td><td><p><code>MAKEPOINT</code> kan inte använda de automatiskt genererade latitud- och longitudfälten. Koordinaterna måste vara inbyggda i datakällan från början.</p><p>SRID är ett koordinatreferens-ID där koder ur <a href="https://epsg.io/" target="_blank">referenssystemet ESPG</a> används för att specificera koordinatsystem. Om SRID inte har specificerats antas WGS84 och parametrar behandlas som latitud/longitud i grader.</p><p>Med <code>MAKEPOINT</code> kan du aktivera en datakälla spatialt, så att du kan koppla den till en spatialfil med hjälp av en spatial koppling. Mer information finns i <a href="https://help.tableau.com/current/pro/desktop/sv-se/maps_spatial_join.htm" target="_blank">Koppla spatialfiler i Tableau</a>.</p></td></tr></tbody></table>

### MAKETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKETIME(hour, minute, second)</code></td></tr><tr><td>Utdata</td><td>Datum/tid</td></tr><tr><td>Definition</td><td>Returnerar ett datumvärde utifrån angiven <code>&lt;hour&gt;</code>, <code>&lt;minute&gt;</code> och <code>&lt;second&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>MAKETIME(14, 52, 40) = #1/1/1899 14:52:40#</pre></td></tr><tr><td>Obs!</td><td><p>Eftersom Tableau inte stöder en tidsdatatyp, endast datum och tid, är utdatan datum och tid. Fältets datumdel kommer att vara 1/1/1899.</p><p>Liknande funktion som <code><a href="#MAKEDATETIME" class="xref">MAKEDATETIME</a></code>, som endast är tillgänglig för MYSQL-kompatibla anslutningar.</p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAX(expression)</code> eller <code>MAX(expr1, expr2)</code></td></tr><tr><td>Utdata</td><td>Samma datatyp som argumentet, eller <code>NULL&nbsp;</code>om någon del av argumentet är null.</td></tr><tr><td>Definition</td><td><p>Returnerar det största värdet för de två argumenten, som måste vara av samma datatyp.</p><p><code>MAX</code> kan även tillämpas på ett enskilt fält som en aggregering.</p></td></tr><tr><td>Exempel</td><td><pre>MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>Obs!</td><td><p><b>För strängar</b></p><p><code>MAX</code> är vanligtvis det värde som kommer sist i alfabetisk ordning.</p><p class="note">För datakällor i databaser är strängvärdet <code>MAX</code> det högsta i den sorteringssekvens som definierats i databasen för den kolumnen.</p><p><b>För datum</b></p><p>För datum är <code>MAX</code> det senaste datumet. Om <code>MAX</code> är en aggregering kommer resultatet inte att ha någon datumhierarki. Om <code>MAX</code> är en jämförelse kommer resultatet att behålla datumhierarkin.</p><p><b>Som en aggregering</b></p><p><code>MAX(expression)</code> är en aggregerad funktion och returnerar ett enda aggregerat resultat. Detta visas som <code>AGG(expression)</code> i visualiseringen.</p><p><b>Som en jämförelse</b></p><p><code>MAX(expr1, expr2)</code> jämför de två värdena och returnerar ett värde på radnivå.</p><p>Se även <code><a href="#MIN" class="xref">MIN</a></code>.</p></td></tr></tbody></table>

### MEDIAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MEDIAN(expression)</code></td></tr><tr><td>Definition</td><td>Returnerar medianen för ett uttryck på alla poster. Null-värden ignoreras.</td></tr><tr><td>Obs!</td><td><code>MEDIAN</code> kan endast användas med numeriska fält.</td></tr><tr><td>Databasbegränsningar</td><td><p><code>MEDIAN</code> är <b>inte</b> tillgängligt för följande datakällor: Access, Amazon Redshift, Cloudera Hadoop, HP Vertica, IBM DB2, IBM PDA (Netezza), Microsoft SQL Server, MySQL, SAP HANA och Teradata.</p><p>För andra typer av datakällor kan du extrahera data till en extraktfil för att använda den här funktionen. Läs mer i <a href="https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm" target="_blank">Extrahera data</a>.</p></td></tr></tbody></table>

### MID

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>(MID(string, start, [length])</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td><p>Returnerar en sträng som börjar vid angiven <code>&lt;start&gt;</code>-position. Det första tecknet i strängen är position 1.</p><p>Om det valfria numeriska argumentet <code>&lt;length&gt;</code> läggs till inkluderar den returnerade strängen bara det antalet tecken.</p></td></tr><tr><td>Exempel</td><td><pre>MID("Calculation", 2) = "alculation"</pre><pre>MID("Calculation", 2, 5) ="alcul"</pre></td></tr><tr><td>Obs!</td><td>Läs mer om reguljära uttryck som stöds i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MIN(expression)</code> eller <code>MIN(expr1, expr2)</code></td></tr><tr><td>Utdata</td><td>Samma datatyp som argumentet, eller <code>NULL&nbsp;</code>om någon del av argumentet är null.</td></tr><tr><td>Definition</td><td><p>Returnerar det minsta värdet för de två argumenten, som måste vara av samma datatyp.</p><p><code>MIN </code> kan även tillämpas på ett enskilt fält som en aggregering.</p></td></tr><tr><td>Exempel</td><td><pre>MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>Obs!</td><td><p><b>För strängar</b></p><p><code>MIN</code> är vanligtvis det värde som kommer först i alfabetisk ordning.</p><p class="note">För datakällor i databaser är strängvärdet <code>MIN</code> det lägsta i den sorteringssekvens som definierats i databasen för den kolumnen.</p><p><b>För datum</b></p><p>För datum är <code>MIN</code> det tidigaste datumet. Om <code>MIN</code> är en aggregering kommer resultatet inte att ha någon datumhierarki. Om <code>MIN</code> är en jämförelse kommer resultatet att behålla datumhierarkin.</p><p><b>Som en aggregering</b></p><p><code>MIN(expression)</code> är en aggregerad funktion och returnerar ett enda aggregerat resultat. Detta visas som <code>AGG(expression)</code> i visualiseringen.</p><p><b>Som en jämförelse</b></p><p><code>MIN(expr1, expr2)</code> jämför de två värdena och returnerar ett värde på radnivå.</p><p>Se även <code><a href="#MAX" class="xref">MAX</a></code>.</p></td></tr></tbody></table>

### Modelltillägg

Mer information finns i [Funktioner för tabellberäkning](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm).

- MODEL\_EXTENSION\_BOOL
- MODEL\_EXTENSION\_INT
- MODEL\_EXTENSION\_REAL
- MODEL\_EXTENSION\_STR

### MODEL\_PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MODEL_PERCENTILE(
							<br>model_specification (optional),
							<br>target_expression,
						<br>predictor_expression(s))</code></td></tr><tr><td>Definition</td><td>Returnerar sannolikheten (mellan 0 och 1) att det förväntade värdet är mindre än eller lika med den observerade markeringen, definierad av måluttrycket och andra prediktorer. Det här är funktionen för a-posteriori-fördelning, även kallad kumulativ fördelningsfunktion.</td></tr><tr><td>Exempel</td><td><pre>MODEL_PERCENTILE( SUM([Sales]),COUNT([Orders]))</pre></td></tr></tbody></table>

### MODEL\_QUANTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MODEL_QUANTILE(
							<br>model_specification (optional), 
							<br>quantile, 
							<br>target_expression,
						<br>predictor_expression(s))</code></td></tr><tr><td>Definition</td><td>Returnerar ett numeriskt målvärde inom det troliga intervallet, som definieras i måluttrycket och andra prediktorer, i en angiven kvantil. Det här är a-posteriori-kvantilen.</td></tr><tr><td>Exempel</td><td><pre>MODEL_QUANTILE(0.5, SUM([Sales]), COUNT([Orders]))</pre></td></tr></tbody></table>

### MONTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MONTH(date)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Returnerar månaden för givet <code>&lt;date&gt;</code> som ett heltal.</td></tr><tr><td>Exempel</td><td><pre>MONTH(#1986-03-25#) = 3</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#QUARTER" class="xref">Kvartal</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> och ISO-motsvarigheterna</td></tr></tbody></table>

[Överst på sidan](#top)

## N

### NOT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>NOT&nbsp;&lt;expression&gt;</code></td></tr><tr><td>Utdata</td><td>Boolesk (sant eller falskt)</td></tr><tr><td>Definition</td><td>Utför logisk negation på ett uttryck.</td></tr><tr><td>Exempel</td><td><pre>IF <b>NOT</b> [Season] = "Summer" <br>THEN 'Don't wear sandals' <br>ELSE&nbsp;'Wear sandals'&nbsp;<br><b>END</b></pre><p>”<i>Om Season inte är lika med Summer returneras</i> Don't wear sandals.<i> Om inte returneras</i> Wear sandals.”</p></td></tr><tr><td>Obs!</td><td><p>Används ofta med <a href="#IF" class="xref">IF</a> och <a href="#IIF" class="xref">IIF</a>. Se även <a href="#top" class="xref">Tableau-funktionerna i denna referens är ordnade i bokstavsordning. Klicka på en bokstav för att hoppa till den platsen i listan. Du kan också använda Ctrl+F (Cmd-F på en Mac) för att öppna en sökruta och söka efter en specifik funktion.</a> och <a href="#OR" class="xref">OR</a>.</p></td></tr></tbody></table>

### NOW

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>NOW()</code></td></tr><tr><td>Utdata</td><td>Datum/tid</td></tr><tr><td>Definition</td><td>Returnerar aktuellt datum och tid för det lokala systemet.</td></tr><tr><td>Exempel</td><td><pre>NOW() = 1986-03-25 1:08:21 PM</pre></td></tr><tr><td>Obs!</td><td><p><code>NOW</code> tar inget argument.</p><p>Se även <code><a href="#TODAY" class="xref">TODAY</a></code>, en likartad beräkning som returnerar ett datum istället för datum och tid.</p><p>Om datakällan är en liveanslutning kan systemets datum och tid vara i en annan tidszon. Mer information om hur du hanterar detta finns i <a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=sv-se">Kunskapsbasen</a>.</p></td></tr></tbody></table>

[Överst på sidan](#top)

## O

### OR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>&lt;expr1&gt; OR &lt;expr2&gt;</code></td></tr><tr><td>Utdata</td><td>Boolesk (sant eller falskt)</td></tr><tr><td>Definition</td><td>Utför en logisk disjunktion av två uttryck.</td></tr><tr><td>Exempel</td><td><pre>IF [Season] = "Spring"&nbsp;<b>OR</b>&nbsp;[Season] = "Fall" <br>THEN&nbsp;"Sneakers" <br>END</pre><p><i>”Om antingen (Season = Spring)&nbsp;eller (Season = Fall)&nbsp;är sant returneras Sneakers.”</i></p></td></tr><tr><td>Obs!</td><td><p>Används ofta med <a href="#IF" class="xref">IF</a> och <a href="#IIF" class="xref">IIF</a>. Se även <a href="#top" class="xref">Tableau-funktionerna i denna referens är ordnade i bokstavsordning. Klicka på en bokstav för att hoppa till den platsen i listan. Du kan också använda Ctrl+F (Cmd-F på en Mac) för att öppna en sökruta och söka efter en specifik funktion.</a> och <a href="#NOT" class="xref">NOT</a>.</p><p>Om något av uttrycken är <code>TRUE</code> är resultatet <code>TRUE</code>. Om båda uttrycken är <code>FALSE</code>, så blir resultatet <code>FALSE</code>. Om båda uttrycken är <code>NULL</code>, så blir resultatet <code>NULL</code>.</p><p>Om du skapar en beräkning där resultatet av en <code>OR</code>-jämförelse visas på ett arbetsblad visas <code>TRUE</code> och <code>FALSE</code> i Tableau. Om du vill ändra detta använder du området Formatera i formatdialogrutan.</p><p class="note"><b>Obs!</b>&nbsp;Med <code>OR</code>-operatorn används <em>kortslutningsutvärdering</em>. Detta innebär att om det första uttrycket bedöms vara <code>TRUE</code>, så utvärderas inte det andra uttrycket alls. Detta kan vara till hjälp om det andra uttrycket resulterar i ett fel när det första uttrycket är <code>TRUE</code>, eftersom det andra uttrycket i det här fallet aldrig utvärderas.</p></td></tr></tbody></table>

### OUTLINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>OUTLINE(&lt;spatial polygon&gt;)</code></td></tr><tr><td>Utdata</td><td>Geometri</td></tr><tr><td>Definition</td><td>Konverterar en polygongeometri till linjesträngar.</td></tr><tr><td>Obs!</td><td><p>Användbart för att skapa ett separat lager för en kontur som kan formateras på ett annat sätt än fyllningen.</p><p>Stöder polygoner i multipolygoner.</p></td></tr></tbody></table>

[Överst på sidan](#top)

## P

### PARSE\_URL

`PARSE_URL(string, url_part)`

Stöds enbart vid anslutning till Cloudera Impala. Du hittar mer information i [Fler funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm).

### PARSE\_URL\_QUERY

`PARSE_URL_QUERY(string, key)`

Stöds enbart vid anslutning till Cloudera Impala. Du hittar mer information i [Fler funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm).

### PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>PERCENTILE(expression, number)</code></td></tr><tr><td>Definition</td><td>Returnerar percentilvärdet från det givna <code>&lt;expression&gt;</code> som motsvarar det angivna <code>&lt;number&gt;</code>. <code>&lt;number&gt;</code> måste vara från 0 till och med&nbsp;1 och måste vara en numerisk konstant.</td></tr><tr><td>Exempel</td><td><pre>PERCENTILE([Score], 0.9)</pre></td></tr><tr><td>Databasbegränsningar</td><td><p>Den här funktionen är tillgänglig för följande datakällor:&nbsp;icke föråldrade versioner av Microsoft Excel- och textfil-anslutningar, datakällor av typen Extrakt och Endast extrakt (till exempel Google Analytics, OData eller Salesforce), Sybase&nbsp;IQ-datakällor i version 15.1 och senare, Oracle-datakällor i version&nbsp;10 och senare, Cloudera Hive- och Hortonworks Hadoop Hive-datakällor, EXASolution-datakällor i version&nbsp;4.2 och senare.</p><p>För andra typer av datakällor kan du extrahera data till en extraktfil för att använda den här funktionen. Läs mer i <a href="https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm" target="_blank">Extrahera data</a>.</p></td></tr></tbody></table>

### PI

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>PI()</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar den numeriska konstanten pi: 3,14159…</td></tr><tr><td>Exempel</td><td><pre>PI()&nbsp;= 3.14159</pre></td></tr><tr><td>Obs!</td><td>Användbar för trigonometriska funktioner som tar indata i radianer.</td></tr></tbody></table>

### POWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>POWER(number, power)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td><code>&lt;number&gt;</code> upphöjs till angiven <code>&lt;power&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>POWER(5,3) = 125<br>POWER([Temperature], 2)</pre></td></tr><tr><td>Obs!</td><td>Du kan även använda symbolen&nbsp;^, som i <code>5^3 = POWER(5,3) = 125</code><p>Se även <code><a href="#EXP" class="xref">EXP</a></code>, <code><a href="#LOG" class="xref">LOG</a></code> och <code><a href="#SQUARE" class="xref">SQUARE</a></code>.</p></td></tr></tbody></table>

### PREVIOUS\_VALUE

`PREVIOUS_VALUE(expression)`

Mer information finns i [Funktioner för tabellberäkning](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm).

### PROPER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>PROPER(string)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td><p>Returnerar angiven <code>&lt;string&gt;</code> där den första bokstaven i varje ord är en versal och de återstående bokstäverna är gemener.</p></td></tr><tr><td>Exempel</td><td><pre>PROPER("PRODUCT name") = "Product Name"</pre><pre>PROPER("darcy-mae") = "Darcy-Mae"</pre></td></tr><tr><td>Obs!</td><td><p>Blanksteg och icke-alfanumeriska tecken som skiljetecken behandlas som avgränsare.</p><p>Se även <a href="#LOWER" class="xref">LOWER</a> och <a href="#UPPER" class="xref">UPPER</a>.</p></td></tr></tbody></table>

[Överst på sidan](#top)

## Q

### Kvartal

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>QUARTER(date)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Returnerar kvartalet för givet <code>&lt;date&gt;</code> som ett heltal.</td></tr><tr><td>Exempel</td><td><pre>QUARTER(#1986-03-25#) = 1</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> och ISO-motsvarigheterna</td></tr></tbody></table>

[Överst på sidan](#top)

## R

### RADIANS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>RADIANS(number)</code></td></tr><tr><td>Utdata</td><td>Nummer (vinkel i radianer)</td></tr><tr><td>Definition</td><td>Konverterar givet <code>&lt;number&gt;</code> från grader till radianer.</td></tr><tr><td>Exempel</td><td><pre>RADIANS(180) = 3.14159</pre></td></tr><tr><td>Obs!</td><td>Den omvända funktionen, <code><a href="#DEGREES" class="xref">DEGREES</a></code>, tar en vinkel i radianer och returnerar vinkeln i grader.</td></tr></tbody></table>

### RANK-funktioner för tabellberäkning

Mer information finns i [Funktioner för tabellberäkning](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm).

- `RANK(expression, ['asc' | 'desc'])`
- `RANK_DENSE(expression, ['asc' | 'desc'])`
- `RANK_MODIFIED(expression, ['asc' | 'desc'])`
- `RANK_PERCENTILE(expression, ['asc' | 'desc'])`
- `RANK_UNIQUE(expression, ['asc' | 'desc'])`

### RAWSQL-funktioner

Du hittar mer information i [Genomflödesfunktioner (RAWSQL)](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_passthrough.htm).

- `RAWSQL_BOOL("sql_expr", [arg1], … [argN])`
- `RAWSQL_DATE("sql_expr", [arg1], … [argN])`
- `RAWSQL_DATETIME("sql_expr", [arg1], … [argN])`
- `RAWSQL_INT("sql_expr", [arg1], … [argN])`
- `RAWSQL_REAL("sql_expr", [arg1], … [argN])`
- `RAWSQL_SPATIAL`
- `RAWSQL_STR("sql_expr", [arg1], … [argN])`
- `RAWSQLAGG_BOOL("sql_expr", [arg1], … [argN])`
- `RAWSQLAGG_DATE("sql_expr", [arg1], … [argN])`
- `RAWSQLAGG_DATETIME("sql_expr", [arg1], … [argN])`
- `RAWSQLAGG_INT("sql_expr", [arg1], … [argN])`
- `RAWSQLAGG_REAL("sql_expr", [arg1], … [argN])`
- `RAWSQLAGG_STR("sql_expr", [arg1], … [argN])`

### REGEXP-funktioner

Du hittar mer information i [Fler funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm).

- `REGEXP_EXTRACT(string, pattern)`
- `REGEXP_EXTRACT_NTH(string, pattern, index)`
- `REGEXP_EXTRACT_NTH(string, pattern, index)`
- `REGEXP_MATCH(string, pattern)`
- `REGEXP_REPLACE(string, pattern, replacement)`

### REPLACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>REPLACE(string, substring, replacement</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Söker i <code>&lt;string&gt;</code> efter <code>&lt;substring&gt;</code> och ersätter den med <code>&lt;replacement&gt;</code>. Om <code>&lt;substring&gt;</code> inte hittas, ändras inte strängen.</td></tr><tr><td>Exempel</td><td><pre>REPLACE("Version 3.8", "3.8", "4x") = "Version 4x"</pre></td></tr><tr><td>Obs!</td><td>Se även <code>REGEXP_REPLACE</code> i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</td></tr></tbody></table>

### RIGHT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>RIGHT(string, number)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar <code>&lt;number&gt;</code> tecken längst till höger i strängen.</td></tr><tr><td>Exempel</td><td><pre>RIGHT("Calculation", 4) = "tion"</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#LEFT" class="xref">LEFT</a> och <a href="#MID" class="xref">MID</a>.</td></tr></tbody></table>

### ROUND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ROUND(number, [decimals])</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td><p>Avrundar <code>&lt;number&gt;</code> till ett specifikt antal siffror.</p><p>Det valfria <code>decimals</code>-argumentet anger hur många decimaler som ska inkluderas i slutresultatet. Om <code>decimals</code> utelämnas avrundas numret till närmaste heltal.</p></td></tr><tr><td>Exempel</td><td><pre>ROUND(1/3, 2) = 0.33</pre></td></tr><tr><td>Obs!</td><td><p>Med vissa databaser, som SQL Server, kan du ange en negativ längd, där -1 avrundar talet till tiotal, -2 avrundar till hundratal och så vidare. Detta gäller inte för alla databaser. Till exempel gäller det inte för Excel eller Access.</p><blockquote><p>[!TIP]</p><p><b>Tips!</b> Då ROUND kan stöta på problem på grund av den underliggande flyttalsrepresentationen av tal – som att 9,405 avrundas till 9,40 – kan det vara bättre att <a href="https://help.tableau.com/current/pro/desktop/sv-se/formatting_specific_numbers.htm">formatera talet</a> till önskat antal decimaler i stället för att avrunda det. Formatering av 9,405 till två decimaler ger det förväntade 9,41.</p></blockquote><p>Se även <code><a href="#CEILING" class="xref">CEILING</a></code> och <code><a href="#FLOOR" class="xref">FLOOR</a></code>.</p></td></tr></tbody></table>

### RTRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>RTRIM(string)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar angiven <code>&lt;string&gt;</code> med eventuella efterföljande blanksteg borttagna.</td></tr><tr><td>Exempel</td><td><pre>RTRIM(" Calculation ") = " Calculation"</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#LTRIM" class="xref">LTRIM</a> och <a href="#TRIM" class="xref">TRIM</a>.</td></tr></tbody></table>

### RTRIM\_THIS

`RTRIM_THIS(string, string)`

Stöds endast vid anslutning till Google BigQuery. Du hittar mer information i [Fler funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm).

### RUNNING-funktioner för tabellberäkning

Mer information finns i [Funktioner för tabellberäkning](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm).

- `RUNNING_AVG(expression)`
- `RUNNING_COUNT(expression)`
- `RUNNING_MAX(expression)`
- `RUNNING_MIN(expression)`
- `RUNNING_SUM(expression)`

[Överst på sidan](#top)

## S

### SCRIPT-analystillägg

Mer information finns i [Funktioner för tabellberäkning](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm).

- `SCRIPT_BOOL`
- `SCRIPT_INT`
- `SCRIPT_REAL`
- `SCRIPT_STR`

### SHAPETYPE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SHAPETYPE(&lt;geometry&gt;)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar en sträng som beskriver strukturen för den spatiala geometrin, till exempel Empty, Point, MultiPoint, LineString, MultiLinestring, Polygon, MultiPolygon, Mixed och sådana som inte stöds</td></tr><tr><td>Exempel</td><td><pre>SHAPETYPE(MAKEPOINT(48.5, -123.1)) = "Point"</pre></td></tr></tbody></table>

### SIGN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SIGN(number)</code></td></tr><tr><td>Utdata</td><td>-1, 0 eller 1</td></tr><tr><td>Definition</td><td>Returnerar symbolen för ett <code>&lt;number&gt;</code>: Möjliga returvärden är -1 om numret är negativt, 0 om numret är noll och 1 om numret är positivt.</td></tr><tr><td>Exempel</td><td><pre>SIGN(AVG(Profit)) = -1</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#ABS" class="xref">ABS</a></code>.</td></tr></tbody></table>

### SIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SIN(number)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar sinus för en vinkel i radianer.</td></tr><tr><td>Exempel</td><td><pre>SIN(0) = 1.0<br>SIN(PI( )/4) = 0.707106781186548</pre></td></tr><tr><td>Obs!</td><td><p>Den omvända funktionen, <code><a href="#ASIN" class="xref">ASIN</a></code>, tar sinus som argument och returnerar vinkeln i radianer.</p><p>Se även <code><a href="#PI" class="xref">PI</a></code>. Om du vill konvertera en vinkel från grader till radianer använder du <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</p></td></tr></tbody></table>

### SIZE

`SIZE()`

Mer information finns i [Funktioner för tabellberäkning](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm).

### SPACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SPACE(number)</code></td></tr><tr><td>Utdata</td><td>Sträng (specifikt, bara blanksteg)</td></tr><tr><td>Definition</td><td>Returnerar en sträng som utgörs av det angivna antalet upprepade blanksteg.</td></tr><tr><td>Exempel</td><td><pre>SPACE(2) = "  "</pre></td></tr></tbody></table>

### SPLIT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SPLIT(string, delimiter, token number)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar en understräng från en <code>&lt;string&gt;</code> med en <code>&lt;delimiter&gt;</code> som delar upp strängen i en sekvens med <code>&lt;tokens&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>SPLIT ("a-b-c-d", "-", 2) = "b"</pre><pre>SPLIT ("a|b|c|d", "|", -2) = "c"</pre></td></tr><tr><td>Obs!</td><td><p>Strängen tolkas som en alternerande sekvens av avgränsare och token. Så för strängen <code>abc-defgh-i-jkl</code>, där avgränsaren är ”<code>-</code>”, är token (1) <code>abc</code>, (2) <code>defgh</code>, (3) <code>i</code> och (4) <code>jlk</code>.</p><p><code>SPLIT</code> returnerar det token som motsvarar tokennumret. När tokennumret är positivt räknas token med början från strängens vänstra del. När tokennumret är negativt räknas token med början från höger.</p><p>Läs mer om reguljära uttryck som stöds i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</p></td></tr><tr><td>Databasbegränsningar</td><td><p>Kommandona Dela och Anpassad delning är tillgängliga för följande datakällor: Tableau-dataextrakt, Microsoft Excel, textfiler, PDF-filer, Salesforce, OData, Microsoft Azure Market Place, Google Analytics, Vertica, Oracle, MySQL, PostgreSQL, Teradata, Amazon Redshift, Aster Data, Google Big Query, Cloudera Hadoop Hive, Hortonworks Hive och Microsoft SQL Server.</p><p>Vissa datakällor har begränsningar vad gäller strängdelning. Läs mer om SPLIT-funktionens begränsningar längre fram i det här avsnittet.</p></td></tr></tbody></table>

### SQRT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SQRT(number)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar kvadratroten för ett <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>SQRT(25) = 5</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#SQUARE" class="xref">SQUARE</a></code>.</td></tr></tbody></table>

### SQUARE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SQUARE(number)</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar kvadraten för ett <code>&lt;number&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>SQUARE(5) = 25</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#SQRT" class="xref">SQRT</a></code> och <code><a href="#POWER" class="xref">POWER</a></code>.</td></tr></tbody></table>

### STARTSWITH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>STARTSWITH(string, substring)</code></td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Definition</td><td>Returnerar Sant om <code>string</code> börjar med <code>substring</code>. Inledande blanksteg ignoreras.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">STARTSWITH("Matador, "Ma") = TRUE</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#CONTAINS" class="xref">CONTAINS</a> och läs mer om reguljära uttryck som stöds i <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm" target="_blank">dokumentationen om ytterligare funktioner</a>.</td></tr></tbody></table>

### STDEV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>STDEV(expression)</code></td></tr><tr><td>Definition</td><td>Returnerar den statistiska standardavvikelsen för alla värden i det angivna <code>&lt;expression&gt;</code> baserat på ett urval av populationen.</td></tr></tbody></table>

### STDEVP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>STDEVP(expression)</code></td></tr><tr><td>Definition</td><td>Returnerar den statistiska standardavvikelsen för alla värden i det angivna <code>&lt;expression&gt;</code> baserat på en ensidig population.</td></tr></tbody></table>

### STR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>STR(expression)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Sänder argumentet som en sträng.</td></tr><tr><td>Exempel</td><td><pre>STR([ID])</pre></td></tr></tbody></table>

### SUM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SUM(expression)</code></td></tr><tr><td>Definition</td><td>Returnerar summan av alla värden i <code>&lt;expression&gt;</code>. Null-värden ignoreras.</td></tr><tr><td>Obs!</td><td><code>SUM</code> kan endast användas med numeriska fält.</td></tr></tbody></table>

[Överst på sidan](#top)

## T

### TAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>TAN(number)</code><p>Argumentet <code>&lt;number&gt;</code> är vinkeln i radianer.</p></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar tangens för en vinkel.</td></tr><tr><td>Exempel</td><td><pre>TAN(PI ( )/4) = 1.0</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#ATAN2" class="xref">ATAN2</a></code>, <code><a href="#COT" class="xref">COT</a></code> och <code><a href="#PI" class="xref">PI</a></code>. Om du vill konvertera en vinkel från grader till radianer använder du <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### THEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>IF &lt;test1&gt; <b>THEN</b> &lt;then1&gt; 
							<br>[ELSEIF &lt;test2&gt; <b>THEN</b> &lt;then2&gt;...]
							<br>[ELSE &lt;default&gt;] 
						<br>END</code></td></tr><tr><td>Definition</td><td>En nödvändig del av ett <code>IF</code>-, <code>ELSEIF</code>- eller <code>CASE</code>-uttryck, som används för att definiera vilket resultat som ska returneras om ett specifikt värde eller test är sant.</td></tr><tr><td>Exempel</td><td><pre>IF [Season] = "Summer"&nbsp;<b>THEN</b>&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;<b>THEN</b>&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br>END</pre><p><i>”Om Season = Summer returneras Sandals. Om inte, titta på nästa uttryck. Om Season = Winter returneras Boots. Om inget av uttrycken är sant returneras Sneakers.”</i></p><pre>CASE [Season] <br>WHEN 'Summer' <b>THEN</b> 'Sandals' <br>WHEN 'Winter' <b>THEN</b> 'Boots' <br>ELSE 'Sneakers' <br>END</pre><p><i>”Titta på fältet Season. Om värdet är Summer returneras Sandals. Om värdet är Winter returneras Boots. Om inget av alternativen i beräkningen matchar det som finns i fältet Season returneras Sneakers.”</i></p></td></tr><tr><td>Obs!</td><td><p>Används med <a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> och <a href="#END" class="xref">END</a></p></td></tr></tbody></table>

### TIMESTAMP\_TO\_USEC

`TIMESTAMP_TO_USEC(expression)`

Stöds endast vid anslutning till Google BigQuery. Du hittar mer information i [Fler funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm).

### TLD

`TLD(string_url)`

Stöds endast vid anslutning till Google BigQuery. Du hittar mer information i [Fler funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm).

### TODAY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>TODAY()</code></td></tr><tr><td>Utdata</td><td>Datum</td></tr><tr><td>Definition</td><td>Returnerar aktuellt datum för det lokala systemet.</td></tr><tr><td>Exempel</td><td><pre>TODAY() = 1986-03-25</pre></td></tr><tr><td>Obs!</td><td><p><code>TODAY</code> tar inget argument.</p><p>Se även <code><a href="#NOW" class="xref">NOW</a></code>, en likartad beräkning som returnerar datum och tid istället för ett datum.</p><p>Om datakällan är en liveanslutning kan systemdatumet vara i en annan tidszon. Mer information om hur du hanterar detta finns i <a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=sv-se">Kunskapsbasen</a>.</p></td></tr></tbody></table>

### TOTAL

`TOTAL(expression)`

Mer information finns i [Funktioner för tabellberäkning](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm).

### TRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>TRIM(string)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar angiven <code>&lt;string&gt;</code> med inledande och efterföljande blanksteg borttagna.</td></tr><tr><td>Exempel</td><td><pre>TRIM(" Calculation ") = "Calculation"</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#LTRIM" class="xref">LTRIM</a> och <a href="#RTRIM" class="xref">RTRIM</a>.</td></tr></tbody></table>

[Överst på sidan](#top)

## U

### UPPER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>UPPER(string)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar angiven <code>&lt;string&gt;</code> med versaler.</td></tr><tr><td>Exempel</td><td><pre>UPPER("Calculation") = "CALCULATION"</pre></td></tr><tr><td>Obs!</td><td>Se även <a href="#PROPER" class="xref">PROPER</a> och <a href="#LOWER" class="xref">LOWER</a>.</td></tr></tbody></table>

### USEC\_TO\_TIMESTAMP

`USEC_TO_TIMESTAMP(expression)`

Stöds endast vid anslutning till Google BigQuery. Du hittar mer information i [Fler funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_additional.htm).

### USERDOMAIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>USERDOMAIN(&nbsp;)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar den aktuella användarens domän.</td></tr><tr><td>Obs!</td><td><p>Den här funktionen kontrollerar följande:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> och <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;den inloggade användarens användardomän</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: den lokala domänen om användaren befinner sig på en domän</li></ul></td></tr></tbody></table>

### USERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>USERNAME( )</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar den aktuella användarens användarnamn.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">USERNAME( )</pre><p>Detta returnerar användarnamnet på den inloggade användaren, till exempel ”hmyrer”.</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre><p>Om chefen ”hmyrer” är inloggad returnerar det här exemplet endast TRUE om fältet Manager i vyn innehåller ”hmyrer”.</p></td></tr><tr><td>Obs!</td><td><p>Den här funktionen kontrollerar följande:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> och <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;den inloggade användarens användarnamn</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: användarens lokala användarnamn eller nätverksanvändarnamn</li></ul><p><b>Användarfilter</b></p><p>När ett beräknat fält som <code>[Username field] = USERNAME( )</code> används som ett filter kan det användas för att skapa ett användarfilter som endast visar data som är relevanta för den person som är inloggad på servern.</p></td></tr></tbody></table>

### USER ATTRIBUTE-funktioner för JSON-webbtoken

- `USERATTRIBUTE('attribute_name')`
- `USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')`

Mer information finns i [Användarfunktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_user.htm).

[Överst på sidan](#top)

## V

### VAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>VAR(expression)</code></td></tr><tr><td>Definition</td><td>Returnerar den statistiska variansen för alla värden i det givna uttrycket baserat på ett urval av populationen.</td></tr></tbody></table>

### VARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>VARP(expression)</code></td></tr><tr><td>Definition</td><td>Returnerar den statistiska variansen för alla värden i det givna uttrycket på hela populationen.</td></tr></tbody></table>

[Överst på sidan](#top)

## W

### WEEK

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>WEEK(date)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Returnerar veckan för givet <code>&lt;date&gt;</code> som ett heltal.</td></tr><tr><td>Exempel</td><td><pre>WEEK(#1986-03-25#) = 13</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">Kvartal</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> och ISO-motsvarigheterna</td></tr></tbody></table>

### WHEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CASE &lt;expression&gt;<br><b>WHEN</b> &lt;value1&gt; THEN &lt;then1&gt;<br><b>WHEN</b> &lt;value2&gt; THEN &lt;then2&gt;<br>...<br>[ELSE &lt;default&gt;]<br>END</code></td></tr><tr><td>Definition</td><td>En nödvändig del av ett <code>CASE</code>-uttryck. Hittar det första <code>&lt;value&gt;</code> som matchar <code>&lt;expression&gt;</code> och returnerar motsvarande <code>&lt;then&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>CASE [Season] <br><b>WHEN</b> 'Summer' THEN 'Sandals' <br><b>WHEN</b> 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br>END</pre><p><i>”Titta på fältet Season. Om värdet är Summer returneras Sandals. Om värdet är Winter returneras Boots. Om inget av alternativen i beräkningen matchar det som finns i fältet Season returneras Sneakers.”</i></p></td></tr><tr><td>Obs!</td><td><p>Används med <a href="#CASE" class="xref">CASE</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> och <a href="#END" class="xref">END</a>.</p><p><code>CASE</code> har även stöd för konstruktionen <code>WHEN IN</code>, som i följande exempel:</p><pre xml:space="preserve">CASE &lt;expression&gt; <br><b>WHEN IN</b> &lt;set1&gt; THEN &lt;then1&gt; <br><b>WHEN IN</b> &lt;combinedfield&gt; THEN &lt;then2&gt; <br>... <br>ELSE &lt;default&gt; <br>END</pre><p>Värdena som <code>WHEN IN</code> jämförs med måste vara en uppsättning, en lista med bokstavliga värden eller ett kombinerat fält. Se även <a href="#IN" class="xref">IN</a>.</p></td></tr></tbody></table>

### WINDOW-tabellberäkningar

Mer information finns i [Funktioner för tabellberäkning](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_tablecalculation.htm).

- `WINDOW_AVG(expression, [start, end])`
- `WINDOW_CORR(expression1, expression2, [start, end])`
- `WINDOW_COUNT(expression, [start, end])`
- `WINDOW_COVAR(expression1, expression2, [start, end])`
- `WINDOW_COVARP(expression1, expression2, [start, end])`
- `WINDOW_MAX(expression, [start, end])`
- `WINDOW_MEDIAN(expression, [start, end])`
- `WINDOW_MIN(expression, [start, end])`
- `WINDOW_PERCENTILE(expression, number, [start, end])`
- `WINDOW_STDEV(expression, [start, end])`
- `WINDOW_STDEVP(expression, [start, end])`
- `WINDOW_SUM(expression, [start, end])`
- `WINDOW_VAR(expression, [start, end])`
- `WINDOW_VARP(expression, [start, end])`

[Överst på sidan](#top)

## X

### XPATH-funktioner

Stöds enbart vid anslutning till Hadoop Hive. Du hittar mer information i [Genomflödesfunktioner (RAWSQL)](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_passthrough.htm).

- `XPATH_BOOLEAN(XML string, XPath expression string)`
- `XPATH_DOUBLE(XML string, XPath expression string)`
- `XPATH_FLOAT(XML string, XPath expression string)`
- `XPATH_INT(XML string, XPath expression string)`
- `XPATH_LONG(XML string, XPath expression string)`
- `XPATH_SHORT(XML string, XPath expression string)`
- `XPATH_STRING(XML string, XPath expression string)`

[Överst på sidan](#top)

## Y

### YEAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>YEAR(date)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Returnerar året för givet <code>&lt;date&gt;</code> som ett heltal.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">YEAR(#1986-03-25#) = 1,986</pre></td></tr><tr><td>Obs!</td><td>Se även <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">Kvartal</a></code> och ISO-motsvarigheterna</td></tr></tbody></table>

[Överst på sidan](#top)

## Z

### ZN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ZN(expression)</code></td></tr><tr><td>Utdata</td><td>Beror på datatypen för <code>&lt;expression&gt;</code>, eller 0.</td></tr><tr><td>Definition</td><td>Returnerar <code>&lt;expression&gt;</code> om det inte är null. Annars returneras noll.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">ZN([Test Grade])</pre><p><i>”Om Test Grade inte är null returneras dess värde. Om Test Grade är null returneras 0.”</i></p></td></tr><tr><td>Obs!</td><td><p><code>ZN</code> är ett specialfall av <a href="#IFNULL" class="xref">IFNULL</a>, där alternativet om uttrycket är null alltid är 0 istället för att anges i beräkningen.</p><p><code>ZN</code> är särskilt användbart när du utför ytterligare beräkningar och ett null-värde skulle återge hela beräkningen som null. Men var försiktig när du tolkar de här resultaten, eftersom null inte alltid är synonymt med 0 och kan representera data som saknas.</p><p>Se även <a href="#ISNULL" class="xref">ISNULL</a>.</p></td></tr></tbody></table>

[Överst på sidan](#top)

## Se även

[Tableau-funktioner (efter kategori)](https://help.tableau.com/current/public/desktop/sv-se/functions_all_categories.htm)

[Funktioner i Tableau](https://help.tableau.com/current/public/desktop/sv-se/functions.htm)