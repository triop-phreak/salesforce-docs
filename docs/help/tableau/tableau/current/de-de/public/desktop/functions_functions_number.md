---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19ef6ad2d28d365b5015e80bd6eacf9ac1aa8ec5b45ef321dcf8339586113f55
title: Zahlenfunktionen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/functions_functions_number.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/functions_functions_number.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cbfe7f83ef063e0b7016af0e20c0044eaceb51a7cf9040d58e6bd98e363ea725
description: Reference for Tableau number functions used in calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Zahlenfunktionen

In diesem Artikel werden Zahlenfunktionen sowie deren Nutzen in Tableau vorgestellt. Außerdem wird das Erstellen einer Zahlenberechnung anhand eines Beispiels dargestellt .

## Warum werden Zahlenfunktionen verwendet?

Zahlenfunktionen erlauben Ihnen, Berechnungen für die Datenwerte in Ihren Feldern auszuführen. Zahlenfunktionen können nur mit Feldern verwendet werden, die numerische Werte enthalten. Weitere Informationen finden Sie unter [Datentypen](https://help.tableau.com/current/public/desktop/de-de/datafields_typesandroles_datatypes.htm).

Beispiel: Sie haben ein Feld, das Werte für die Varianz in Ihrem Budget enthält. Dieses Feld heißt Budgetvarianz. Einer dieser Werte ist beispielsweise -7. Sie können die ABS-Funktion verwenden, um den absoluten Wert dieser Zahl sowie aller anderen Zahlen im jeweiligen Feld zurückgeben zu lassen.

Die Berechnung sieht in etwa so aus:

`ABS[Budget Variance]`

Und für diesen Wert von -7 wäre die Ausgabe 7.

## In Tableau verfügbare Zahlenfunktionen

### ABS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ABS(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl (positiv)</td></tr><tr><td>Definition</td><td>Gibt den absoluten Wert der jeweiligen Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>ABS(-7) = 7<br>ABS([Budget Variance])</pre><p>Das zweite Beispiel gibt den absoluten Wert für alle im Feld "Budget Variance" (Budgetabweichung) enthaltenen Zahlen zurück.</p></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#SIGN" class="xref">SIGN</a></code>.</td></tr></tbody></table>

### ACOS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ACOS(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl (Winkel im Bogenmaß)</td></tr><tr><td>Definition</td><td>Gibt den Arkuskosinus (Winkel) der gegebenen Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>ACOS(-1) = 3.14159265358979</pre></td></tr><tr><td>Hinweise</td><td>Die Umkehrfunktion <code><a href="#COS" class="xref">COS</a></code> nimmt den Winkel im Bogenmaß als Argument und gibt den Kosinus zurück.</td></tr></tbody></table>

### ASIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ASIN(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl (Winkel im Bogenmaß)</td></tr><tr><td>Definition</td><td>Gibt den Arkussinus (Winkel) einer gegebenen Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>ASIN(1) = 1.5707963267949</pre></td></tr><tr><td>Hinweise</td><td>Die Umkehrfunktion <code><a href="#SIN" class="xref">SIN</a></code> nimmt den Winkel im Bogenmaß als Argument und gibt den Sinus zurück.</td></tr></tbody></table>

### ATAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ATAN(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl (Winkel im Bogenmaß)</td></tr><tr><td>Definition</td><td>Gibt den Arkustangens (Winkel) einer gegebenen Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>ATAN(180) = 1.5652408283942</pre></td></tr><tr><td>Hinweise</td><td><p>Die Umkehrfunktion <code>TAN</code> verwendet den Winkel im Bogenmaß als Argument und gibt den Tangens zurück.</p><p>Siehe auch <code><a href="#ATAN2" class="xref">ATAN2</a></code> und <code><a href="#COT" class="xref">COT</a></code>.</p></td></tr></tbody></table>

### ATAN2

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ATAN2(y number, x number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl (Winkel im Bogenmaß)</td></tr><tr><td>Definition</td><td>Gibt den Arkustangens (Winkel) zwischen zwei Zahlen (x und y) zurück. Das Ergebnis wird im Bogenmaß (Radiant) angegeben.</td></tr><tr><td>Beispiel</td><td><pre>ATAN2(2, 1) = 1.10714871779409</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> und <code><a href="#COT" class="xref">COT</a></code>.</td></tr></tbody></table>

### CEILING

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CEILING(number)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Rundet eine Zahl (<code>&lt;number&gt;</code>) auf die nächste Ganzzahl desselben oder höheren Werts auf.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">CEILING(2.1) = 3</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#FLOOR" class="xref">FLOOR</a></code> und <code><a href="#ROUND" class="xref">ROUND</a></code>.</td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p><code>CEILING</code> ist über die folgenden Connectoren verfügbar: Microsoft Excel, Textdatei, statistische Datei, veröffentlichte Datenquelle, Amazon EMR Hadoop Hive, Amazon Redshift, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL&nbsp;Server, Salesforce, Spark&nbsp;SQL.</p></td></tr></tbody></table>

### COS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COS(number)</code><p>Das Zahlenargument ist der Winkel im Bogenmaß.</p></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt den Kosinus eines Winkels zurück.</td></tr><tr><td>Beispiel</td><td><pre>COS(PI( ) /4) = 0.707106781186548</pre></td></tr><tr><td>Hinweise</td><td><p>Die Umkehrfunktion <code><a href="#ACOS" class="xref">ACOS</a></code> nimmt den Kosinus als Argument und gibt den Winkel im Bogenmaß zurück.</p><p>Siehe auch <code><a href="#PI" class="xref">PI</a></code>. Um einen Winkel von Grad in Bogenmaß umzurechnen, verwenden Sie <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</p></td></tr></tbody></table>

### COT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COT(number)</code><p>Das Zahlenargument ist der Winkel im Bogenmaß.</p></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt den Kotangens eines Winkels zurück.</td></tr><tr><td>Beispiel</td><td><pre>COT(PI( ) /4) = 1</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> und <code><a href="#PI" class="xref">PI</a></code>. Um einen Winkel von Grad in Bogenmaß umzurechnen, verwenden Sie <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### DEGREES

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DEGREES(number)</code><p>Das Zahlenargument ist der Winkel im Bogenmaß.</p></td></tr><tr><td>Ausgabe</td><td>Zahl (Grad)</td></tr><tr><td>Definition</td><td>Wandelt einen Winkel im Bogenmaß in Grad um.</td></tr><tr><td>Beispiel</td><td><pre>DEGREES(PI( )/4) = 45.0</pre></td></tr><tr><td>Hinweise</td><td><p>Die Umkehrfunktion <code><a href="#RADIANS" class="xref">RADIANS</a></code> nimmt einen Winkel in Grad und gibt den Winkel im Bogenmaß zurück.</p><p>Siehe auch <code><a href="#PI" class="xref">PI</a>()</code>.</p></td></tr></tbody></table>

### DIV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DIV(integer1, integer2)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Gibt den Ganzzahl-Teil einer Division zurück, bei der <code>&lt;integer1&gt;</code> durch <code>&lt;integer2&gt;</code> geteilt wird.</td></tr><tr><td>Beispiel</td><td><pre>DIV(11,2) = 5</pre></td></tr></tbody></table>

### EXP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>EXP(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt "e" potenziert mit der angegebenen Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>EXP(2) = 7.389<br>EXP(-[Growth Rate]*[Time])</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#LN" class="xref">LN</a></code>.</td></tr></tbody></table>

### FLOOR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FLOOR(number)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Rundet eine Zahl auf die nächste Zahl (<code>&lt;number&gt;</code>) desselben oder eines niedrigeren Werts ab.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">FLOOR(7.9) = 7</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#CEILING" class="xref">CEILING</a></code> und <code><a href="#ROUND" class="xref">ROUND</a></code>.</td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p><code>FLOOR</code> ist über die folgenden Connectoren verfügbar: Microsoft Excel, Textdatei, statistische Datei, veröffentlichte Datenquelle, Amazon EMR Hadoop Hive, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL&nbsp;Server, Salesforce, Spark&nbsp;SQL.</p></td></tr></tbody></table>

### HEXBINX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>HEXBINX(number, number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Ordnet eine x-, y-Koordinate der x-Koordinate der nächsten hexagonalen Partition zu. Die Partitionen verfügen über eine Seitenlänge von 1, daher müssen die Eingaben möglicherweise entsprechend skaliert werden.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">HEXBINX([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>Hinweise</td><td><code>HEXBINX </code>und <code><a href="#HEXBINY" class="xref">HEXBINY</a></code> sind Binning- und Plottingfunktionen für hexagonale Partitionen. Hexagonale Partitionen sind eine effiziente und elegante Möglichkeit, Daten in einer x-/y-Ebene, beispielsweise eine Karte, zu visualisieren. Da die Partitionen hexagonal sind, nähert sich jede Partition eng an einen Kreis an und minimiert die Variation in der Entfernung vom Datenpunkt zum Zentrum der Partition. Dadurch wird die Gruppierung genauer und aussagekräftiger.</td></tr></tbody></table>

### HEXBINY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>HEXBINY(number, number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Ordnet eine x-, y-Koordinate der y-Koordinate der nächsten hexagonalen Partition zu. Die Partitionen verfügen über eine Seitenlänge von 1, daher müssen die Eingaben möglicherweise entsprechend skaliert werden.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">HEXBINY([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#HEXBINX" class="xref">HEXBINX</a></code>.</td></tr></tbody></table>

### LN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LN(number)</code></td></tr><tr><td>Ausgabe</td><td><p>Zahl</p><p>Die Ausgabe ist <code>Null</code>, wenn das Argument kleiner oder gleich Null ist.</p></td></tr><tr><td>Definition</td><td>Gibt den natürlichen Logarithmus einer Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">LN(50) = 3.912023005</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#EXP" class="xref">EXP</a></code> und <code><a href="#LOG" class="xref">LOG</a></code>.</td></tr></tbody></table>

### LOG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LOG(number, [base])</code><p>Wenn das optionale Basisargument nicht vorhanden ist, wird Basis 10 verwendet.</p></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt den Logarithmus einer Zahl zur Basis zurück.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">LOG(16,4) = 2</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#POWER" class="xref">POWER</a></code> <code><a href="#LN" class="xref">LN</a></code>.</td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAX(expression)</code> oder <code>MAX(expr1, expr2)</code></td></tr><tr><td>Ausgabe</td><td>Gleicher Datentyp wie das Argument oder <code>NULL&nbsp;</code>, wenn ein Teil des Arguments null ist.</td></tr><tr><td>Definition</td><td><p>Gibt den Maximalwert der zwei Argumente zurück, die vom selben Datentyp sein müssen.</p><p><code>MAX</code> kann auch auf ein einzelnes Feld als Aggregation angewendet werden.</p></td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>Hinweise</td><td><p><b>Für Zeichenfolgen</b></p><p><code>MAX</code> ist normalerweise der Wert, der in alphabetischer Reihenfolge an letzter Stelle steht.</p><p class="note">Bei Datenquellen einer Datenbank ist der Zeichenfolgenwert <code>MAX</code> in der Sortierfolge am höchsten und wird von der Datenbank für diese Spalte definiert.</p><p><b>Für Datumsangaben</b></p><p>Für Datumsangaben ist <code>MAX</code> das aktuellste Datum. Wenn <code>MAX</code> eine Aggregation ist, weist das Ergebnis keine Datumshierarchie auf. Wenn <code>MAX</code> ein Vergleich ist, behält das Ergebnis die Datumshierarchie bei.</p><p><b>Als Aggregation</b></p><p><code>MAX(expression)</code> ist eine Aggregatfunktion und gibt ein einziges aggregiertes Ergebnis zurück. Dieses wird in der Visualisierung als <code>AGG(expression)</code> angezeigt.</p><p><b>Als Vergleich</b></p><p><code>MAX(expr1, expr2)</code> vergleicht die beiden Werte und gibt einen Wert auf Zeilenebene zurück.</p><p>Siehe auch <code><a href="#MIN" class="xref">MIN</a></code>.</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MIN(expression)</code> oder <code>MIN(expr1, expr2)</code></td></tr><tr><td>Ausgabe</td><td>Gleicher Datentyp wie das Argument oder <code>NULL&nbsp;</code>, wenn ein Teil des Arguments null ist.</td></tr><tr><td>Definition</td><td><p>Gibt den Minimalwert der zwei Argumente zurück, die vom selben Datentyp sein müssen.</p><p><code>MIN </code> kann auch auf ein einzelnes Feld als Aggregation angewendet werden.</p></td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>Hinweise</td><td><p><b>Für Zeichenfolgen</b></p><p><code>MIN</code> ist normalerweise der Wert, der in alphabetischer Reihenfolge an erster Stelle steht.</p><p class="note">Bei Datenquellen einer Datenbank ist der Zeichenfolgenwert <code>MIN</code> in der Sortierfolge am niedrigsten und wird von der Datenbank für diese Spalte definiert.</p><p><b>Für Datumsangaben</b></p><p>Für Datumsangaben ist <code>MIN</code> das früheste Datum. Wenn <code>MIN</code> eine Aggregation ist, weist das Ergebnis keine Datumshierarchie auf. Wenn <code>MIN</code> ein Vergleich ist, behält das Ergebnis die Datumshierarchie bei.</p><p><b>Als Aggregation</b></p><p><code>MIN(expression)</code> ist eine Aggregatfunktion und gibt ein einziges aggregiertes Ergebnis zurück. Dieses wird in der Visualisierung als <code>AGG(expression)</code> angezeigt.</p><p><b>Als Vergleich</b></p><p><code>MIN(expr1, expr2)</code> vergleicht die beiden Werte und gibt einen Wert auf Zeilenebene zurück.</p><p>Siehe auch <code><a href="#MAX" class="xref">MAX</a></code>.</p></td></tr></tbody></table>

### PI

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>PI()</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt die numerische Konstante Pi (Kreiszahl) zurück: 3,14159.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">PI()&nbsp;= 3.14159</pre></td></tr><tr><td>Hinweise</td><td>Nützlich für Trig-Funktionen, deren Eingabe im Bogenmaß erfolgt. Siehe auch <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### POWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>POWER(number, power)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Potenziert die Zahl (<code>&lt;number&gt;</code>) mit dem Exponenten (<code>&lt;power&gt;</code>).</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">POWER(5,3) = 125<br>POWER([Temperature], 2)</pre></td></tr><tr><td>Hinweise</td><td>Sie können auch das Symbol ^ verwenden (z.&nbsp;B. <code>5^3 = POWER(5,3) = 125</code>).<p>Siehe auch <code><a href="#EXP" class="xref">EXP</a></code>, <code><a href="#LOG" class="xref">LOG</a></code> und <code><a href="#SQUARE" class="xref">SQUARE</a></code>.</p></td></tr></tbody></table>

### RADIANS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>RADIANS(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl (Winkel im Bogenmaß)</td></tr><tr><td>Definition</td><td>Wandelt eine in Grad angegebene Zahl (<code>&lt;number&gt;</code>) in Bogenmaß (Radiant) um.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">RADIANS(180) = 3.14159</pre></td></tr><tr><td>Hinweise</td><td>Die Umkehrfunktion <code><a href="#DEGREES" class="xref">DEGREES</a></code> nimmt einen Winkel im Bogenmaß und gibt den Winkel in Grad zurück.</td></tr></tbody></table>

### ROUND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ROUND(number, [decimals])</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td><p>Rundet eine Zahl (<code>&lt;number&gt;</code>) auf eine bestimmte Anzahl an Dezimalstellen.</p><p>Das optionale Argument <code>decimals</code> gibt an, wie viele dezimale Genauigkeitspunkte im Endergebnis einbezogen werden. Fehlt <code>decimals</code>, so wird die Zahl auf die nächste ganze Zahl gerundet.</p></td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">ROUND(1/3, 2) = 0.33</pre></td></tr><tr><td>Hinweise</td><td><p>Einige Datenbanken wie SQL Server ermöglichen die Angabe einer negativen Länge, wobei -1 Zahlen auf 10er, -2 Zahlen auf 100er usw. rundet. Dies trifft nicht auf alle Datenbanken zu. Es gilt beispielsweise nicht für Excel oder Access.</p><blockquote><p>[!TIP]</p><p><b>Tipp</b>: Da <code>ROUND</code> wegen der zugrunde liegenden Fließkommadarstellung von Zahlen Probleme verursachen kann (so wird beispielsweise 9,405 auf 9,40 gerundet), wäre es vielleicht vorzuziehen, die Zahl auf die gewünschte Anzahl von Dezimalstellen <a href="https://help.tableau.com/current/pro/desktop/de-de/formatting_specific_numbers.htm">zu formatieren</a>, anstatt sie zu runden. Wenn 9,405 auf zwei Dezimalstellen formatiert wird, würde dies den erwarteten Wert von 9,41 ergeben.</p></blockquote><p>Siehe auch <code><a href="#CEILING" class="xref">CEILING</a></code> und <code><a href="#FLOOR" class="xref">FLOOR</a></code>.</p></td></tr></tbody></table>

### SIGN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SIGN(number)</code></td></tr><tr><td>Ausgabe</td><td>-1, 0 oder 1</td></tr><tr><td>Definition</td><td>Gibt das Vorzeichen einer Zahl (<code>&lt;number&gt;</code>) zurück. Die folgenden Rückgabewerte sind möglich: -1, wenn die Zahl negativ ist; 0, wenn die Zahl 0 (null) ist; 1, wenn die Zahl positiv ist.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">SIGN(AVG(Profit)) = -1</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#ABS" class="xref">ABS</a></code>.</td></tr></tbody></table>

### SIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SIN(number)</code><p>Das Zahlenargument ist der Winkel im Bogenmaß.</p></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt den Sinus eines Winkels zurück.</td></tr><tr><td>Beispiel</td><td><pre>SIN(0) = 1.0<br>SIN(PI( )/4) = 0.707106781186548</pre></td></tr><tr><td>Hinweise</td><td><p>Die Umkehrfunktion <code><a href="#ASIN" class="xref">ASIN</a></code> nimmt den Sinus als Argument und gibt den Winkel im Bogenmaß zurück.</p><p>Siehe auch <code><a href="#PI" class="xref">PI</a></code>. Um einen Winkel von Grad in Bogenmaß umzurechnen, verwenden Sie <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</p></td></tr></tbody></table>

### SQRT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SQRT(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt die Quadratwurzel einer Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">SQRT(25) = 5</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#SQUARE" class="xref">SQUARE</a></code>.</td></tr></tbody></table>

### SQUARE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SQUARE(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt das Quadrat einer Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">SQUARE(5) = 25</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#SQRT" class="xref">SQRT</a></code> und <code><a href="#POWER" class="xref">POWER</a></code>.</td></tr></tbody></table>

### TAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>TAN(number)</code><p>Das Zahlenargument ist der Winkel im Bogenmaß.</p></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt den Tangens eines Winkels zurück.</td></tr><tr><td>Beispiel</td><td><pre>TAN(PI ( )/4) = 1.0</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#ATAN2" class="xref">ATAN2</a></code>,<code><a href="#COT" class="xref">COT</a></code> und <code><a href="#PI" class="xref">PI</a></code>. Um einen Winkel von Grad in Bogenmaß umzurechnen, verwenden Sie <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### ZN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ZN(expression)</code></td></tr><tr><td>Ausgabe</td><td>Beliebig oder 0</td></tr><tr><td>Definition</td><td><p>Gibt den Ausdruck (<code>&lt;expression&gt;</code>) zurück, sofern er nicht null ist; anderenfalls wird 0 zurückgegeben.</p><p>Verwenden Sie diese Funktion, um Null-Werte durch Nullen zu ersetzen.</p></td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">ZN(Grade) = 0</pre></td></tr><tr><td>Hinweise</td><td>Dies ist eine sehr nützliche Funktion, wenn in einer Berechnung Felder verwendet werden, die möglicherweise Nullen enthalten. Das Einschließen des Felds in <code>ZN</code> kann Fehler verhindern, die durch die Berechnung mit Nullen entstehen.</td></tr></tbody></table>  

## Erstellen einer Zahlenberechnung

Sehen Sie sich die unten angegebenen Schritte an, um mehr über das Erstellen einer Zahlenberechnung zu erfahren.

1. Stellen Sie in Tableau Desktop eine Verbindung zur standardmäßig in Tableau enthaltenen gespeicherten Datenquelle **Beispiel – Superstore** her.
2. Navigieren Sie zu einem Arbeitsblatt, und wählen Sie Analyse > Berechnetes Feld erstellen aus.
3. Gehen Sie in dem Berechnungs-Editor, der daraufhin geöffnet wird, wie folgt vor:

- Geben Sie dem berechneten Feld den Namen "Minimum Sales transaction"
- Geben Sie die folgende Formel ein:
    
    `MIN(Sales)`
- Klicken Sie auf OK, wenn Sie fertig sind.

Das neue Feld mit der Zahlenberechnung wird im **Datumsfenster** unter **Kennzahlen** angezeigt. Wie bei Ihren anderen Feldern ist die Verwendung in mindestens einer Visualisierung möglich.

Wenn „Minimum Sales" auf "Text" auf der Karte "Markierungen" in der Arbeitsmappe platziert wird, ändert sich der Name in **AGG(Minimum Sales).** Dies weist darauf hin, dass es nicht möglich ist, den Wert weiter zu aggregieren, da er bereits auf den niedrigsten Detaillierungsgrad aggregiert wurde (den kleinsten Umsatzwert für alle Datensätze).

Dieses Beispiel zeigt den Mindestumsatz (Minimum Sales) pro Kategorie.

![Eine Tabelle, die Kategorien und ihre zugehörigen Werte anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/number_function1.png)

Wenn Unterkategorien in die Ansicht miteinbezogen werden, wird der Mindestumsatz für die einzelnen Unterkategorien angezeigt.

![Eine Tabelle, die die Menge der Artikel in verschiedenen Kategorien und Unterkategorien anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/number_function2.png)

## Siehe auch

[Funktionen in Tableau](https://help.tableau.com/current/public/desktop/de-de/functions.htm)

[Tableau-Funktionen (alphabetisch)](https://help.tableau.com/current/public/desktop/de-de/functions_all_alphabetical.htm)

[Tableau-Funktionen (nach Kategorie)](https://help.tableau.com/current/public/desktop/de-de/functions_all_categories.htm)

[Verfassen von Berechnungen in Tableau](https://help.tableau.com/current/public/desktop/de-de/functions_operators.htm)