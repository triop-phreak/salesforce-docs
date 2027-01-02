---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4eaa9f871613b097f2025641ad719040a9c39df03d71c6add93f24907d5ad552
title: Getalfuncties
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/functions_functions_number.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_number.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9637cd2a7ddeae48f939f3e0658320c29f3b04465c71bac1d1aa5fe4b9833404
description: Reference for Tableau number functions used in calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Getalfuncties

Dit artikel introduceert getalfuncties en hun gebruik in Tableau. Het laat ook zien hoe u een nummerberekening kunt maken aan de hand van een voorbeeld.

## Waarom getalfuncties gebruiken

Met getalfuncties kunt u berekeningen uitvoeren op de datawaarden in uw velden. Getalfuncties kunnen alleen worden gebruikt met velden die numerieke waarden bevatten. Zie [Datatypen](https://help.tableau.com/current/public/desktop/nl-nl/datafields_typesandroles_datatypes.htm) voor meer informatie.

U kunt bijvoorbeeld een veld hebben met waarden voor de variantie in uw budget met de naam Budgetvariantie. Een van die waarden zou -7 kunnen zijn. U kunt de ABS-functie gebruiken om de absolute waarde van dat getal en alle andere getallen in dat veld te retourneren.

De berekening zou er ongeveer als volgt uitzien:

`ABS[Budget Variance]`

En voor die waarde -7 zou de uitvoer 7 zijn.

## Getalfuncties beschikbaar in Tableau

### ABS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>ABS(number)</code></td></tr><tr><td>Uitvoer</td><td>Getal (positief)</td></tr><tr><td>Definitie</td><td>Retourneert de absolute waarde van een gegeven <code>&lt;number&gt;</code>.</td></tr><tr><td>Voorbeeld</td><td><pre>ABS(-7) = 7<br>ABS([Budget Variance])</pre><p>Het tweede voorbeeld retourneert de absolute waarde voor alle getallen in het veld Budgetafwijking.</p></td></tr><tr><td>Opmerkingen</td><td>Zie ook <code><a href="#SIGN" class="xref">SIGN</a></code>.</td></tr></tbody></table>

### ACOS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>ACOS(number)</code></td></tr><tr><td>Uitvoer</td><td>Getal (hoek in radialen)</td></tr><tr><td>Definitie</td><td>Retourneert de arccosinus (hoek) van een gegeven <code>&lt;number&gt;</code>.</td></tr><tr><td>Voorbeeld</td><td><pre>ACOS(-1) = 3.14159265358979</pre></td></tr><tr><td>Opmerkingen</td><td>De inverse functie, <code><a href="#COS" class="xref">COS</a></code>, neemt de hoek in radialen als argument en retourneert de cosinus.</td></tr></tbody></table>

### ASIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>ASIN(number)</code></td></tr><tr><td>Uitvoer</td><td>Getal (hoek in radialen)</td></tr><tr><td>Definitie</td><td>Retourneert de arccosinus (hoek) van een gegeven <code>&lt;number&gt;</code>.</td></tr><tr><td>Voorbeeld</td><td><pre>ASIN(1) = 1.5707963267949</pre></td></tr><tr><td>Opmerkingen</td><td>De inverse functie, <code><a href="#SIN" class="xref">SIN</a></code>, neemt de hoek in radialen als argument en retourneert de sinus.</td></tr></tbody></table>

### ATAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>ATAN(number)</code></td></tr><tr><td>Uitvoer</td><td>Getal (hoek in radialen)</td></tr><tr><td>Definitie</td><td>Retourneert de boogtangens (hoek) van een opgegeven <code>&lt;number&gt;</code>.</td></tr><tr><td>Voorbeeld</td><td><pre>ATAN(180) = 1.5652408283942</pre></td></tr><tr><td>Opmerkingen</td><td><p>De inverse functie, <code>TAN</code>, neemt de hoek in radialen als argument en retourneert de tangens.</p><p>Zie ook <code><a href="#ATAN2" class="xref">ATAN2</a></code> en <code><a href="#COT" class="xref">COT</a></code>.</p></td></tr></tbody></table>

### ATAN2

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>ATAN2(y number, x number)</code></td></tr><tr><td>Uitvoer</td><td>Getal (hoek in radialen)</td></tr><tr><td>Definitie</td><td>Retourneert de boogtangens van twee opgegeven getallen (x en y). Het resultaat is in radialen.</td></tr><tr><td>Voorbeeld</td><td><pre>ATAN2(2, 1) = 1.10714871779409</pre></td></tr><tr><td>Opmerkingen</td><td>Zie ook <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> en <code><a href="#COT" class="xref">COT</a></code>.</td></tr></tbody></table>

### CEILING

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>CEILING(number)</code></td></tr><tr><td>Uitvoer</td><td>Geheel getal</td></tr><tr><td>Definitie</td><td>Rondt een <code>&lt;number&gt;</code> af tot het dichtstbijzijnde gehele getal met dezelfde of hogere waarde.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">CEILING(2.1) = 3</pre></td></tr><tr><td>Opmerkingen</td><td>Zie ook <code><a href="#FLOOR" class="xref">FLOOR</a></code> en <code><a href="#ROUND" class="xref">ROUND</a></code>.</td></tr><tr><td>Beperkingen van de database</td><td><p><code>CEILING</code> is beschikbaar via de volgende connectors: Microsoft Excel, Text File, Statistical File, Published Data Source, Amazon EMR Hadoop Hive, Amazon Redshift, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL&nbsp;Server, Salesforce, Spark&nbsp;SQL.</p></td></tr></tbody></table>

### COS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>COS(number)</code><p>Het getalargument is de hoek in radialen.</p></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Retourneert de cosinus van een hoek.</td></tr><tr><td>Voorbeeld</td><td><pre>COS(PI( ) /4) = 0.707106781186548</pre></td></tr><tr><td>Opmerkingen</td><td><p>De inverse functie, <code><a href="#ACOS" class="xref">ACOS</a></code>, neemt de cosinus als argument en retourneert de hoek in radialen.</p><p>Zie ook <code><a href="#PI" class="xref">PI</a></code>. Om een hoek van graden naar radialen om te zetten, gebruikt u <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</p></td></tr></tbody></table>

### COT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>COT(number)</code><p>Het getalargument is de hoek in radialen.</p></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Retourneert de cotangens van een hoek.</td></tr><tr><td>Voorbeeld</td><td><pre>COT(PI( ) /4) = 1</pre></td></tr><tr><td>Opmerkingen</td><td>Zie ook <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> en <code><a href="#PI" class="xref">PI</a></code>. Om een hoek van graden naar radialen om te zetten, gebruikt u <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### DEGREES

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>DEGREES(number)</code><p>Het getalargument is de hoek in radialen.</p></td></tr><tr><td>Uitvoer</td><td>Getal (graden)</td></tr><tr><td>Definitie</td><td>Converteert een hoek van radialen in graden.</td></tr><tr><td>Voorbeeld</td><td><pre>DEGREES(PI( )/4) = 45.0</pre></td></tr><tr><td>Opmerkingen</td><td><p>De inverse functie, <code><a href="#RADIANS" class="xref">RADIANS</a></code>, neemt een hoek in graden en retourneert de hoek in radialen.</p><p>Zie ook <code><a href="#PI" class="xref">PI</a>()</code>.</p></td></tr></tbody></table>

### DIV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>DIV(integer1, integer2)</code></td></tr><tr><td>Uitvoer</td><td>Geheel getal</td></tr><tr><td>Definitie</td><td>Retourneert het gedeelte geheel getal van een divisiebewerking, waarin <code>&lt;integer1&gt;</code> wordt gedeeld door <code>&lt;integer2&gt;</code>.</td></tr><tr><td>Voorbeeld</td><td><pre>DIV(11,2) = 5</pre></td></tr></tbody></table>

### EXP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>EXP(number)</code></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Retourneert e tot de macht van een gegeven <code>&lt;number&gt;</code>.</td></tr><tr><td>Voorbeeld</td><td><pre>EXP(2) = 7.389<br>EXP(-[Growth Rate]*[Time])</pre></td></tr><tr><td>Opmerkingen</td><td>Zie ook <code><a href="#LN" class="xref">LN</a></code>.</td></tr></tbody></table>

### FLOOR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>FLOOR(number)</code></td></tr><tr><td>Uitvoer</td><td>Geheel getal</td></tr><tr><td>Definitie</td><td>Rondt een getal af tot het dichtstbijzijnde gehele <code>&lt;number&gt;</code> met dezelfde of lagere waarde.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">FLOOR(7.9) = 7</pre></td></tr><tr><td>Opmerkingen</td><td>Zie ook <code><a href="#CEILING" class="xref">CEILING</a></code> en <code><a href="#ROUND" class="xref">ROUND</a></code>.</td></tr><tr><td>Beperkingen van de database</td><td><p><code>FLOOR</code> is beschikbaar via de volgende connectors: Microsoft Excel, Text File, Statistical File, Published Data Source, Amazon EMR Hadoop Hive, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL&nbsp;Server, Salesforce, Spark&nbsp;SQL.</p></td></tr></tbody></table>

### HEXBINX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>HEXBINX(number, number)</code></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Wijst een x, y-coördinaat toe aan de x-coördinaat van de dichtstbijzijnde zeshoekige bin. De bins hebben een zijlengte van 1, dus de invoer moet mogelijk dienovereenkomstig worden geschaald.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">HEXBINX([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>Opmerkingen</td><td><code>HEXBINX </code>en <code><a href="#HEXBINY" class="xref">HEXBINY</a></code> zijn functies voor bins en tekenen bij zeshoekige bins. Zeshoekige bins zijn een efficiënte en elegante optie voor het visualiseren van data in een x/y-vlak, zoals een kaart. Omdat de bins zeshoekig zijn, benadert elke bin vrijwel een cirkel en wordt de variatie in de afstand van het datapunt tot het midden van de bin tot een minimum beperkt. Hierdoor wordt de clustering nauwkeuriger en meer informatief.</td></tr></tbody></table>

### HEXBINY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>HEXBINY(number, number)</code></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Wijst een x, y-coördinaat toe aan de y-coördinaat van de dichtstbijzijnde zeshoekige bin. De bins hebben een zijlengte van 1, dus de invoer moet mogelijk dienovereenkomstig worden geschaald.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">HEXBINY([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>Opmerkingen</td><td>Zie ook <code><a href="#HEXBINX" class="xref">HEXBINX</a></code>.</td></tr></tbody></table>

### LN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>LN(number)</code></td></tr><tr><td>Uitvoer</td><td><p>Getal</p><p>De uitvoer is <code>Null</code> als het argument kleiner dan of gelijk aan nul is.</p></td></tr><tr><td>Definitie</td><td>Retourneert de natuurlijke logaritme van een <code>&lt;number&gt;</code>.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">LN(50) = 3.912023005</pre></td></tr><tr><td>Opmerkingen</td><td>Zie ook <code><a href="#EXP" class="xref">EXP</a></code> en <code><a href="#LOG" class="xref">LOG</a></code>.</td></tr></tbody></table>

### LOG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>LOG(number, [base])</code><p>Als het optionele basisargument niet aanwezig is, wordt basis 10 gebruikt.</p></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Retourneert de logaritme van een getal voor de opgegeven basis.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">LOG(16,4) = 2</pre></td></tr><tr><td>Opmerkingen</td><td>Zie ook <code><a href="#POWER" class="xref">POWER</a></code> <code><a href="#LN" class="xref">LN</a></code>.</td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>MAX(expression)</code> of <code>MAX(expr1, expr2)</code></td></tr><tr><td>Uitvoer</td><td>Hetzelfde datatype als het argument, of <code>NULL&nbsp;</code>als een deel van het argument nul is.</td></tr><tr><td>Definitie</td><td><p>Retourneert het maximum van de twee argumenten. Deze moeten van hetzelfde datatype zijn.</p><p><code>MAX</code> kan ook worden toegepast op een enkel veld als een aggregatie.</p></td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>Opmerkingen</td><td><p><b>Bij tekenreeksen</b></p><p><code>MAX</code> is meestal de waarde die als laatste in alfabetische volgorde staat.</p><p class="note">Bij databronnen van een database is de tekenreekswaarde <code>MAX</code> de hoogste in de sorteervolgorde die door de database voor die kolom is gedefinieerd.</p><p><b>Bij datums</b></p><p>Bij datums is <code>MAX</code> de meest recente datum. Als <code>MAX</code> een aggregatie is, heeft resultaat geen datumhiërarchie. Als <code>MAX</code> een vergelijking is, behoudt het resultaat de datumhiërarchie.</p><p><b>Als een aggregatie</b></p><p><code>MAX(expression)</code> is een geaggregeerde functie en retourneert één geaggregeerd resultaat. Dit wordt weergegeven als <code>AGG(expression)</code> in de visualisatie.</p><p><b>Ter vergelijking</b></p><p><code>MAX(expr1, expr2)</code> vergelijkt de twee waarden en retourneert een waarde op rijniveau.</p><p>Zie ook <code><a href="#MIN" class="xref">MIN</a></code>.</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>MIN(expression)</code> of <code>MIN(expr1, expr2)</code></td></tr><tr><td>Uitvoer</td><td>Hetzelfde datatype als het argument, of <code>NULL&nbsp;</code>als een deel van het argument nul is.</td></tr><tr><td>Definitie</td><td><p>Retourneert het minimum van de twee argumenten, die van hetzelfde datatype moeten zijn.</p><p><code>MIN </code>kan ook worden toegepast op een enkel veld als een aggregatie.</p></td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>Opmerkingen</td><td><p><b>Bij tekenreeksen</b></p><p><code>MIN</code> is meestal de waarde die in alfabetische volgorde als eerste voorkomt.</p><p class="note">Bij databronnen van een database is de tekenreekswaarde <code>MIN</code> de laagste in de sorteervolgorde die door de database voor die kolom is gedefinieerd.</p><p><b>Bij datums</b></p><p>Bij datums is <code>MIN</code> de vroegste datum. Als <code>MIN</code> een aggregatie is, heeft resultaat geen datumhiërarchie. Als <code>MIN</code> een vergelijking is, behoudt het resultaat de datumhiërarchie.</p><p><b>Als een aggregatie</b></p><p><code>MIN(expression)</code> is een geaggregeerde functie en retourneert één geaggregeerd resultaat. Dit wordt weergegeven als <code>AGG(expression)</code> in de visualisatie.</p><p><b>Ter vergelijking</b></p><p><code>MIN(expr1, expr2)</code> vergelijkt de twee waarden en retourneert een waarde op rijniveau.</p><p>Zie ook <code><a href="#MAX" class="xref">MAX</a></code>.</p></td></tr></tbody></table>

### PI

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>PI()</code></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Retourneert de numerieke constante pi: 3,14159...</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">PI()&nbsp;= 3.14159</pre></td></tr><tr><td>Opmerkingen</td><td>Handig voor trigonometrische functies waarvan de invoer in radialen is. Zie ook <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### POWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>POWER(number, power)</code></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Verhoogt een <code>&lt;number&gt;</code> naar de opgegeven <code>&lt;power&gt;</code>.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">POWER(5,3) = 125<br>POWER([Temperature], 2)</pre></td></tr><tr><td>Opmerkingen</td><td>U kunt ook het symbool ^ gebruiken, zoals <code>5^3 = POWER(5,3) = 125</code><p>Zie ook <code><a href="#EXP" class="xref">EXP</a></code>, <code><a href="#LOG" class="xref">LOG</a></code> en <code><a href="#SQUARE" class="xref">SQUARE</a></code>.</p></td></tr></tbody></table>

### RADIANS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>RADIANS(number)</code></td></tr><tr><td>Uitvoer</td><td>Getal (hoek in radialen)</td></tr><tr><td>Definitie</td><td>Converteert een gegeven <code>&lt;number&gt;</code> van graden naar radialen.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">RADIANS(180) = 3.14159</pre></td></tr><tr><td>Opmerkingen</td><td>De inverse functie, <code><a href="#DEGREES" class="xref">DEGREES</a></code>, neemt een hoek in radialen en retourneert de hoek in graden.</td></tr></tbody></table>

### ROUND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>ROUND(number, [decimals])</code></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td><p>Rondt een <code>&lt;number&gt;</code> af tot een bepaald aantal cijfers.</p><p>Het optionele argument <code>decimals</code> geeft aan hoeveel decimalen in het eindresultaat moeten worden opgenomen. Als <code>decimals</code> wordt weggelaten, wordt het getal afgerond op het dichtstbijzijnde gehele getal.</p></td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">ROUND(1/3, 2) = 0.33</pre></td></tr><tr><td>Opmerkingen</td><td><p>Bij sommige databases, zoals SQL Server, is het mogelijk om een negatieve lengte op te geven. Hierbij rondt -1 een getal af op tientallen, -2 op honderdtallen, enzovoort. Dit geldt niet voor alle databases. Voor Excel en Access geldt dit bijvoorbeeld niet.</p><blockquote><p>[!TIP]</p><p>Omdat <code>ROUND</code> problemen kan ondervinden vanwege de onderliggende drijvendekommarepresentatie van getallen, zoals 9,405 afgerond naar 9,40, kan het daarom beter zijn om <a href="https://help.tableau.com/current/pro/desktop/nl-nl/formatting_specific_numbers.htm">het getal te formatteren</a> naar het gewenste aantal decimalen in plaats van af te ronden. Als u 9,405 opmaakt met twee decimalen, krijgt u het verwachte resultaat 9,41.</p></blockquote><p>Zie ook <code><a href="#CEILING" class="xref">CEILING</a></code> en <code><a href="#FLOOR" class="xref">FLOOR</a></code>.</p></td></tr></tbody></table>

### SIGN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>SIGN(number)</code></td></tr><tr><td>Uitvoer</td><td>-1, 0 of 1</td></tr><tr><td>Definitie</td><td>Retourneert het teken van een getal <code>&lt;number&gt;</code>: de mogelijke retourwaarden zijn -1 als het getal positief is, 0 als het getal nul is of 1 als het getal positief is.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">SIGN(AVG(Profit)) = -1</pre></td></tr><tr><td>Opmerkingen</td><td>Zie ook <code><a href="#ABS" class="xref">ABS</a></code>.</td></tr></tbody></table>

### SIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>SIN(number)</code><p>Het getalargument is de hoek in radialen.</p></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Retourneert de sinus van een hoek.</td></tr><tr><td>Voorbeeld</td><td><pre>SIN(0) = 1.0<br>SIN(PI( )/4) = 0.707106781186548</pre></td></tr><tr><td>Opmerkingen</td><td><p>De inverse functie, <code><a href="#ASIN" class="xref">ASIN</a></code>, neemt de sinus als het argument en retourneert de hoek in radialen.</p><p>Zie ook <code><a href="#PI" class="xref">PI</a></code>. Om een hoek van graden naar radialen om te zetten, gebruikt u <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</p></td></tr></tbody></table>

### SQRT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>SQRT(number)</code></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Retourneert de vierkantswortel van een <code>&lt;number&gt;</code>.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">SQRT(25) = 5</pre></td></tr><tr><td>Opmerkingen</td><td>Zie ook <code><a href="#SQUARE" class="xref">SQUARE</a></code>.</td></tr></tbody></table>

### SQUARE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>SQUARE(number)</code></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Retourneert het kwadraat van een <code>&lt;number&gt;</code>.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">SQUARE(5) = 25</pre></td></tr><tr><td>Opmerkingen</td><td>Zie ook <code><a href="#SQRT" class="xref">SQRT</a></code> en <code><a href="#POWER" class="xref">POWER</a></code>.</td></tr></tbody></table>

### TAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>TAN(number)</code><p>Het getalargument is de hoek in radialen.</p></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Retourneert de tangens van een hoek.</td></tr><tr><td>Voorbeeld</td><td><pre>TAN(PI ( )/4) = 1.0</pre></td></tr><tr><td>Opmerkingen</td><td>Zie ook <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#ATAN2" class="xref">ATAN2</a></code>,<code><a href="#COT" class="xref">COT</a></code> en <code><a href="#PI" class="xref">PI</a></code>. Om een hoek van graden naar radialen om te zetten, gebruikt u <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### ZN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>ZN(expression)</code></td></tr><tr><td>Uitvoer</td><td>Elke expressie, of 0</td></tr><tr><td>Definitie</td><td><p>Retourneert de <code>&lt;expression&gt;</code> als deze niet null is. Anders wordt nul geretourneerd.</p><p>Gebruik deze functie om null-waarden te vervangen door nullen.</p></td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">ZN(Grade) = 0</pre></td></tr><tr><td>Opmerkingen</td><td>Dit is een zeer nuttige functie wanneer u in een berekening velden gebruikt die mogelijk nullen bevatten. Door het veld te omgeven met <code>ZN</code> kunt u fouten voorkomen die ontstaan door het rekenen met nullen.</td></tr></tbody></table>  

## Een nummerberekening maken

Volg de onderstaande stappen om te leren hoe u een nummerberekening maakt.

1. Maak in Tableau Desktop verbinding met de opgeslagen databron **Voorbeeld - Superstore**, die bij Tableau wordt geleverd.
2. Navigeer naar een werkblad en selecteer Analyse \> Berekend veld maken.
3. Doe het volgende in de berekeningseditor die wordt geopend:

- Noem het berekende veld Minimale verkooptransactie
- Voer de volgende formule in:
    
    `MIN(Sales)`
- Klik op OK als u klaar bent.

De nieuwe nummerberekening verschijnt onder **Meetwaarden** in het deelvenster **Data**. Net als uw andere velden kunt u deze in een of meer visualisaties gebruiken.

Wanneer Minimumverkoop op Tekst op de kaart Markeringen in het werkblad wordt geplaatst, wordt de naam ervan gewijzigd **naar AGG (minimale verkoop)**. Dit geeft aan dat het niet verder kan worden geaggregeerd, omdat het al is geaggregeerd tot het laagste detailniveau (de kleinste verkoopwaarde voor alle records).

In dit voorbeeld ziet u de minimale verkoopcijfers per categorie.

![Een tabel met categorieën en de bijbehorende waarden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/number_function1.png)

Wanneer u een subcategorie in beeld brengt, worden de minimale verkopen voor elke subcategorie weergegeven.

![Een tabel met de hoeveelheid items binnen verschillende categorieën en subcategorieën.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/number_function2.png)

## Zie ook

[Functies in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/functions.htm)

[Tableau-functies (alfabetische lijst)](https://help.tableau.com/current/public/desktop/nl-nl/functions_all_alphabetical.htm)

[Tableau-functies (op categorie)](https://help.tableau.com/current/public/desktop/nl-nl/functions_all_categories.htm)

[Berekeningen opstellen in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/functions_operators.htm)