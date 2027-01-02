---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 317881845be70e2b944aeb79af755c2595c6a97802f0107d3997c9724e729f46
title: Alle Funktionen (alphabetisch)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/functions_all_alphabetical.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/functions_all_alphabetical.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 376a09eb126ede951fa8e95a5b6eb3a4c894dedb58acd4f8f07c3497dd37fd57
description: Reference of all Tableau calculation functions organized in alphabetical order.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Tableau-Funktionen (alphabetisch)

Die Tableau-Funktionen in dieser Referenz sind alphabetisch geordnet. Klicken Sie auf einen Buchstaben, um zu dieser Stelle in der Liste zu springen. Sie können auch die Tastenkombination Strg+F (Command-F bei einem Mac-Computer) drücken, um ein Suchfeld für die Suche nach einer bestimmten Funktion zu öffnen.

[A](#A) [B](#B) [C](#C) [D](#D) [E](#E) [F](#F) [G](#G) [H](#H) [I](#I) [J](#J) [K](#K) [L](#L) [M](#M) [N](#N) [O](#O) [P](#P) [Q](#Q) [R](#R) [S](#S) [T](#T) [U](#U) [V](#V) [W](#W) [X](#X) [Y](#Y) [Z](#Z)

  

## A

### ABS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ABS(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl (positiv)</td></tr><tr><td>Definition</td><td>Gibt den absoluten Wert der jeweiligen Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>ABS(-7) = 7<br>ABS([Budget Variance])</pre><p>Das zweite Beispiel gibt den absoluten Wert für alle im Feld "Budget Variance" (Budgetabweichung) enthaltenen Zahlen zurück.</p></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#SIGN" class="xref">SIGN</a></code>.</td></tr></tbody></table>

### ACOS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ACOS(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl (Winkel im Bogenmaß)</td></tr><tr><td>Definition</td><td>Gibt den Arkuskosinus (Winkel) der gegebenen Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>ACOS(-1) = 3.14159265358979</pre></td></tr><tr><td>Hinweise</td><td>Die Umkehrfunktion <code><a href="#COS" class="xref">COS</a></code> nimmt den Winkel im Bogenmaß als Argument und gibt den Kosinus zurück.</td></tr></tbody></table>

### AND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>&lt;expr1&gt; AND &lt;expr2&gt;</code></td></tr><tr><td>Definition</td><td>Führt eine logische Verknüpfung von zwei Ausdrücken aus. (Wenn beide Seiten wahr sind, gibt der logische Test "true" zurück.)</td></tr><tr><td>Ausgabe</td><td>Boolesch</td></tr><tr><td>Beispiel</td><td><pre>IF [Season] = "Spring" AND "[Season] = "Fall" <br>THEN "It's the apocalypse and footwear doesn't matter" <br>END</pre><p><i>"Wenn sowohl (Jahreszeit = Frühling) als auch (Jahreszeit = Herbst) gleichzeitig wahr sind, gib 'It's the apocalypse and footwear doesn't matter' (Das ist die Apokalypse und Schuhe spielen keine Rolle mehr) zurück.“</i></p></td></tr><tr><td>Hinweise</td><td><p>Wird oft mit <a href="#IF" class="xref">IF</a> und <a href="#IIF" class="xref">IIF</a> verwendet. Siehe auch <a href="#NOT" class="xref">NOT</a> und <a href="#OR" class="xref">OR</a>.</p><p>Wenn für beide Ausdrücke <code>TRUE</code> zurückgegeben wird (d.&nbsp;h. nicht <code>FALSE</code> oder <code>NULL</code>), ist das Ergebnis <code>TRUE</code>. Wenn für einen der beiden Ausdrücke <code>NULL</code> zurückgegeben wird, ist das Ergebnis <code>NULL</code>. In allen anderen Fällen ist das Ergebnis <code>FALSE</code>.</p><p>Wenn Sie eine Berechnung erstellen, in der das Ergebnis eines <code>AND</code>-Vergleichs in einem Arbeitsblatt angezeigt wird, zeigt Tableau <code>TRUE</code> und <code>FALSE</code>. Sie können dies ändern, indem Sie im Dialogfeld "Formatieren" die entsprechende Einstellung vornehmen.</p><p class="note"><b>Hinweis</b>: Der Operator <code>AND</code> nutzt eine <i>Kurzschlussauswertung</i>. Das bedeutet, dass der zweite Ausdruck nicht mehr ausgewertet wird, wenn für den ersten Ausdruck <code>FALSE</code> zurückgegeben wird. Dies kann hilfreich sein, wenn der zweite Ausdruck zu einem Fehler führt, während für den ersten Ausdruck <code>FALSE</code> zurückgegeben wird. Denn in diesem Fall wird der zweite Ausdruck nie ausgewertet.</p></td></tr></tbody></table>

### AREA

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>AREA(Spatial Polygon, 'units')</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt die Gesamtfläche eines räumlichen Polygons (<code>&lt;spatial polygon&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">AREA([Geometry], 'feet')</pre></td></tr><tr><td>Hinweise</td><td><p>Unterstützte Einheitennamen (müssen in der Berechnung in einfachen Anführungszeichen stehen, z.&nbsp;B <code>'miles'</code>):</p><ul><li><i>Meter</i>: Meter, m</li><li><i>Kilometer</i>: Kilometer, km</li><li><i>Meilen</i>: Meilen, mi</li><li><i>Fuß</i>: Fuß, ft</li></ul><p></p></td></tr></tbody></table>

### ASCII

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ASCII(string)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt den ASCII-Code für das erste Zeichen einer Zeichenfolge (<code>&lt;string&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>ASCII('A') = 65</pre></td></tr><tr><td>Hinweise</td><td>Dies ist die Umkehrfunktion von <code>CHAR</code>.</td></tr></tbody></table>

### ASIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ASIN(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl (Winkel im Bogenmaß)</td></tr><tr><td>Definition</td><td>Gibt den Arkussinus (Winkel) einer gegebenen Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>ASIN(1) = 1.5707963267949</pre></td></tr><tr><td>Hinweise</td><td>Die Umkehrfunktion <code><a href="#SIN" class="xref">SIN</a></code> nimmt den Winkel im Bogenmaß als Argument und gibt den Sinus zurück.</td></tr></tbody></table>

### ATAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ATAN(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl (Winkel im Bogenmaß)</td></tr><tr><td>Definition</td><td>Gibt den Arkustangens (Winkel) einer gegebenen Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>ATAN(180) = 1.5652408283942</pre></td></tr><tr><td>Hinweise</td><td><p>Die Umkehrfunktion <code>TAN</code> verwendet den Winkel im Bogenmaß als Argument und gibt den Tangens zurück.</p><p>Siehe auch <code><a href="#ATAN2" class="xref">ATAN2</a></code> und <code><a href="#COT" class="xref">COT</a></code>.</p></td></tr></tbody></table>

### ATAN2

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ATAN2(y number, x number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl (Winkel im Bogenmaß)</td></tr><tr><td>Definition</td><td>Gibt den Arkustangens (Winkel) für zwei Koordinaten (<code>&lt;y number&gt;</code> und <code>&lt;x number&gt;</code>) zurück. Das Ergebnis wird im Bogenmaß (Radiant) angegeben.</td></tr><tr><td>Beispiel</td><td><pre>ATAN2(2, 1) = 1.10714871779409</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> und <code><a href="#COT" class="xref">COT</a></code>.</td></tr></tbody></table>

### ATTR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ATTR(expression)</code></td></tr><tr><td>Definition</td><td>Gibt den Wert des Ausdrucks <code>&lt;expression&gt;</code> zurück, wenn er für alle Zeilen den gleichen Wert hat. Andernfalls wird ein Sternchen zurückgegeben. Null-Werte werden ignoriert.</td></tr></tbody></table>

### AVG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>AVG(expression)</code></td></tr><tr><td>Definition</td><td>Gibt den Mittelwert aller Werte im Ausdruck <code>&lt;expression&gt;</code> zurück. Null-Werte werden ignoriert.</td></tr><tr><td>Hinweise</td><td><code>AVG</code> kann nur mit numerischen Feldern verwendet werden.</td></tr></tbody></table>

[Zurück zum Anfang](#top)

## B

### BUFFER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>BUFFER(Spatial Point, distance, 'units')</code></td></tr><tr><td>Ausgabe</td><td>Geometrie</td></tr><tr><td>Definition</td><td>Gibt eine Polygonform zurück, die über einen räumlichen Punkt (<code>&lt;spatial point&gt;</code>) zentriert ist, mit einem Radius, der durch den Abstand <code>&lt;distance&gt;</code> und die Einheit <code>&lt;unit&gt;</code> bestimmt wird.</td></tr><tr><td>Beispiel</td><td><pre>BUFFER([Spatial Point Geometry], 25, 'mi')</pre><pre>BUFFER(MAKEPOINT(47.59, -122.32), 3, 'km')</pre></td></tr><tr><td>Hinweise</td><td><p>Unterstützte Einheitennamen (müssen in der Berechnung in einfachen Anführungszeichen stehen, z.&nbsp;B <code>'miles'</code>):</p><ul><li><i>Meter</i>: Meter, m</li><li><i>Kilometer</i>: Kilometer, km</li><li><i>Meilen</i>: Meilen, mi</li><li><i>Fuß</i>: Fuß, ft</li></ul></td></tr></tbody></table>

[Zurück zum Anfang](#top)

## C

### CASE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code><b>CASE</b> &lt;expression&gt; 
							<br>WHEN &lt;value1&gt; THEN &lt;then1&gt; 
							<br>WHEN &lt;value2&gt; THEN &lt;then2&gt; 
							<br>...
						<br>[ELSE &lt;default&gt;]<br>END</code></td></tr><tr><td>Ausgabe</td><td>Hängt vom Datentyp der <code>&lt;then&gt;</code>-Werte ab.</td></tr><tr><td>Definition</td><td><p>Bewertet den Ausdruck (<code>expression</code>) und vergleicht ihn mit den angegebenen Optionen (<code>&lt;value1&gt;</code>, <code>&lt;value2&gt;</code> usw.). Wenn ein passender Wert (<code>value</code>) gefunden wird, gibt CASE den zugehörigen Rückgabewert (<code>return</code>) zurück. Wenn keine Übereinstimmung gefunden wird, wird der (optionale) Standardwert zurückgegeben. Wenn es keinen solchen Standardwert gibt und kein Wert übereinstimmt, wird Null zurückgegeben.</p></td></tr><tr><td>Beispiel</td><td><pre><code><b>CASE</b> [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br>END</code></pre><p><i>"Betrachte das Feld 'Season' (Jahreszeit). Wenn der Wert 'Summer' (Sommer) lautet, gib 'Sandals' (Sandalen) zurück. Wenn der Wert 'Winter' lautet, gib 'Boots' (Stiefel) zurück. Wenn keine der Optionen in der Berechnung mit den Angaben im Feld 'Season' übereinstimmt, gib 'Sneakers' (Turnschuhe) zurück."</i></p></td></tr><tr><td>Hinweise</td><td><p>Siehe auch <a href="#IF" class="xref">IF</a> und <a href="#IIF" class="xref">IIF</a>.</p><p>Verwendet mit <a href="#WHEN" class="xref">WHEN</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> und <a href="#END" class="xref">END</a>.</p><blockquote><p>[!TIP]</p><p><b>Tipp</b>: Oft können Sie eine Gruppe verwenden, um die gleichen Ergebnisse wie eine komplizierte CASE-Funktion zu erzielen, oder Sie können CASE verwenden, um wie im vorherigen Beispiel die native Gruppierungsfunktion zu ersetzen. Wir empfehlen zu prüfen, welche Variante für Ihr Szenario die bessere Leistung erzielt.</p></blockquote></td></tr></tbody></table>

### CEILING

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CEILING(number)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Rundet eine Zahl (<code>&lt;number&gt;</code>) auf die nächste Ganzzahl desselben oder höheren Werts auf.</td></tr><tr><td>Beispiel</td><td><pre>CEILING(2.1) = 3</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#FLOOR" class="xref">FLOOR</a></code> und <code><a href="#ROUND" class="xref">ROUND</a></code>.</td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p><code>CEILING</code> ist über die folgenden Connectoren verfügbar: Microsoft Excel, Textdatei, statistische Datei, veröffentlichte Datenquelle, Amazon EMR Hadoop Hive, Amazon Redshift, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL&nbsp;Server, Salesforce, Spark&nbsp;SQL.</p></td></tr></tbody></table>

### CHAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CHAR(number)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt das Zeichen zurück für die ASCII-codierte <code>&lt;number&gt;</code>.</td></tr><tr><td>Beispiel</td><td><pre>CHAR(65) = 'A'</pre></td></tr><tr><td>Hinweise</td><td>Dies ist die Umkehrfunktion von <code>ASCII</code>.</td></tr></tbody></table>

### COLLECT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COLLECT(spatial)</code></td></tr><tr><td>Definition</td><td>Eine Aggregationsberechnung, bei der Werte im Argumentfeld kombiniert werden. Null-Werte werden ignoriert.</td></tr><tr><td>Hinweise</td><td><code>COLLECT</code> kann nur mit räumlichen Feldern verwendet werden.</td></tr></tbody></table>

### CONTAINS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CONTAINS(string, substring)</code></td></tr><tr><td>Ausgabe</td><td>Boolesch</td></tr><tr><td>Definition</td><td>Gibt TRUE zurück, wenn die Zeichenfolge <code>&lt;string&gt;</code> die angegebene Teilzeichenfolge <code>&lt;substring&gt;</code> enthält.</td></tr><tr><td>Beispiel</td><td><pre>CONTAINS("Calculation", "alcu") = true</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch die <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_logical.htm" target="_blank">logische Funktion</a> <code>IN</code> sowie unterstützte RegEx in der <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm" target="_blank">Dokumentation zu Zusatzfunktionen</a>.</td></tr></tbody></table>

### CORR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CORR(expression1, expression2)</code></td></tr><tr><td>Ausgabe</td><td>Zahl von -1 bis 1</td></tr><tr><td>Definition</td><td>Gibt den Pearson-Korrelationskoeffizienten von zwei Ausdrücken zurück.</td></tr><tr><td>Beispiel</td><td><pre>example</pre></td></tr><tr><td>Hinweise</td><td><p>Bei der Kennzahl der Pearson-Korrelation handelt es sich um eine lineare Beziehung zwischen zwei Variablen. Der Ergebnisbereich liegt zwischen -1 und +1 (einschließlich), wobei 1 eine exakte positive lineare Beziehung bezeichnet, 0 bedeutet, dass keine lineare Beziehung zwischen der Varianz besteht, und -1 eine exakte negative Beziehung bedeutet.</p><p>Das Quadrat eines CORR-Ergebnisses entspricht dem Bestimmtheitsmaß-Wert für ein lineares Trendlinienmodell. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/trendlines_add.htm#Terms" target="_blank">Trendlinienmodell-Begriffe</a>.</p><p><b>Verwendung mit tabellenbereichsbezogenen LOD-Ausdrücken:</b></p><p>Sie können CORR verwenden, um die Korrelation in einer disaggregierten Streuung mithilfe eines <a href="https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_lod.htm#Table" target="_blank">tabellenbereichsbezogenen Detailgenauigkeitsausdrucks</a> zu visualisieren. Beispiel:</p><pre>{CORR(Sales, Profit)}</pre><p>Die Korrelation wird mit einem Genauigkeitsausdruck über alle Reihen durchgeführt. Wenn Sie eine Formel wie z. B. <code>CORR(Sales, Profit)</code> verwendet haben (ohne die umschließenden Klammern, um daraus einen Genauigkeitsausdruck zu machen), sollte in der Ansicht eine Korrelation für jeden einzelnen Punkt im Streudiagramm mit jedem anderen Punkt dargestellt werden, der nicht definiert ist.</p></td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p><code>CORR</code> ist mit den folgenden Datenquellen verfügbar: Tableau-Datenextrakte, Cloudera Hive, EXASolution, Firebird (Version 3.0 und höher), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica.</p><p>Für andere Datenquellen können Sie entweder die Daten extrahieren oder <code>WINDOW_CORR</code> verwenden. Informationen dazu finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm" target="_blank">Tabellenberechnungsfunktionen</a>.</p></td></tr></tbody></table>

### COS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COS(number)</code><p>Das Zahlenargument ist der Winkel im Bogenmaß.</p></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt den Kosinus eines Winkels zurück.</td></tr><tr><td>Beispiel</td><td><pre>COS(PI( ) /4) = 0.707106781186548</pre></td></tr><tr><td>Hinweise</td><td><p>Die Umkehrfunktion <code><a href="#ACOS" class="xref">ACOS</a></code> nimmt den Kosinus als Argument und gibt den Winkel im Bogenmaß zurück.</p><p>Siehe auch <code><a href="#PI" class="xref">PI</a></code>.</p></td></tr></tbody></table>

### COT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COT(number)</code><p>Das Zahlenargument ist der Winkel im Bogenmaß.</p></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt den Kotangens eines Winkels zurück.</td></tr><tr><td>Beispiel</td><td><pre>COT(PI( ) /4) = 1</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code> und <code><a href="#PI" class="xref">PI</a></code>.</td></tr></tbody></table>

### COUNT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COUNT(expression)</code></td></tr><tr><td>Definition</td><td>Gibt die Anzahl der Elemente zurück. Null-Werte werden nicht gezählt.</td></tr></tbody></table>

### COUNTD

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COUNTD(expression)</code></td></tr><tr><td>Definition</td><td>Gibt die Anzahl an eindeutigen Elementen in einer Gruppe zurück. Null-Werte werden nicht gezählt.</td></tr></tbody></table>

### COVAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COVAR(expression1, expression2)</code></td></tr><tr><td>Definition</td><td>Gibt die <i>Stichprobenkovarianz</i> von zwei Ausdrücken zurück.</td></tr><tr><td>Hinweise</td><td><p>Die Kovarianz beziffert, auf welche Weise sich zwei Variablen gemeinsam ändern. Eine positive Kovarianz gibt an, dass die Variablen die Tendenz aufweisen, sich in die gleiche Richtung zu bewegen, und im Schnitt weisen höhere Werte einer Variablen die Tendenz auf, den höheren Werten der anderen Variablen zu entsprechen. Die <i>Stichprobenkovarianz </i>verwendet zum Normalisieren der Kovarianzberechnung die Anzahl n – 1 an Datenpunkten, die nicht null sind, anstelle von n, das von der Populationskovarianz verwendet wird (mit der Funktion <code>COVARP</code>). Die Stichprobenkovarianz ist dann die richtige Wahl, wenn es sich bei den Daten um eine Zufallsstichprobe handelt, die zum Schätzen der Kovarianz für eine größere Population verwendet wird.</p><p>Wenn <code>&lt;expression1&gt;</code> und <code>&lt;expression2&gt;</code> identisch sind, z.&nbsp;B. <code>COVAR([profit], [profit])</code>, gibt <code>COVAR</code> einen Wert zurück, der angibt, wie weit Werte verteilt sind.</p><p>Der Wert von <code>COVAR(X, X)</code> entspricht dem Wert von <code>VAR(X)</code> sowie dem Wert von <code>STDEV(X)^2</code>.</p></td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p><code>COVAR</code> ist mit den folgenden Datenquellen verfügbar: Tableau-Datenextrakte, Cloudera Hive, EXASolution, Firebird (Version 3.0 und höher), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica.</p><p>Für andere Datenquellen können Sie entweder die Daten extrahieren oder <code>WINDOW_COVAR</code> verwenden. Informationen dazu finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm" target="_blank">Tabellenberechnungsfunktionen</a>.</p></td></tr></tbody></table>

### COVARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COVARP(expression 1, expression2)</code></td></tr><tr><td>Definition</td><td>Gibt die <i>Populationskovarianz</i> von zwei Ausdrücken zurück.</td></tr><tr><td>Hinweise</td><td><p>Die Kovarianz beziffert, auf welche Weise sich zwei Variablen gemeinsam ändern. Eine positive Kovarianz gibt an, dass die Variablen die Tendenz aufweisen, sich in die gleiche Richtung zu bewegen, und im Schnitt weisen höhere Werte einer Variablen die Tendenz auf, den höheren Werten der anderen Variablen zu entsprechen. Bei der <i>Populationskovarianz </i>handelt es sich um die Stichprobenkovarianz multipliziert mit (n–1)/n, wobei n für die Gesamtanzahl an Datenpunkten steht, die nicht null sind. Die Populationskovarianz ist die geeignete Wahl, wenn für alle gewünschten Elemente Daten vorhanden sind, im Gegensatz zu den Fällen, in denen nur eine zufällige Teilmenge an Elementen vorhanden ist. In solchen Fällen ist die Stichprobenkovarianz (mit der Funktion <code>COVAR</code>) die geeignete Wahl.</p><p>Wenn <code>&lt;expression1&gt;</code> und <code>&lt;expression2&gt;</code> identisch sind, z.&nbsp;B. <code>COVARP([profit], [profit])</code>, gibt <code>COVARP</code> einen Wert zurück, der angibt, wie weit Werte verteilt sind. Anmerkung: Der Wert von <code>COVARP(X, X)</code> entspricht dem Wert von <code>VARP(X)</code> sowie dem Wert von <code>STDEVP(X)^2</code>.</p></td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p><code>COVARP</code> ist mit den folgenden Datenquellen verfügbar: Tableau-Datenextrakte, Cloudera Hive, EXASolution, Firebird (Version 3.0 und höher), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica</p><p>Für andere Datenquellen können Sie entweder die Daten extrahieren oder <code>WINDOW_COVAR</code> verwenden. Informationen dazu finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm" target="_blank">Tabellenberechnungsfunktionen</a>.</p></td></tr></tbody></table>

[Zurück zum Anfang](#top)

## D

### DATE

Eine Typumwandlungsfunktion, die Zeichenfolgen- und Zahlenausdrücke in Datumswerte ändert, sofern diese in einem erkennbaren Format angegeben sind.

<table class="table--plain"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATE(expression)</code></td></tr><tr><td>Ausgabe</td><td>Datum</td></tr><tr><td>Definition</td><td>Gibt für eine Zahl, eine Zeichenfolge oder einen Datumsausdruck <code>&lt;expression&gt;</code> ein Datum zurück.</td></tr><tr><td>Beispiel</td><td><pre>DATE([Employee Start Date])</pre><pre>DATE("September 22, 2018") </pre><pre>DATE("9/22/2018")</pre><pre>DATE(#2018-09-22 14:52#)</pre></td></tr><tr><td>Hinweise</td><td><p>Im Gegensatz zu <code><a href="#DATEPARSE" class="xref">DATEPARSE</a></code> muss kein Muster angegeben werden, da <code>DATE</code> automatisch viele Standarddatumsformate erkennt. Wenn jedoch <code>DATE</code> die Eingabe nicht erkennt, versuchen Sie es mit <code>DATEPARSE</code> und geben Sie dabei das Format an.</p><p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code> ist eine weitere ähnliche Funktion, <code>MAKEDATE</code> erfordert jedoch die Eingabe numerischer Werte für Jahr, Monat und Tag.</p></td></tr></tbody></table>

### DATEADD

Fügt einem Teil (date\_part) des Startdatum (date) ein angegebenes zeitliches Intervall (Anzahl von Monaten, Tagen usw.) hinzu.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATEADD(date_part, interval, date)</code></td></tr><tr><td>Ausgabe</td><td>Datum</td></tr><tr><td>Definition</td><td>Gibt das angegebene Datum mit dem zum festgelegten Datumsbereich <code>&lt;date_part</code> hinzugefügten Zahlenintervall <code>&lt;interval&gt;</code> zurück. Beispiel: Einem Startdatum werden drei Monate oder 12&nbsp;Tage hinzugefügt.</td></tr><tr><td>Beispiel</td><td><p>Aufschieben aller Fälligkeitstermine um eine Woche</p><pre>DATEADD('week', 1, [due date])</pre><p>Hinzufügen von 280 Tagen zum Datum "20.&nbsp;Februar 2021"</p><pre>DATEADD('day', 280, #2/20/21#) = #November 27, 2021#</pre></td></tr><tr><td>Hinweise</td><td>Datumsangaben nach ISO&nbsp;8601 werden unterstützt.</td></tr></tbody></table>

### DATEDIFF

Gibt die Anzahl von Datumsteilen (Wochen, Jahr usw.) zurück, die zwischen zwei angegebenen Datumswerten liegen.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATEDIFF(date_part, date1, date2, [start_of_week])</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Gibt die Differenz zwischen <code>date1</code> und <code>date2</code> zurück und verwendet dabei die Einheit von <code>date_part</code>. Beispiel: Zwei Datumsangaben sollen subtrahiert werden, um zu sehen, wie lange jemand in einer Band war.</td></tr><tr><td>Beispiel</td><td><p>Die Anzahl der Tage zwischen dem 25.&nbsp;März 1986 und dem 20.&nbsp;Februar 2021</p><pre>DATEDIFF('day', #3/25/1986#, #2/20/2021#) = 12,751</pre><p>Wie viele Monate jemand in einer Band war</p><pre>DATEDIFF('month', [date joined band], [date left band])</pre></td></tr><tr><td>Hinweise</td><td>Datumsangaben nach ISO&nbsp;8601 werden unterstützt.</td></tr></tbody></table>

### DATENAME

Gibt den Namen des angegebenen Datumsteils als einzelne Zeichenfolge zurück.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATENAME(date_part, date, [start_of_week])</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt den entsprechenden Datumsteil <code>&lt;date_part&gt;</code> des Datums als Zeichenfolge zurück.</td></tr><tr><td>Beispiel</td><td><pre>DATENAME('year', #3/25/1986#) = "1986"</pre><pre>DATENAME('month', #1986-03-25#) = "March"</pre></td></tr><tr><td>Hinweise</td><td><p>Datumsangaben nach ISO&nbsp;8601 werden unterstützt.</p><p>Eine sehr ähnliche Berechnung ist <a href="#DATEPART" class="xref">DATEPART</a>, das den Wert des angegebenen Datumsteils als fortlaufende Ganzzahl zurückgibt. <code>DATEPART</code> kann schneller sein, da es eine numerische Operation ist.</p><p>Indem Sie die Attribute des Ergebnisses der Berechnungen (Dimension oder Kennzahl, fortlaufend oder einzeln) und die Formatierung des Datums ändern, können die Ergebnisse von <code>DATEPART</code> und <code>DATENAME</code> so formatiert werden, dass sie identisch sind.</p><p>Eine inverse Funktion ist <code><a href="#DATEPARSE" class="xref">DATEPARSE</a></code>, welche einen Zeichenfolgenwert entgegennimmt und diesen dann als ein Datum formatiert.</p></td></tr></tbody></table>

### DATEPARSE

Gibt speziell formatierte Zeichenfolgen Datum zurück.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATEPARSE(date_format, date_string)</code></td></tr><tr><td>Ausgabe</td><td>Datum</td></tr><tr><td>Definition</td><td>Das Argument <code>&lt;date_format&gt;</code> beschreibt, wie das Feld <code>&lt;date_string&gt;</code> angeordnet wird. Da das Zeichenfolgenfeld auf die unterschiedlichsten Weisen sortiert werden kann, muss <code>&lt;date_format&gt;</code> genau übereinstimmen. Eine vollständige Erklärung finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/data_dateparse.htm" target="_blank">Konvertieren eines Feldes in ein Datumsfeld</a>.</td></tr><tr><td>Beispiel</td><td><pre>DATEPARSE('yyyy-MM-dd', "1986-03-25") = #March 25, 1986#</pre></td></tr><tr><td>Hinweise</td><td><p><code><a href="#DATE" class="xref">DATE</a></code> ist eine ähnliche Funktion, die viele Standarddatumsformate automatisch erkennt. <code>DATEPARSE</code> kann eine bessere Option sein, wenn <code>DATE</code> das Muster der Eingabe nicht erkennt.</p><p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code> ist eine weitere ähnliche Funktion, <code>MAKEDATE</code> erfordert jedoch die Eingabe numerischer Werte für Jahr, Monat und Tag.</p><p>Inverse Funktionen, die ein Datum zerlegen und den Wert einzelner Teile zurückgeben, sind <code><a href="#DATEPART" class="xref">DATEPART</a></code> (gibt eine Ganzzahl zurück) und <code><a href="#DATENAME" class="xref">DATENAME</a></code> (gibt eine Zeichenfolge zurück).</p></td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p><code>DATEPARSE</code> ist über die folgenden Connectoren verfügbar: Excel- (Non-legacy) und Textdatei-Verbindungen, Amazon EMR Hadoop Hive, Cloudera Hadoop, Google Tabellen, Hortonworks Hadoop Hive, MapR Hadoop Hive, MySQL, Oracle, PostgreSQL und Tableau-Extrakte. Einige Formate stehen möglicherweise nicht für alle Verbindungen zur Verfügung.</p><p><code>DATEPARSE</code> wird in Hive-Varianten nicht unterstützt. Es werden nur Denodo, Drill und Snowflake unterstützt.</p></td></tr></tbody></table>

### DATEPART

Gibt den Namen des angegebenen Datumsteils als eine Ganzzahl zurück.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATEPART(date_part, date, [start_of_week])</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Gibt den Teil <code>&lt;date_part&gt;</code> des Datums als Ganzzahl zurück.</td></tr><tr><td>Beispiel</td><td><pre>DATEPART('year', #1986-03-25#) = 1986</pre><pre>DATEPART('month', #1986-03-25#) = 3</pre></td></tr><tr><td>Hinweise</td><td><p>Datumsangaben nach ISO&nbsp;8601 werden unterstützt.</p><p>Eine sehr ähnliche Berechnung ist <code><a href="#DATENAME" class="xref">DATENAME</a></code>, das den Namen des angegebenen Datumsteils als einzelne Zeichenfolge zurückgibt. <code>DATEPART</code> kann schneller sein, da es eine numerische Operation ist. Indem Sie die Attribute des Feldes (Dimension oder Kennzahl, fortlaufend oder einzeln) und die Formatierung des Datums ändern, können die Ergebnisse von <code>DATEPART</code> und <code>DATENAME</code> so formatiert werden, dass sie identisch sind.</p><p>Eine inverse Funktion ist <code><a href="#DATEPARSE" class="xref">DATEPARSE</a></code>, welche einen Zeichenfolgenwert entgegennimmt und diesen dann als ein Datum formatiert.</p></td></tr></tbody></table>

### DATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATETIME(expression)</code></td></tr><tr><td>Ausgabe</td><td>Datum/Uhrzeit</td></tr><tr><td>Definition</td><td>Gibt für eine Zahl, eine Zeichenfolge oder einen Datumsausdruck einen Datum/Uhrzeit-Wert zurück.</td></tr><tr><td>Beispiel</td><td><pre>DATETIME("April 15, 2005 07:59:00") = April 15, 2005 07:59:00</pre></td></tr></tbody></table>

### DATETRUNC

Diese Funktion kann man sich als eine Rundung des Datums vorstellen. Sie nimmt ein bestimmtes Datum entgegen und gibt eine Version dieses Datums zurück, die auf der angegebenen Ebene liegt. Da jedes Datum einen Wert für Tag, Monat, Quartal und Jahr haben muss, legt `DATETRUNC` die Werte als niedrigsten Wert für jeden Datumsteil bis zu dem angegebenen Datum fest. Weitere Informationen finden Sie in dem Beispiel.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATETRUNC(date_part, date, [start_of_week])</code></td></tr><tr><td>Ausgabe</td><td>Datum</td></tr><tr><td>Definition</td><td>Kürzt das angegebene Datum <code>&lt;date&gt;</code> auf die durch den Datumsteil (<code>&lt;date_part&gt;</code>) angegebene Genauigkeit. Diese Funktion gibt ein neues Datum zurück. Wenn Sie beispielsweise ein Datum, das in der Mitte eines Monats liegt, auf Monatsebene verkürzen, gibt diese Funktion den ersten Tag des Monats zurück.</td></tr><tr><td>Beispiel</td><td><pre>DATETRUNC('day', #9/22/2018#) = #9/22/2018#</pre><pre>DATETRUNC('iso-week', #9/22/2018#) = #9/17/2018#</pre><p>(Der Montag der Woche, in der der 22.09.2018 liegt)</p><pre>DATETRUNC(quarter, #9/22/2018#) = #7/1/2018# </pre><p>(Der erste Tag des Quartal, in dem der 22.09.2018 liegt)</p><p class="note">Hinweis: Bei Woche und ISO-Woche kommt der Wochenanfang (<code>start_of_week</code>) ins Spiel. ISO-Wochen beginnen immer am Montag. Für das Gebietsschema dieses Beispiels bedeutet ein nicht angegebener <code>start_of_week</code>, dass die Woche am Sonntag beginnt.</p></td></tr><tr><td>Hinweise</td><td><p>Datumsangaben nach ISO&nbsp;8601 werden unterstützt.</p><p>Sie sollten <code>DATETRUNC</code> nicht verwenden, damit zum Beispiel die Uhrzeit für ein Datum/Uhrzeit-Feld in einer Visualisierung nicht angezeigt wird. Wenn Sie die <i>Anzeige</i> eines Datums verkürzen möchten, anstatt dessen Genauigkeit zu runden, <a href="https://help.tableau.com/current/pro/desktop/de-de/dates_custom_date_formats.htm" target="_blank">passen Sie die Formatierung an</a>.</p><p>So würde zum Beispiel <code>DATETRUNC('day', #5/17/2022 3:12:48 PM#)</code>, wenn in der Visualisierung auf die Sekunde genau formatiert, als <code>5/17/2022 12:00:00 AM</code> angezeigt werden.</p></td></tr></tbody></table>

### DAY

Gibt den Tag des Monats als Ganzzahl (1–31) zurück.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DAY(date)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Gibt den Tag des angegebenen Datums <code>&lt;date&gt;</code> als Ganzzahl zurück.</td></tr><tr><td>Beispiel</td><td><pre>Day(#September 22, 2018#) = 22</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">Quarter</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> und die ISO-Äquivalente</td></tr></tbody></table>

### DEGREES

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DEGREES(number)</code><p>Das Zahlenargument ist der Winkel im Bogenmaß.</p></td></tr><tr><td>Ausgabe</td><td>Zahl (Grad)</td></tr><tr><td>Definition</td><td>Wandelt einen Winkel im Bogenmaß in Grad um.</td></tr><tr><td>Beispiel</td><td><pre>DEGREES(PI( )/4) = 45.0</pre></td></tr><tr><td>Hinweise</td><td><p>Die Umkehrfunktion <code><a href="#RADIANS" class="xref">RADIANS</a></code> nimmt einen Winkel in Grad und gibt den Winkel im Bogenmaß zurück.</p><p>Siehe auch <code><a href="#PI" class="xref">PI</a>()</code>.</p></td></tr></tbody></table>

### DISTANCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DISTANCE(&lt;SpatialPoint1&gt;, &lt;SpatialPoint2&gt;, 'units')</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt die Abstandsmessung zwischen zwei Punkten in einer bestimmten Einheit <code>units</code> zurück.</td></tr><tr><td>Beispiel</td><td><pre>DISTANCE([Origin Point],[Destination Point], 'km')</pre></td></tr><tr><td>Hinweise</td><td><p>Unterstützte Einheitennamen (müssen in der Berechnung in einfachen Anführungszeichen stehen):</p><ul><li><i>Meter</i>: Meter, m</li><li><i>Kilometer</i>: Kilometer, km</li><li><i>Meilen</i>: Meilen, mi</li><li><i>Fuß</i>: Fuß, ft</li></ul></td></tr><tr><td>Datenbankseitige Einschränkungen</td><td>Diese Funktion kann nur mit einer Direktverbindung erstellt werden, funktioniert aber weiterhin, wenn eine Datenquelle in einen Extrakt umgewandelt wird.</td></tr></tbody></table>

### DIV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DIV(integer1, integer2)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Gibt den Ganzzahl-Teil einer Division zurück, bei der <code>&lt;integer1&gt;</code> durch <code>&lt;integer2&gt;</code> geteilt wird.</td></tr><tr><td>Beispiel</td><td><pre>DIV(11,2) = 5</pre></td></tr></tbody></table>

### DOMAIN

`DOMAIN(string_url)`

Wird nur unterstützt, wenn eine Verbindung zu Google BigQuery besteht. Weitere Informationen finden Sie unter [Zusätzliche Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm).

[Zurück zum Anfang](#top)

## E

### ELSE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CASE &lt;expression&gt; 
							<br>WHEN &lt;value1&gt; THEN &lt;then1&gt; 
							<br>WHEN &lt;value2&gt; THEN &lt;then2&gt; 
							<br>...
						<br>[<b>ELSE</b> &lt;default&gt;]<br>END</code></td></tr><tr><td>Definition</td><td>Ein optionaler Teil eines <code>IF</code>- oder <code>CASE</code>-Ausdrucks, mit dem ein Standardwert festgelegt wird, der zurückgegeben werden soll, wenn keiner der getesteten Ausdrücke wahr ist.</td></tr><tr><td>Beispiel</td><td><pre>IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br><b>ELSE</b>&nbsp;'Sneakers'&nbsp;<br>END</pre><pre>CASE [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br><b>ELSE</b> 'Sneakers' <br>END</pre></td></tr><tr><td>Hinweise</td><td><p>Verwendet mit <a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a> und <a href="#END" class="xref">END</a></p><p><code>ELSE</code> ist mit <code>CASE</code> und <code>IF</code> optional. In einer Berechnung, in der <code>ELSE</code> nicht festgelegt ist, wird für die Gesamtberechnung null zurückgeben, wenn kein <code>&lt;test&gt;</code> wahr ist.</p><p><code>ELSE</code> erfordert keine Bedingung (wie z.&nbsp;B. <code>[Season] = "Winter"</code>) und kann als eine Form der Null-Verarbeitung betrachtet werden.</p></td></tr></tbody></table>

### ELSEIF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>[<b>ELSEIF</b> &lt;test2&gt; THEN &lt;then2&gt;]</code></td></tr><tr><td>Definition</td><td>Ein optionaler Teil eines <code>IF</code>-Ausdrucks, mit dem Bedingungen zusätzlich zum ursprünglichen IF festgelegt werden.</td></tr><tr><td>Beispiel</td><td><pre>IF [Season] = "Summer" THEN 'Sandals' <br><b>ELSEIF</b> [Season] = "Winter" THEN 'Boots' <br><b>ELSEIF</b> [Season] = "Spring" THEN 'Sneakers' <br><b>ELSEIF</b> [Season] = "Autumn" THEN 'Sneakers'<br>ELSE 'Bare feet' <br>END</pre></td></tr><tr><td>Hinweise</td><td><p>Verwendet mit <a href="#IF" class="xref">IF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> und <a href="#END" class="xref">END</a></p><p><code>ELSEIF</code> kann als zusätzliche <code>IF</code>-Klauseln betrachtet werden. <code>ELSEIF</code> ist optional und kann mehrmals wiederholt werden.</p><p>Im Gegensatz zu <code>ELSE</code> erfordert <code>ELSEIF</code> eine Bedingung (z.&nbsp;B. <code>[Season] = "Winter"</code>).</p></td></tr></tbody></table>

### END

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Definition</td><td>Wird zum Schließen eines <code>IF</code>- oder <code>CASE</code>-Ausdrucks verwendet.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br><b>END</b></pre><p><i>"Wenn 'Season' (Jahreszeit) = 'Summer' (Sommer), dann gib 'Sandals' (Sandalen) zurück. Wenn nicht, schau dir den nächsten Ausdruck an. Wenn Jahreszeit = Winter, dann gib 'Boots' (Stiefel) zurück. Wenn keiner der Ausdrücke wahr ist, gib 'Sneakers' (Turnschuhe) zurück.</i></p><pre>CASE [Season] <br>WHEN 'Summer' THEN 'Sandals' <br>WHEN 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br><b>END</b></pre><p><i>"Betrachte das Feld 'Season' (Jahreszeit). Wenn der Wert 'Summer' (Sommer) lautet, gib 'Sandals' (Sandalen) zurück. Wenn der Wert 'Winter' lautet, gib 'Boots' (Stiefel) zurück. Wenn keine der Optionen in der Berechnung mit den Angaben im Feld 'Season' übereinstimmt, gib 'Sneakers' (Turnschuhe) zurück."</i></p></td></tr><tr><td>Hinweise</td><td><p>Verwendet mit <a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a> und <a href="#ELSE" class="xref">ELSE</a>.</p></td></tr></tbody></table>

### ENDSWITH

### ENDSWITH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ENDSWITH(string, substring)</code></td></tr><tr><td>Ausgabe</td><td>Boolesch</td></tr><tr><td>Definition</td><td>Gibt "true" zurück, wenn <code>&lt;string&gt;</code> mit der angegebenen Teilzeichenfolge <code>&lt;substring&gt;</code> endet. Nachfolgende Leerzeichen werden ignoriert.</td></tr><tr><td>Beispiel</td><td><pre>ENDSWITH("Tableau", "leau") = true</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch die unterstützten RegEx in der <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm" target="_blank">Dokumentation zu Zusatzfunktionen</a>.</td></tr></tbody></table>

### EXCLUDE

Weitere Informationen finden Sie unter [Detailgenauigkeitsausdrücke](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_lod.htm).

### EXP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>EXP(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt "e" potenziert mit der angegebenen Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>EXP(2) = 7.389<br>EXP(-[Growth Rate]*[Time])</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#LN" class="xref">LN</a></code>.</td></tr></tbody></table>

[Zurück zum Anfang](#top)

## F

### FIND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FIND(string, substring, [start])</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td><p>Gibt die Index-Position der Unterzeichenfolge <code>&lt;substring&gt;</code> in <code>&lt;string&gt;</code> zurück oder&nbsp;0, wenn die Unterzeichenfolge nicht gefunden wird. Das erste Zeichen in der Zeichenfolge ist Position&nbsp;1.</p><p>Wenn das optionale numerische Argument <code>start</code> hinzugefügt wird, ignoriert die Funktion sämtliche Teilzeichenfolgeinstanzen, die vor der Start-Indexposition auftreten.</p></td></tr><tr><td>Beispiel</td><td><pre>FIND("Calculation", "alcu") = 2</pre><pre>FIND("Calculation", "Computer") = 0</pre><pre>FIND("Ca<b>l</b>culation", "a", <b>3</b>) = 7</pre><pre>FIND("C<b>a</b>lculation", "a", <b>2</b>) = 2</pre><pre>FIND("Calcula<b>t</b>ion", "a", <b>8</b>) = 0</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch die unterstützten RegEx in der <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm" target="_blank">Dokumentation zu Zusatzfunktionen</a>.</td></tr></tbody></table>

### FINDNTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FINDNTH(string, substring, occurrence)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt die Position des n-ten Vorkommens der Unterzeichenfolge <code>&lt;substring&gt;</code> in einer angegebenen Zeichenfolge <code>&lt;string&gt;</code> zurück, wobei n durch das Argument <code>&lt;occurence&gt;</code> definiert wird.</td></tr><tr><td>Beispiel</td><td><pre>FINDNTH("Calculation", "a", 2) = 7</pre></td></tr><tr><td>Hinweise</td><td><p><code>FINDNTH</code> ist nicht für alle Datenquellen verfügbar.</p><p>Siehe auch die unterstützten RegEx in der <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm" target="_blank">Dokumentation zu Zusatzfunktionen</a>.</p></td></tr></tbody></table>

### FIRST

`FIRST()`

Weitere Informationen dazu finden Sie unter [Tabellenberechnungsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm).

### FIXED

Weitere Informationen finden Sie unter [Detailgenauigkeitsausdrücke](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_lod.htm).

### FLOAT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FLOAT(expression)</code></td></tr><tr><td>Ausgabe</td><td>Gleitkommazahl (dezimal)</td></tr><tr><td>Definition</td><td>Konvertiert das Argument in eine Gleitkommazahl.</td></tr><tr><td>Beispiel</td><td><pre>FLOAT(3) = 3.000</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#INT" class="xref">INT</a></code>, was eine Ganzzahl zurückgibt.</td></tr></tbody></table>

### FLOOR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FLOOR(number)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Rundet eine Zahl <code>&lt;number&gt;</code> auf die nächste Ganzzahl desselben Werts oder kleiner ab.</td></tr><tr><td>Beispiel</td><td><pre>FLOOR(7.9) = 7</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#CEILING" class="xref">CEILING</a></code> und <code><a href="#ROUND" class="xref">ROUND</a></code>.</td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p><code>FLOOR</code> ist über die folgenden Connectoren verfügbar: Microsoft Excel, Textdatei, statistische Datei, veröffentlichte Datenquelle, Amazon EMR Hadoop Hive, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, MapR&nbsp;Hadoop Hive, Microsoft SQL&nbsp;Server, Salesforce, Spark&nbsp;SQL.</p></td></tr></tbody></table>

### FULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FULLNAME( )</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td><p>Gibt den vollständigen Namen des aktuellen Benutzers zurück.</p></td></tr><tr><td>Beispiel</td><td><pre>FULLNAME( )</pre><p>Gibt den vollständigen Namen des angemeldeten Benutzers zurück, z.&nbsp;B. "Hamlin Myrer".</p><pre>[Manager] = FULLNAME( )</pre><p>Wenn der Manager namens Hamlin Myrer angemeldet ist, wird in diesem Beispiel nur dann der Wert "TRUE" zurückgegeben, wenn das Feld "Manager" in der Ansicht ebenfalls "Hamlin Myrer" enthält.</p></td></tr><tr><td>Hinweise</td><td><p>Diese Funktion prüft:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> und <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: den vollständigen Namen des angemeldeten Benutzers</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: den vollständigen lokalen oder Netzwerknamen des Benutzers</li></ul><p><b>Benutzerfilter</b></p><p>Ein berechnetes Feld, das als Filter verwendet wird, z.&nbsp;B. <code>[Username field] = FULLNAME( )</code>, kann als Benutzerfilter eingesetzt werden, der nur die Daten anzeigt, die für die am Server angemeldete Person relevant sind.</p></td></tr></tbody></table>

[Zurück zum Anfang](#top)

## G

### GET\_JSON\_OBJECT

`GET_JSON_OBJECT(JSON string, JSON path)`

Wird nur unterstützt, wenn eine Verbindung zu Hadoop Hive besteht. Weitere Informationen finden Sie unter [Zusätzliche Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm).

### GROUP\_CONCAT

`GROUP_CONCAT(expression)`

Wird nur unterstützt, wenn eine Verbindung zu Google BigQuery besteht. Weitere Informationen finden Sie unter [Zusätzliche Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm).

[Zurück zum Anfang](#top)

## H

### HEXBINX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>HEXBINX(number, number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Ordnet eine x-, y-Koordinate der x-Koordinate der nächsten hexagonalen Partition zu. Die Partitionen verfügen über eine Seitenlänge von 1, daher müssen die Eingaben möglicherweise entsprechend skaliert werden.</td></tr><tr><td>Beispiel</td><td><pre>HEXBINX([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>Hinweise</td><td><code>HEXBINX </code> und <code><a href="#HEXBINY" class="xref">HEXBINY</a></code> sind Binning- und Plottingfunktionen für hexagonale Partitionen. Hexagonale Partitionen sind eine effiziente und elegante Möglichkeit, Daten in einer x-/y-Ebene, beispielsweise eine Karte, zu visualisieren. Da die Partitionen hexagonal sind, nähert sich jede Partition eng an einen Kreis an und minimiert die Variation in der Entfernung vom Datenpunkt zum Zentrum der Partition. Dadurch wird die Gruppierung genauer und aussagekräftiger.</td></tr></tbody></table>

### HEXBINY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>HEXBINY(number, number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Ordnet eine x-, y-Koordinate der y-Koordinate der nächsten hexagonalen Partition zu. Die Partitionen verfügen über eine Seitenlänge von 1, daher müssen die Eingaben möglicherweise entsprechend skaliert werden.</td></tr><tr><td>Beispiel</td><td><pre>HEXBINY([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#HEXBINX" class="xref">HEXBINX</a></code>.</td></tr></tbody></table>

### HOST

`HOST(string_url)`

Wird nur unterstützt, wenn eine Verbindung zu Google BigQuery besteht. Weitere Informationen finden Sie unter [Zusätzliche Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm).

[Zurück zum Anfang](#top)

## I

### IF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code><b>IF</b> &lt;test1&gt; THEN &lt;then1&gt; <br>[ELSEIF &lt;test2&gt; THEN &lt;then2&gt;...]<br>[ELSE &lt;default&gt;] <br>END</code></td></tr><tr><td>Ausgabe</td><td>Hängt vom Datentyp der <code>&lt;then&gt;</code>-Werte ab.</td></tr><tr><td>Definition</td><td><p>Prüft eine Reihe von Ausdrücken und gibt den Wert <code>&lt;then&gt;</code> für den ersten wahren <code>&lt;test&gt;</code> zurück.</p></td></tr><tr><td>Beispiel</td><td><pre>IF [Season] = "Summer"&nbsp;THEN&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;THEN&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br><b>END</b></pre><p><i>"Wenn 'Season' (Jahreszeit) = 'Summer' (Sommer), dann gib 'Sandals' (Sandalen) zurück. Wenn nicht, schau dir den nächsten Ausdruck an. Wenn Jahreszeit = Winter, dann gib 'Boots' (Stiefel) zurück. Wenn keiner der Ausdrücke wahr ist, gib 'Sneakers' (Turnschuhe) zurück.</i></p></td></tr><tr><td>Hinweise</td><td><p>Siehe auch <a href="#IF" class="xref">IF</a> und <a href="#IIF" class="xref">IIF</a>.</p><p>Verwendet mit <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> und <a href="#END" class="xref">END</a></p></td></tr></tbody></table>

### IFNULL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>IFNULL(expr1, expr2)</code></td></tr><tr><td>Ausgabe</td><td>Hängt vom Datentyp der <code>&lt;expr&gt;</code>-Werte ab.</td></tr><tr><td>Definition</td><td><p>Gibt den Ausdruck <code>&lt;expr1&gt;</code> zurück, sofern er nicht null ist; andernfalls wird <code>&lt;expr2&gt;</code> zurückgegeben.</p></td></tr><tr><td>Beispiel</td><td><pre>IFNULL([Assigned Room], "TBD")</pre><p><i>"Wenn das Feld 'Assigned Room' (Zugewiesenes Zimmer) nicht null ist, gib seinen Wert zurück. Wenn das Feld 'Assigned Room' null ist, gib stattdessen 'TBD' (Noch nicht festgelegt) zurück."</i></p></td></tr><tr><td>Hinweise</td><td><p>Vergleich mit <a href="#ISNULL" class="xref">ISNULL</a>. <code>IFNULL</code> gibt immer einen Wert zurück. <code>ISNULL</code>&nbsp;gibt einen booleschen Wert (TRUE oder FALSE) zurück.</p><p>Siehe auch <a href="#ZN" class="xref">ZN</a>.</p></td></tr></tbody></table>

### IIF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code><b>IIF</b>(&lt;test&gt;, &lt;then&gt;, &lt;else&gt;, [&lt;unknown&gt;])</code></td></tr><tr><td>Ausgabe</td><td>Hängt vom Datentyp der Werte im Ausdruck ab.</td></tr><tr><td>Definition</td><td>Prüft, ob eine Bedingung erfüllt ist (<code>&lt;test&gt;</code>) und gibt <code>&lt;then&gt;</code> zurück, wenn der Test "true" ist, <code>&lt;else&gt;</code>, wenn der Test "false" ist, und einen optionalen Wert für <code>&lt;unknown&gt;</code>, wenn der Test null ist. Wenn die optionale Unbekannte nicht spezifiziert ist, gibt <code>IIF</code> null zurück.</td></tr><tr><td>Beispiel</td><td><pre>IIF([Season] = 'Summer', 'Sandals', 'Other footwear')</pre><p><i>"Wenn 'Season' (Jahreszeit) = 'Summer' (Sommer), dann gib 'Sandals' (Sandalen) zurück. Wenn nicht, gib andere Schuhe zurück"</i></p><pre>IIF([Season] = 'Summer', 'Sandals', <br>   IIF('Season' = 'Winter', 'Boots',  'Other footwear')<br>)</pre><p><i>"Wenn 'Season' (Jahreszeit) = 'Summer' (Sommer), dann gib 'Sandals' (Sandalen) zurück. Wenn nicht, schau dir den nächsten Ausdruck an. Wenn Jahreszeit = Winter, dann gib 'Boots' (Stiefel) zurück. Wenn beides nicht zutrifft, gib 'Sneakers' (Turnschuhe) zurück."</i></p><pre>IIF('Season' = 'Summer', 'Sandals', <br>   IIF('Season' = 'Winter', 'Boots',  <br>      IIF('Season' = 'Spring', 'Sneakers', 'Other footwear')<br>   )<br>)</pre><p><i>"Wenn 'Season' (Jahreszeit) = 'Summer' (Sommer), dann gib 'Sandals' (Sandalen) zurück. Wenn nicht, schau dir den nächsten Ausdruck an. Wenn Jahreszeit = Winter, dann gib 'Boots' (Stiefel) zurück. Wenn keiner der Ausdrücke wahr ist, gib 'Sneakers' (Turnschuhe) zurück."</i></p></td></tr><tr><td>Hinweise</td><td><p>Siehe auch <a href="#IF" class="xref">IF</a> und<a href="#CASE" class="xref">CASE</a>.</p><p><code>IIF</code> hat kein Äquivalent zu <code>ELSEIF</code> (wie <code>IF</code>) und auch keine wiederholten <code>WHEN</code>-Klauseln (wie <code>CASE</code>). Stattdessen können mehrere Tests nacheinander ausgewertet werden, indem <code>IIF</code>-Aussagen als das Element <code>&lt;unknown&gt;</code> verschachtelt werden. Das erste (äußerste) "true" wird zurückgegeben.</p><p>Das heißt, in der folgenden Berechnung ist das Ergebnis rot und nicht orange, da der Ausdruck nicht weiter ausgewertet wird, sobald A=A als wahr ausgewertet wird:</p><p><code>IIF('A' = 'A', 'Red', IIF('B' = 'B', 'Orange',  IIF('C' = 'D', 'Yellow', 'Green')))</code></p></td></tr></tbody></table>

### IN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>&lt;expr1&gt; IN &lt;expr2&gt;</code></td></tr><tr><td>Ausgabe</td><td>Boolesch (TRUE oder FALSE)</td></tr><tr><td>Definition</td><td>Gibt <code>TRUE</code> zurück, wenn ein beliebiger Wert in <code>&lt;expr1&gt;</code> mit einem beliebigen Wert in <code>&lt;expr2&gt;</code> übereinstimmt.</td></tr><tr><td>Beispiel</td><td><pre>SUM([Cost]) IN&nbsp;(1000, 15, 200)</pre><p><i>"Ist der Wert des Kostenfelds 1000, 15 oder 200?"</i></p><pre>[Field] IN&nbsp;[Set]</pre><p><i>"Ist der Wert des Felds im Satz vorhanden?"</i></p></td></tr><tr><td>Hinweise</td><td><p>Die Werte in <code>&lt;expr2&gt;</code> können ein Satz, eine Liste von Literalwerten oder ein kombiniertes Feld sein.</p><p>Siehe auch <a href="#WHEN" class="xref">WHEN</a>.</p></td></tr></tbody></table>

### INCLUDE

Weitere Informationen finden Sie unter [Detailgenauigkeitsausdrücke](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_lod.htm).

### INDEX

`INDEX( )`

Weitere Informationen dazu finden Sie unter [Tabellenberechnungsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm).

### INT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>INT(expression)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Konvertiert das Argument in eine ganze Zahl. Bei Ausdrücken kürzt diese Funktion das Ergebnis zur nächsten ganzen Zahl gegen null.</td></tr><tr><td>Beispiel</td><td><pre>INT(8/3) = 2</pre><pre>INT(-9.7) = -9</pre></td></tr><tr><td>Hinweise</td><td><p>Bei der Konvertierung einer Zeichenfolge in eine ganze Zahl, wird sie zunächst in eine Gleitkommazahl konvertiert und anschließend gerundet.</p><p>Siehe auch <code><a href="#FLOAT" class="xref">FLOAT</a></code>, was eine Dezimalzahl zurückgibt.<br>Siehe auch <a href="#ROUND" class="xref">ROUND</a>, <a href="#CEILING" class="xref">CEILING</a> und <a href="#FLOOR" class="xref">FLOOR</a></p></td></tr></tbody></table>

### INTERSECTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>INTERSECTS (&lt;geometry1&gt;, &lt;geometry2&gt;)</code></td></tr><tr><td>Ausgabe</td><td>Boolesch</td></tr><tr><td>Definition</td><td>Gibt einen booleschen Wert (TRUE/FALSE) zurück, der angibt, ob sich zwei Geometrien räumlich überlappen.</td></tr><tr><td>Hinweise</td><td>Unterstützte Kombinationen: Punkt/Polygon, Linie/Polygon und Polygon/Polygon.</td></tr></tbody></table>

### ISDATE

Überprüft, ob die Zeichenfolge ein gültiges Datumsformat ist.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISDATE(string)</code></td></tr><tr><td>Ausgabe</td><td>Boolesch</td></tr><tr><td>Definition</td><td>Gibt "true" zurück, wenn eine angegebene Zeichenfolge (<code>&lt;string&gt;</code>) ein gültiges Datum darstellt.</td></tr><tr><td>Beispiel</td><td><pre>ISDATE(09/22/2018) = true</pre><pre>ISDATE(22SEP18) = false</pre></td></tr><tr><td>Hinweise</td><td>Das erforderliche Argument muss eine Zeichenfolge sein. ISDATE kann nicht für ein Feld von einem Datentyp "Datum" verwendet werden – die Berechnung würde eine Fehler zurückgeben.</td></tr></tbody></table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISFULLNAME("User Full Name")</code></td></tr><tr><td>Ausgabe</td><td>Boolesch</td></tr><tr><td>Definition</td><td><p>Gibt <code>TRUE</code> zurück, wenn der vollständige Name des aktuellen Benutzers der angegebene vollständige Name ist. Andernfalls wird <code>FALSE</code> zurückgegeben.</p></td></tr><tr><td>Beispiel</td><td><pre>ISFULLNAME("Hamlin Myrer")</pre></td></tr><tr><td>Hinweise</td><td><p>Das Argument <code>&lt;"User Full Name"&gt;</code> muss eine literale Zeichenfolge sein, kein Feldwert.</p><p>Diese Funktion prüft:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> und <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: den vollständigen Namen des angemeldeten Benutzers</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: den vollständigen lokalen oder Netzwerknamen des Benutzers</li></ul></td></tr></tbody></table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISMEMBEROF("Group Name")</code></td></tr><tr><td>Ausgabe</td><td>Boolescher Wert oder Null</td></tr><tr><td>Definition</td><td><p>Gibt <code>TRUE</code> zurück, wenn die Person, die gerade Tableau verwendet, Mitglied einer Gruppe ist, die mit der angegebenen Zeichenfolge übereinstimmt, und <code>FALSE</code>, wenn sie kein Mitglied ist, und <code>NULL</code>, wenn sie nicht angemeldet ist.</p></td></tr><tr><td>Beispiel</td><td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre></td></tr><tr><td>Hinweise</td><td><p>Das Argument <code>&lt;"Group Full Name"&gt;</code> muss eine literale Zeichenfolge sein, kein Feldwert.</p><p>Wenn der Benutzer in <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> oder <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> angemeldet ist, wird die Gruppenmitgliedschaft durch Tableau-Gruppen bestimmt. Die Funktion gibt "TRUE" zurück, wenn die angegebene Zeichenfolge "Alle Benutzer" lautet.</p><p>Die Funktion <code>ISMEMBEROF( )</code> akzeptiert auch Active Directory-Domänen. Die Active Directory-Domäne muss in der Berechnung mit dem Gruppennamen angegeben werden.</p></td></tr></tbody></table>

### ISNULL

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISNULL(expression)</code></td></tr><tr><td>Ausgabe</td><td>Boolesch (TRUE oder FALSE)</td></tr><tr><td>Definition</td><td><p>Gibt "true" zurück, wenn <code>&lt;expression&gt;</code> NULL ist (keine gültigen Daten enthält).</p></td></tr><tr><td>Beispiel</td><td><pre>ISNULL([Assigned Room])</pre><p><i>"Ist das Feld 'Assigned Room" (Zugewiesenes Zimmer) null?"</i></p></td></tr><tr><td>Hinweise</td><td><p>Vergleichen Sie dieses mit <a href="#IFNULL" class="xref">IFNULL</a>. <code>IFNULL</code> gibt immer einen Wert zurück. <code>ISNULL</code> gibt einen booleschen Wert zurück.</p><p>Siehe auch <a href="#ZN" class="xref">ZN</a>.</p></td></tr></tbody></table>

### ISOQUARTER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISOQUARTER(date)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Gibt das auf der ISO8601-Woche basierende Quartal eines bestimmten Datums (<code>&lt;date&gt;</code>) als Ganzzahl zurück.</td></tr><tr><td>Beispiel</td><td><pre>ISOQUARTER(#1986-03-25#) = 1</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> und die Nicht-ISO-Äquivalente.</td></tr></tbody></table>

### ISOWEEK

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISOWEEK(date)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Gibt die auf der ISO8601-Woche basierende Woche eines bestimmten Datums (<code>&lt;date&gt;</code>) als Ganzzahl zurück.</td></tr><tr><td>Beispiel</td><td><pre>ISOWEEK(#1986-03-25#) = 13</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> und die Nicht-ISO-Äquivalente.</td></tr></tbody></table>

### ISOWEEKDAY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISOWEEKDAY(date)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Gibt den auf der ISO8601-Woche basierenden Wochentag eines bestimmten Datums (<code>&lt;date&gt;</code>) als Ganzzahl zurück.</td></tr><tr><td>Beispiel</td><td><pre>ISOWEEKDAY(#1986-03-25#) = 2</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> und die Nicht-ISO-Äquivalente</td></tr></tbody></table>

### ISOYEAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISOYEAR(date)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Gibt das auf der ISO8601-Woche basierende Jahr eines bestimmten Datums als Ganzzahl zurück.</td></tr><tr><td>Beispiel</td><td><pre>ISOYEAR(#1986-03-25#) = 1,986</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code> und die Nicht-ISO-Äquivalente.</td></tr></tbody></table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISUSERNAME("username")</code></td></tr><tr><td>Ausgabe</td><td>Boolesch</td></tr><tr><td>Definition</td><td>Gibt <code>TRUE</code> zurück, wenn der Benutzername des aktuellen Benutzers dem angegebenen Benutzernamen <code>&lt;username&gt;</code> entspricht. Andernfalls wird <code>FALSE</code> zurückgegeben.</td></tr><tr><td>Beispiel</td><td><pre>ISUSERNAME("hmyrer")</pre></td></tr><tr><td>Hinweise</td><td><p>Das Argument <code>&lt;"username"&gt;</code> muss eine literale Zeichenfolge sein, kein Feldwert.</p><p>Diese Funktion prüft:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> und <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: den Benutzernamen des angemeldeten Benutzers</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: den lokalen oder Netzwerk-Benutzernamen für den Benutzer</li></ul></td></tr></tbody></table>

[Zurück zum Anfang](#top)

## J

[Zurück zum Anfang](#top)

## K

[Zurück zum Anfang](#top)

## L

### LAST

`LAST()`

Weitere Informationen dazu finden Sie unter [Tabellenberechnungsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm).

### LEFT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>	LEFT(string, number)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt den linken Teil einer Zeichenfolge mit der angegebenen Anzahl an Zeichen (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>LEFT("Matador", 4) = "Mata"</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <a href="#MID" class="xref">MID</a> und <a href="#RIGHT" class="xref">RIGHT</a>.</td></tr></tbody></table>

### LEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LEN(string)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt die Länge der Zeichenfolge <code>&lt;string&gt;</code> zurück.</td></tr><tr><td>Beispiel</td><td><pre>LEN("Matador") = 7</pre></td></tr><tr><td>Hinweise</td><td>Nicht zu verwechseln mit der räumlichen Funktion <code><a href="#LENGTH" class="xref">LENGTH</a></code>.</td></tr></tbody></table>

### LENGTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LENGTH(geometry, 'units')</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt die geodätische Pfadlänge der Linienzeichenfolge(n) in der <code>&lt;geometry&gt;</code> in der gegebenen Einheit <code>&lt;units&gt;</code> zurück.</td></tr><tr><td>Beispiel</td><td><pre>LENGTH([Spatial], 'metres')</pre></td></tr><tr><td>Hinweise</td><td><p>Das Ergebnis ist <code>&lt;NaN&gt;</code>, wenn das Geometrieargument keine Linienzeichenfolgen hat, obwohl andere Elemente zulässig sind.</p><p>Nicht zu verwechseln mit der String-Funktion <code><a href="#LEN" class="xref">LEN</a></code>.</p></td></tr></tbody></table>

### LN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LN(number)</code></td></tr><tr><td>Ausgabe</td><td><p>Zahl</p><p>Die Ausgabe ist <code>Null</code>, wenn das Argument kleiner oder gleich Null ist.</p></td></tr><tr><td>Definition</td><td>Gibt den natürlichen Logarithmus einer Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>LN(50) = 3.912023005</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#EXP" class="xref">EXP</a></code> und <code><a href="#LOG" class="xref">LOG</a></code>.</td></tr></tbody></table>

### LOG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LOG(number, [base])</code><p>Wenn das optionale Basisargument nicht vorhanden ist, wird Basis 10 verwendet.</p></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt den Logarithmus einer Zahl <code>&lt;number&gt;</code> zur Basis <code>&lt;base&gt;</code>zurück.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">LOG(16,4) = 2</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#POWER" class="xref">POWER</a></code> <code><a href="#LN" class="xref">LN</a></code>.</td></tr></tbody></table>

### LOG2

`LOG2(number)`

Wird nur unterstützt, wenn eine Verbindung zu Google BigQuery besteht. Weitere Informationen finden Sie unter [Zusätzliche Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm).

### LOOKUP

`LOOKUP(expression, [offest])`

Weitere Informationen dazu finden Sie unter [Tabellenberechnungsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm).

### LOWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LOWER(string)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt die bereitgestellte <code>&lt;string&gt;</code> in Kleinbuchstaben zurück.</td></tr><tr><td>Beispiel</td><td><pre>LOWER("ProductVersion") = "productversion"</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <a href="#UPPER" class="xref">UPPER</a> und <a href="#PROPER" class="xref">PROPER</a>.</td></tr></tbody></table>

### LTRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>	LTRIM(string)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt die bereitgestellte Zeichenfolge (<code>&lt;string&gt;</code>) zurück und entfernt dabei alle vorangestellten Leerzeichen.</td></tr><tr><td>Beispiel</td><td><pre>LTRIM(" Matador ") = "Matador "</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <a href="#RTRIM" class="xref">RTRIM</a>.</td></tr></tbody></table>

### LTRIM\_THIS

`LTRIM_THIS(string, string)`

Wird nur unterstützt, wenn eine Verbindung zu Google BigQuery besteht. Weitere Informationen finden Sie unter [Zusätzliche Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm).

[Zurück zum Anfang](#top)

## M

### MAKEDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKEDATE(year, month, day)</code></td></tr><tr><td>Ausgabe</td><td>Datum</td></tr><tr><td>Definition</td><td>Gibt einen Datumswert zurück, der aus den angegebenen Werten für <code>&lt;year&gt;</code>, <code>&lt;month&gt;</code> und <code>&lt;day&gt;</code> gebildet wird.</td></tr><tr><td>Beispiel</td><td><pre>MAKEDATE(1986,3,25) = #1986-03-25#</pre></td></tr><tr><td>Hinweise</td><td><p class="note"><b>Anmerkung</b>: Fehlerhaft eingegebene Werte werden so angepasst, dass sie ein Datum ergeben. So würde zum Beispiel <code>MAKEDATE(2020,4,31) = May 1, 2020</code> ausgeben, anstatt einen Fehler zu melden, dass es keinen 31.&nbsp;Tag im April gibt.</p><p>Ist für Extrakte verfügbar. Prüfen Sie die Verfügbarkeit in anderen Datenquellen.</p><p><code>MAKEDATE</code> erfordert numerische Eingaben für die Teile eines Datums. Wenn Ihre Daten eine Zeichenfolge sind, die ein Datum darstellen soll, versuchen Sie es mit der Funktion <code><a href="#DATE" class="xref">DATE</a></code>. <code>DATE</code> erkennt viele Standarddatumsformate automatisch. Wenn <code>DATE</code> die Eingabe jedoch nicht erkennt, versuchen Sie es mit <code><a href="#DATEPARSE" class="xref">DATEPARSE</a></code>.</p></td></tr></tbody></table>

### MAKEDATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKEDATETIME(date, time)</code></td></tr><tr><td>Ausgabe</td><td>Datum/Uhrzeit</td></tr><tr><td>Definition</td><td>Gibt einen Datum/Zeit-Wert zurück, der ein Datum (<code>&lt;date&gt;</code>) und eine Uhrzeit (<code>&lt;time&gt;</code>) kombiniert. Das Datum kann den Datentyp Datum, Datum/Zeit oder Zeichenfolge haben. Die Uhrzeit muss ein Datum/Zeit-Wert sein.</td></tr><tr><td>Beispiel</td><td><pre>MAKEDATETIME("1899-12-30", #07:59:00#) = #12/30/1899 7:59:00 AM#</pre><pre>MAKEDATETIME([Date], [Time]) = #1/1/2001 6:00:00 AM#</pre></td></tr><tr><td>Hinweise</td><td><p>Diese Funktion ist nur für MySQL-kompatible Verbindungen verfügbar (für Tableau wären das MySQL und Amazon Aurora).</p><p><code><a href="#MAKETIME" class="xref">MAKETIME</a></code> ist eine ähnliche Funktion, die für Tableau-Datenextrakte und einige andere Datenquellen verfügbar ist.</p></td></tr></tbody></table>

### MAKELINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td></tr><tr><td>Ausgabe</td><td>Geometrie (Linie)</td></tr><tr><td>Definition</td><td>Erzeugt eine Linienmarkierung zwischen zwei Punkten</td></tr><tr><td>Beispiel</td><td><pre>MAKELINE(MAKEPOINT(47.59, -122.32), MAKEPOINT(48.5, -123.1))</pre></td></tr><tr><td>Hinweise</td><td>Nützlich zum Erstellen von Ursprungs-Ziel-Karten.</td></tr></tbody></table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td></tr><tr><td>Ausgabe</td><td>Geometrie (Punkt)</td></tr><tr><td>Definition</td><td><p>Konvertiert Daten aus Breiten- und Längengradspalten <code>&lt;latitude&gt;</code> und <code>&lt;longitude&gt;</code> in Raumobjekte.</p><p>Wenn das optionale Argument <code>&lt;SRID&gt;</code> hinzugefügt wird, können die Eingaben andere projizierte geografische Koordinaten sein.</p></td></tr><tr><td>Beispiel</td><td><pre>MAKEPOINT(48.5, -123.1)</pre><pre>MAKEPOINT([AirportLatitude], [AirportLongitude])</pre><pre>MAKEPOINT([Xcoord],[Ycoord], 3493)</pre></td></tr><tr><td>Hinweise</td><td><p><code>MAKEPOINT</code> kann nicht die automatisch generierten Breiten- und Längengradfelder verwenden. Die Datenquelle muss die Koordinaten nativ enthalten.</p><p>SRID ist ein räumlicher Referenzkennzeichner, der Codes aus dem <a href="https://epsg.io/" target="_blank">ESPG-Referenzsystem</a> verwendet, um Koordinatensysteme zu bestimmen. Wenn SRID nicht angegeben ist, wird WGS84 angenommen und die Parameter werden als Breitengrad / Längengrad in Grad behandelt.</p><p>Mit <code>MAKEPOINT</code> können Sie eine Datenquelle räumlich aktivieren, sodass sie über eine räumliche Verknüpfung mit einer räumlichen Datei verknüpft werden kann. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/maps_spatial_join.htm" target="_blank">Verknüpfen räumlicher Dateien in Tableau</a>.</p></td></tr></tbody></table>

### MAKETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKETIME(hour, minute, second)</code></td></tr><tr><td>Ausgabe</td><td>Datum/Uhrzeit</td></tr><tr><td>Definition</td><td>Gibt einen Datumswert zurück, der aus den angegebenen Werten für <code>&lt;hour&gt;</code>, <code>&lt;minute&gt;</code> und <code>&lt;second&gt;</code> gebildet wird.</td></tr><tr><td>Beispiel</td><td><pre>MAKETIME(14, 52, 40) = #1/1/1899 14:52:40#</pre></td></tr><tr><td>Hinweise</td><td><p>Da Tableau nicht den Datentyp "Uhrzeit" unterstützt, sondern nur "Datum/Uhrzeit"(datetime), ist die Ausgabe ein Wert im Format "Datum+Uhrzeit". Im Datumsteil des Feldes wird "01.01.1899" stehen.</p><p>Ähnliche Funktion wie <code><a href="#MAKEDATETIME" class="xref">MAKEDATETIME</a></code>, die nur für MYSQL-kompatible Verbindungen verfügbar ist.</p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAX(expression)</code> oder <code>MAX(expr1, expr2)</code></td></tr><tr><td>Ausgabe</td><td>Gleicher Datentyp wie das Argument oder <code>NULL&nbsp;</code>, wenn ein Teil des Arguments null ist.</td></tr><tr><td>Definition</td><td><p>Gibt den Maximalwert der zwei Argumente zurück, die vom selben Datentyp sein müssen.</p><p><code>MAX</code> kann auch auf ein einzelnes Feld als Aggregation angewendet werden.</p></td></tr><tr><td>Beispiel</td><td><pre>MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>Hinweise</td><td><p><b>Für Zeichenfolgen</b></p><p><code>MAX</code> ist normalerweise der Wert, der in alphabetischer Reihenfolge an letzter Stelle steht.</p><p class="note">Bei Datenquellen einer Datenbank ist der Zeichenfolgenwert <code>MAX</code> in der Sortierfolge am höchsten und wird von der Datenbank für diese Spalte definiert.</p><p><b>Für Datumsangaben</b></p><p>Für Datumsangaben ist <code>MAX</code> das aktuellste Datum. Wenn <code>MAX</code> eine Aggregation ist, weist das Ergebnis keine Datumshierarchie auf. Wenn <code>MAX</code> ein Vergleich ist, behält das Ergebnis die Datumshierarchie bei.</p><p><b>Als Aggregation</b></p><p><code>MAX(expression)</code> ist eine Aggregatfunktion und gibt ein einziges aggregiertes Ergebnis zurück. Dieses wird in der Visualisierung als <code>AGG(expression)</code> angezeigt.</p><p><b>Als Vergleich</b></p><p><code>MAX(expr1, expr2)</code> vergleicht die beiden Werte und gibt einen Wert auf Zeilenebene zurück.</p><p>Siehe auch <code><a href="#MIN" class="xref">MIN</a></code>.</p></td></tr></tbody></table>

### MEDIAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MEDIAN(expression)</code></td></tr><tr><td>Definition</td><td>Gibt den Median eines Ausdrucks über alle Datensätze hinweg zurück. Null-Werte werden ignoriert.</td></tr><tr><td>Hinweise</td><td><code>MEDIAN</code> kann nur mit numerischen Feldern verwendet werden.</td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p><code>MEDIAN</code> ist für die folgenden Datenquellen <b>nicht</b> verfügbar: Access, Amazon Redshift, Cloudera Hadoop, HP Vertica, IBM DB2, IBM PDA (Netezza), Microsoft SQL Server, MySQL, SAP HANA, Teradata.</p><p>Bei anderen Datenquellentypen können Sie Ihre Daten in eine Extraktdatei extrahieren, um diese Funktion zu nutzen. Informationen dazu finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm" target="_blank">Extrahieren von Daten</a>.</p></td></tr></tbody></table>

### MID

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>(MID(string, start, [length])</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td><p>Gibt eine Zeichenfolge zurück, die an der angegebenen <code>&lt;start&gt;</code>-Position beginnt. Das erste Zeichen in der Zeichenfolge ist Position&nbsp;1.</p><p>Wird das optionale numerische Argument <code>&lt;length&gt;</code> hinzugefügt, enthält die zurückgegebene Zeichenfolge nur die angegebene Anzahl an Zeichen.</p></td></tr><tr><td>Beispiel</td><td><pre>MID("Calculation", 2) = "alculation"</pre><pre>MID("Calculation", 2, 5) ="alcul"</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch die unterstützten RegEx in der <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm" target="_blank">Dokumentation zu Zusatzfunktionen</a>.</td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MIN(expression)</code> oder <code>MIN(expr1, expr2)</code></td></tr><tr><td>Ausgabe</td><td>Gleicher Datentyp wie das Argument oder <code>NULL&nbsp;</code>, wenn ein Teil des Arguments null ist.</td></tr><tr><td>Definition</td><td><p>Gibt den Minimalwert der zwei Argumente zurück, die vom selben Datentyp sein müssen.</p><p><code>MIN </code>kann auch auf ein einzelnes Feld als Aggregation angewendet werden.</p></td></tr><tr><td>Beispiel</td><td><pre>MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>Hinweise</td><td><p><b>Für Zeichenfolgen</b></p><p><code>MIN</code> ist normalerweise der Wert, der in alphabetischer Reihenfolge an erster Stelle steht.</p><p class="note">Bei Datenquellen einer Datenbank ist der Zeichenfolgenwert <code>MIN</code> in der Sortierfolge am niedrigsten und wird von der Datenbank für diese Spalte definiert.</p><p><b>Für Datumsangaben</b></p><p>Für Datumsangaben ist <code>MIN</code> das früheste Datum. Wenn <code>MIN</code> eine Aggregation ist, weist das Ergebnis keine Datumshierarchie auf. Wenn <code>MIN</code> ein Vergleich ist, behält das Ergebnis die Datumshierarchie bei.</p><p><b>Als Aggregation</b></p><p><code>MIN(expression)</code> ist eine Aggregatfunktion und gibt ein einziges aggregiertes Ergebnis zurück. Dieses wird in der Visualisierung als <code>AGG(expression)</code> angezeigt.</p><p><b>Als Vergleich</b></p><p><code>MIN(expr1, expr2)</code> vergleicht die beiden Werte und gibt einen Wert auf Zeilenebene zurück.</p><p>Siehe auch <code><a href="#MAX" class="xref">MAX</a></code>.</p></td></tr></tbody></table>

### Modellerweiterungen

Weitere Informationen dazu finden Sie unter [Tabellenberechnungsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm).

- MODEL\_EXTENSION\_BOOL
- MODEL\_EXTENSION\_INT
- MODEL\_EXTENSION\_REAL
- MODEL\_EXTENSION\_STR

### MODEL\_PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MODEL_PERCENTILE(
							<br>model_specification (optional),
							<br>target_expression,
						<br>predictor_expression(s))</code></td></tr><tr><td>Definition</td><td>Gibt die Wahrscheinlichkeit (zwischen 0 und 1) zurück, dass der erwartete Wert kleiner oder gleich der beobachteten Markierung ist, die durch den Zielausdruck und andere Prädiktoren definiert wird. Dies ist die A-Posteriori-Verteilungsfunktion oder kumulative Verteilungsfunktion (CDF, Cumulative Distribution Function).</td></tr><tr><td>Beispiel</td><td><pre>MODEL_PERCENTILE( SUM([Sales]),COUNT([Orders]))</pre></td></tr></tbody></table>

### MODEL\_QUANTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MODEL_QUANTILE(
							<br>model_specification (optional), 
							<br>quantile, 
							<br>target_expression,
						<br>predictor_expression(s))</code></td></tr><tr><td>Definition</td><td>Gibt einen numerischen Zielwert innerhalb des wahrscheinlichen Bereichs zurück, der durch den Zielausdruck und andere Prädiktoren bei einem angegebenen Quantil definiert wird. Dies ist das A-Posteriori-Quantil.</td></tr><tr><td>Beispiel</td><td><pre>MODEL_QUANTILE(0.5, SUM([Sales]), COUNT([Orders]))</pre></td></tr></tbody></table>

### MONTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MONTH(date)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Gibt den Monat des angegebenen Datums <code>&lt;date&gt;</code> als Ganzzahl zurück.</td></tr><tr><td>Beispiel</td><td><pre>MONTH(#1986-03-25#) = 3</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#QUARTER" class="xref">Quarter</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> und die ISO-Äquivalente</td></tr></tbody></table>

[Zurück zum Anfang](#top)

## N

### NOT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>NOT&nbsp;&lt;expression&gt;</code></td></tr><tr><td>Ausgabe</td><td>Boolesch (TRUE oder FALSE)</td></tr><tr><td>Definition</td><td>Führt eine logische Negation eines Ausdrucks durch.</td></tr><tr><td>Beispiel</td><td><pre>IF <b>NOT</b> [Season] = "Summer" <br>THEN 'Don't wear sandals' <br>ELSE&nbsp;'Wear sandals'&nbsp;<br><b>END</b></pre><p>„<i>Wenn die 'Season' (Jahreszeit) nicht gleich 'Summer' (Sommer) ist, dann gib </i>'Don't wear sandals' (Keine Sandalen tragen) zurück<i>. Wenn nicht, gib </i>'Wear sandals' (Trag Sandalen) zurück.<i>."</i></p></td></tr><tr><td>Hinweise</td><td><p>Wird oft mit <a href="#IF" class="xref">IF</a> und <a href="#IIF" class="xref">IIF</a> verwendet. Siehe auch <a href="#top" class="xref">Die Tableau-Funktionen in dieser Referenz sind alphabetisch geordnet. Klicken Sie auf einen Buchstaben, um zu dieser Stelle in der Liste zu springen. Sie können auch die Tastenkombination Strg+F (Command-F bei einem Mac-Computer) drücken, um ein Suchfeld für die Suche nach einer bestimmten Funktion zu öffnen.</a> und <a href="#OR" class="xref">OR</a>.</p></td></tr></tbody></table>

### NOW

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>NOW()</code></td></tr><tr><td>Ausgabe</td><td>Datum/Uhrzeit</td></tr><tr><td>Definition</td><td>Gibt das aktuelle lokale Systemdatum und die Uhrzeit zurück.</td></tr><tr><td>Beispiel</td><td><pre>NOW() = 1986-03-25 1:08:21 PM</pre></td></tr><tr><td>Hinweise</td><td><p><code>NOW</code> nimmt kein Argument entgegen.</p><p>Siehe auch <code><a href="#TODAY" class="xref">TODAY</a></code>, eine ähnliche Berechnung, die ein Datum anstatt Datum/Uhrzeit zurückgibt.</p><p>Wenn die Verbindung eine Direktverbindung ist, könnten das Systemdatum- und -uhrzeit aus einer anderen Zeitzone stammen. Weitere Informationen dazu, wie mit solchen Fällen umgegangen wird, finden Sie in der <a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=de-de">Knowledgebase</a>.</p></td></tr></tbody></table>

[Zurück zum Anfang](#top)

## O

### OR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>&lt;expr1&gt; OR &lt;expr2&gt;</code></td></tr><tr><td>Ausgabe</td><td>Boolesch (TRUE oder FALSE)</td></tr><tr><td>Definition</td><td>Führt eine logische Disjunktion von zwei Ausdrücken aus.</td></tr><tr><td>Beispiel</td><td><pre>IF [Season] = "Spring"&nbsp;<b>OR</b>&nbsp;[Season] = "Fall" <br>THEN&nbsp;"Sneakers" <br>END</pre><p><i>"Wenn entweder (Jahreszeit = Spring) oder (Season = Fall) (Jahreszeit= Herbst) zutrifft, dann gib 'Sneakers' (Turnschuhe) zurück."</i></p></td></tr><tr><td>Hinweise</td><td><p>Wird oft mit <a href="#IF" class="xref">IF</a> und <a href="#IIF" class="xref">IIF</a> verwendet. Siehe auch <a href="#top" class="xref">Die Tableau-Funktionen in dieser Referenz sind alphabetisch geordnet. Klicken Sie auf einen Buchstaben, um zu dieser Stelle in der Liste zu springen. Sie können auch die Tastenkombination Strg+F (Command-F bei einem Mac-Computer) drücken, um ein Suchfeld für die Suche nach einer bestimmten Funktion zu öffnen.</a> und <a href="#NOT" class="xref">NOT</a>.</p><p>Wenn für einen der beiden Ausdrücke <code>TRUE</code> zurückgegeben wird, ist das Ergebnis <code>TRUE</code>. Wenn für beide Ausdrücke <code>FALSE</code> zurückgegeben wird, ist das Ergebnis <code>FALSE</code>. Wenn für beide Ausdrücke <code>NULL</code> zurückgegeben wird, ist das Ergebnis <code>NULL</code>.</p><p>Wenn Sie eine Berechnung erstellen, in der das Ergebnis eines <code>OR</code>-Vergleichs in einem Arbeitsblatt angezeigt wird, zeigt Tableau <code>TRUE</code> und <code>FALSE</code> an. Sie können dies ändern, indem Sie im Dialogfeld "Formatieren" die entsprechende Einstellung vornehmen.</p><p class="note"><b>Hinweis</b>: Der Operator <code>OR</code> nutzt eine <em>Kurzschlussauswertung</em>. Das bedeutet, dass der zweite Ausdruck nicht mehr ausgewertet wird, wenn für den ersten Ausdruck <code>TRUE</code> zurückgegeben wird. Dies kann hilfreich sein, wenn der zweite Ausdruck zu einem Fehler führt, während für den ersten Ausdruck <code>TRUE</code> zurückgegeben wird. Denn in diesem Fall wird der zweite Ausdruck nie ausgewertet.</p></td></tr></tbody></table>

### OUTLINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>OUTLINE(&lt;spatial polygon&gt;)</code></td></tr><tr><td>Ausgabe</td><td>Geometrie</td></tr><tr><td>Definition</td><td>Konvertiert eine Polygongeometrie in Linienzeichenfolgen.</td></tr><tr><td>Hinweise</td><td><p>Nützlich zum Erstellen einer separaten Ebene für einen Umriss, der anders gestaltet werden kann als die Füllung.</p><p>Unterstützt Polygone innerhalb von Multipolygonen.</p></td></tr></tbody></table>

[Zurück zum Anfang](#top)

## P

### PARSE\_URL

`PARSE_URL(string, url_part)`

Wird nur bei Verbindung mit Cloudera Impala unterstützt. Weitere Informationen finden Sie unter [Zusätzliche Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm).

### PARSE\_URL\_QUERY

`PARSE_URL_QUERY(string, key)`

Wird nur bei Verbindung mit Cloudera Impala unterstützt. Weitere Informationen finden Sie unter [Zusätzliche Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm).

### PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>PERCENTILE(expression, number)</code></td></tr><tr><td>Definition</td><td>Gibt den Wert des angegebenen Ausdrucks <code>&lt;expression&gt;</code> als Perzentil zurück, das der angegebenen Zahl (<code>&lt;number&gt;</code>) entspricht. Die Zahl (<code>&lt;number&gt;</code>) muss eine numerische Konstante zwischen 0 und 1 (einschließlich) sein.</td></tr><tr><td>Beispiel</td><td><pre>PERCENTILE([Score], 0.9)</pre></td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p>Diese Funktion ist für die folgenden Datenquellen verfügbar: Nicht-Legacy-Microsoft Excel- und Textdatei-Verbindungen, Extrakte und Datenquellen vom Typ "Nur-Extrakt" (z.&nbsp;B. Google Analytics, OData oder Salesforce), sowie Datenquellen der Versionen Sybase IQ&nbsp;15.1 (und höher), Oracle&nbsp;10 (und höher), Cloudera Hive und Hortonworks Hadoop Hive sowie EXASolution&nbsp;4.2 (und höher).</p><p>Bei anderen Datenquellentypen können Sie Ihre Daten in eine Extraktdatei extrahieren, um diese Funktion zu nutzen. Informationen dazu finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm" target="_blank">Extrahieren von Daten</a>.</p></td></tr></tbody></table>

### PI

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>PI()</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt die numerische Konstante Pi (Kreiszahl) zurück: 3,14159.</td></tr><tr><td>Beispiel</td><td><pre>PI()&nbsp;= 3.14159</pre></td></tr><tr><td>Hinweise</td><td>Nützlich für Trig-Funktionen, deren Eingabe im Bogenmaß erfolgt.</td></tr></tbody></table>

### POWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>POWER(number, power)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Potenziert die Zahl (<code>&lt;number&gt;</code>) mit dem Exponenten (<code>&lt;power&gt;</code>).</td></tr><tr><td>Beispiel</td><td><pre>POWER(5,3) = 125<br>POWER([Temperature], 2)</pre></td></tr><tr><td>Hinweise</td><td>Sie können auch das Symbol ^ verwenden (z.&nbsp;B. <code>5^3 = POWER(5,3) = 125</code>).<p>Siehe auch <code><a href="#EXP" class="xref">EXP</a></code>, <code><a href="#LOG" class="xref">LOG</a></code> und <code><a href="#SQUARE" class="xref">SQUARE</a></code>.</p></td></tr></tbody></table>

### PREVIOUS\_VALUE

`PREVIOUS_VALUE(expression)`

Weitere Informationen dazu finden Sie unter [Tabellenberechnungsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm).

### PROPER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>PROPER(string)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td><p>Gibt die angegebene Zeichenfolge (<code>&lt;string&gt;</code>) so zurück, dass der erste Buchstabe jedes Wortes groß und die restlichen Buchstaben klein geschrieben sind.</p></td></tr><tr><td>Beispiel</td><td><pre>PROPER("PRODUCT name") = "Product Name"</pre><pre>PROPER("darcy-mae") = "Darcy-Mae"</pre></td></tr><tr><td>Hinweise</td><td><p>Leerzeichen und nicht-alphanumerische Zeichen (z.&nbsp;B. Interpunktionszeichen) werden als Trennzeichen behandelt.</p><p>Siehe auch <a href="#LOWER" class="xref">LOWER</a> und <a href="#UPPER" class="xref">UPPER</a>.</p></td></tr></tbody></table>

[Zurück zum Anfang](#top)

## Q

### Quarter

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>QUARTER(date)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Gibt das Quartal des angegebenen Datums <code>&lt;date&gt;</code> als Ganzzahl zurück.</td></tr><tr><td>Beispiel</td><td><pre>QUARTER(#1986-03-25#) = 1</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> und die ISO-Äquivalente</td></tr></tbody></table>

[Zurück zum Anfang](#top)

## R

### RADIANS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>RADIANS(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl (Winkel im Bogenmaß)</td></tr><tr><td>Definition</td><td>Wandelt eine in Grad angegebene Zahl (<code>&lt;number&gt;</code>) in Bogenmaß (Radiant) um.</td></tr><tr><td>Beispiel</td><td><pre>RADIANS(180) = 3.14159</pre></td></tr><tr><td>Hinweise</td><td>Die Umkehrfunktion <code><a href="#DEGREES" class="xref">DEGREES</a></code> nimmt einen Winkel im Bogenmaß und gibt den Winkel in Grad zurück.</td></tr></tbody></table>

### RANK-Tabellenberechnungsfunktionen

Weitere Informationen dazu finden Sie unter [Tabellenberechnungsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm).

- `RANK(expression, ['asc' | 'desc'])`
- `RANK_DENSE(expression, ['asc' | 'desc'])`
- `RANK_MODIFIED(expression, ['asc' | 'desc'])`
- `RANK_PERCENTILE(expression, ['asc' | 'desc'])`
- `RANK_UNIQUE(expression, ['asc' | 'desc'])`

### RAWSQL-Funktionen

Weitere Informationen finden Sie unter [Pass-Through-Funktionen (RAWSQL)](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_passthrough.htm).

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

### REGEXP-Funktionen.

Weitere Informationen finden Sie unter [Zusätzliche Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm).

- `REGEXP_EXTRACT(string, pattern)`
- `REGEXP_EXTRACT_NTH(string, pattern, index)`
- `REGEXP_EXTRACT_NTH(string, pattern, index)`
- `REGEXP_MATCH(string, pattern)`
- `REGEXP_REPLACE(string, pattern, replacement)`

### REPLACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>REPLACE(string, substring, replacement</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Sucht nach <code>&lt;string&gt;</code> für <code>&lt;substring&gt;</code> und ersetzt diesen durch <code>&lt;replacement&gt;</code>. Falls die <code>&lt;substring&gt;</code> nicht gefunden wird, bleibt die Zeichenfolge unverändert.</td></tr><tr><td>Beispiel</td><td><pre>REPLACE("Version 3.8", "3.8", "4x") = "Version 4x"</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code>REGEXP_REPLACE</code> in der <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm" target="_blank">Dokumentation zu Zusatzfunktionen</a>.</td></tr></tbody></table>

### RIGHT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>RIGHT(string, number)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt den rechten Teil einer Zeichenfolge mit der angegebenen Anzahl an Zeichen (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>RIGHT("Calculation", 4) = "tion"</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <a href="#LEFT" class="xref">LEFT</a> und <a href="#MID" class="xref">MID</a>.</td></tr></tbody></table>

### ROUND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ROUND(number, [decimals])</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td><p>Rundet die Zahl <code>&lt;number&gt;</code> auf eine angegebene Anzahl an Dezimalstellen.</p><p>Das optionale Argument <code>decimals</code> gibt an, wie viele dezimale Genauigkeitspunkte im Endergebnis einbezogen werden. Fehlt <code>decimals</code>, so wird die Zahl auf die nächste ganze Zahl gerundet.</p></td></tr><tr><td>Beispiel</td><td><pre>ROUND(1/3, 2) = 0.33</pre></td></tr><tr><td>Hinweise</td><td><p>Einige Datenbanken wie SQL Server ermöglichen die Angabe einer negativen Länge, wobei -1 die Zahl auf Vielfache von 10, -2 auf Vielfache von 100 usw. rundet. Dies trifft nicht auf alle Datenbanken zu. Es gilt beispielsweise nicht für Excel oder Access.</p><blockquote><p>[!TIP]</p><p><b>Tipp</b>: Da ROUND aufgrund der zugrunde liegenden Fließkommadarstellung von Zahlen Probleme verursachen kann (so wird beispielsweise 9,405 auf 9,40 gerundet), ist es möglicherweise besser, die Zahl auf die gewünschte Anzahl von Dezimalstellen <a href="https://help.tableau.com/current/pro/desktop/de-de/formatting_specific_numbers.htm">zu formatieren</a>, anstatt sie zu runden. Wenn 9,405 auf zwei Dezimalstellen formatiert wird, würde dies den erwarteten Wert von 9,41 ergeben.</p></blockquote><p>Siehe auch <code><a href="#CEILING" class="xref">CEILING</a></code> und <code><a href="#FLOOR" class="xref">FLOOR</a></code>.</p></td></tr></tbody></table>

### RTRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>RTRIM(string)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt die bereitgestellte Zeichenfolge (<code>&lt;string&gt;</code>) zurück und entfernt dabei alle nachgestellten Leerzeichen.</td></tr><tr><td>Beispiel</td><td><pre>RTRIM(" Calculation ") = " Calculation"</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <a href="#LTRIM" class="xref">LTRIM</a> und <a href="#TRIM" class="xref">TRIM</a>.</td></tr></tbody></table>

### RTRIM\_THIS

`RTRIM_THIS(string, string)`

Wird nur unterstützt, wenn eine Verbindung zu Google BigQuery besteht. Weitere Informationen finden Sie unter [Zusätzliche Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm).

### RUNNING-Tabellenberechnungsfunktionen

Weitere Informationen dazu finden Sie unter [Tabellenberechnungsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm).

- `RUNNING_AVG(expression)`
- `RUNNING_COUNT(expression)`
- `RUNNING_MAX(expression)`
- `RUNNING_MIN(expression)`
- `RUNNING_SUM(expression)`

[Zurück zum Anfang](#top)

## S

### SCRIPT-Analyse-Erweiterung

Weitere Informationen dazu finden Sie unter [Tabellenberechnungsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm).

- `SCRIPT_BOOL`
- `SCRIPT_INT`
- `SCRIPT_REAL`
- `SCRIPT_STR`

### SHAPETYPE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SHAPETYPE(&lt;geometry&gt;)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt eine Zeichenfolge zurück, die die Struktur der räumlichen Geometrie beschreibt, z. B. Empty, Point, MultiPoint, LineString, MultiLinestring, Polygon, MultiPolygon, Mixed und nicht unterstützt</td></tr><tr><td>Beispiel</td><td><pre>SHAPETYPE(MAKEPOINT(48.5, -123.1)) = "Point"</pre></td></tr></tbody></table>

### SIGN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SIGN(number)</code></td></tr><tr><td>Ausgabe</td><td>-1, 0 oder 1</td></tr><tr><td>Definition</td><td>Gibt das Vorzeichen einer Zahl (<code>&lt;number&gt;</code>) zurück. Die folgenden Rückgabewerte sind möglich: -1, wenn die Zahl negativ ist; 0, wenn die Zahl 0 (null) ist; 1, wenn die Zahl positiv ist.</td></tr><tr><td>Beispiel</td><td><pre>SIGN(AVG(Profit)) = -1</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#ABS" class="xref">ABS</a></code>.</td></tr></tbody></table>

### SIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SIN(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt den Sinus eines im Bogenmaß angegebenen Winkels zurück.</td></tr><tr><td>Beispiel</td><td><pre>SIN(0) = 1.0<br>SIN(PI( )/4) = 0.707106781186548</pre></td></tr><tr><td>Hinweise</td><td><p>Die Umkehrfunktion <code><a href="#ASIN" class="xref">ASIN</a></code> nimmt den Sinus als Argument und gibt den Winkel im Bogenmaß zurück.</p><p>Siehe auch <code><a href="#PI" class="xref">PI</a></code>. Um einen Winkel von Grad in Bogenmaß umzurechnen, verwenden Sie <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</p></td></tr></tbody></table>

### SIZE

`SIZE()`

Weitere Informationen dazu finden Sie unter [Tabellenberechnungsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm).

### SPACE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SPACE(number)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge (eigentlich nur Leerzeichen)</td></tr><tr><td>Definition</td><td>Gibt eine Zeichenfolge zurück, die aus der angegebenen Anzahl an Leerzeichen besteht.</td></tr><tr><td>Beispiel</td><td><pre>SPACE(2) = "  "</pre></td></tr></tbody></table>

### SPLIT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SPLIT(string, delimiter, token number)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt eine Unterzeichenfolge von einer Zeichenfolge <code>&lt;string&gt;</code> zurück und unterteilt die Zeichenfolge anhand von Trennzeichen <code>&lt;delimiter&gt;</code> in eine Abfolge aus <code>&lt;tokens&gt;</code>.</td></tr><tr><td>Beispiel</td><td><pre>SPLIT ("a-b-c-d", "-", 2) = "b"</pre><pre>SPLIT ("a|b|c|d", "|", -2) = "c"</pre></td></tr><tr><td>Hinweise</td><td><p>Die Zeichenfolge wird als eine sich abwechselnde Sequenz aus Trennzeichen und Token interpretiert. Bei der Zeichenfolge <code>abc-defgh-i-jkl</code> mit dem Trennzeichen <code>-</code> lauten die Token beispielsweise (1) <code>abc</code>, (2) <code>defgh</code>, (3) <code>i</code> und (4) <code>jlk</code>.</p><p><code>SPLIT</code> gibt die Token entsprechend ihrer Tokennummer zurück. Wenn die Tokennummer positiv ist, werden die Token ab dem linken Ende der Zeichenfolge gezählt. Wenn die Tokennummer negativ ist, werden sie ab dem rechten Ende gezählt.</p><p>Siehe auch unterstützte REGEX in der <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm" target="_blank">Dokumentation zu Zusatzfunktionen</a>.</p></td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p>Die Befehle "Teilen" und "Benutzerdefiniertes Teilen" stehen für die folgenden Datenquellentypen zur Verfügung: Tableau-Datenextrakte, Microsoft&nbsp;Excel, Textdatei, PDF-Datei, Salesforce, OData, Microsoft&nbsp;Azure&nbsp;Market&nbsp;Place, Google&nbsp;Analytics, Vertica, Oracle, MySQL, PostgreSQL, Teradata, Amazon&nbsp;Redshift, Aster&nbsp;Data, Google&nbsp;Big&nbsp;Query, Cloudera&nbsp;Hadoop&nbsp;Hive, Hortonworks&nbsp;Hive und Microsoft&nbsp;SQL&nbsp;Server.</p><p>Einige Datenquellen setzen Limits in Bezug auf das Aufteilen einer Zeichenfolge. Weitere Informationen dazu finden Sie unter den Einschränkungen der SPLIT-Funktion weiter unten.</p></td></tr></tbody></table>

### SQRT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SQRT(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt die Quadratwurzel einer Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>SQRT(25) = 5</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#SQUARE" class="xref">SQUARE</a></code>.</td></tr></tbody></table>

### SQUARE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SQUARE(number)</code></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt das Quadrat einer Zahl (<code>&lt;number&gt;</code>) zurück.</td></tr><tr><td>Beispiel</td><td><pre>SQUARE(5) = 25</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#SQRT" class="xref">SQRT</a></code> und <code><a href="#POWER" class="xref">POWER</a></code>.</td></tr></tbody></table>

### STARTSWITH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>STARTSWITH(string, substring)</code></td></tr><tr><td>Ausgabe</td><td>Boolesch</td></tr><tr><td>Definition</td><td>Gibt "true" zurück, wenn <code>string</code> mit <code>substring</code> beginnt. Vorgestellte Leerzeichen werden ignoriert.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">STARTSWITH("Matador, "Ma") = TRUE</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <a href="#CONTAINS" class="xref">CONTAINS</a> sowie unterstützte REGEX in der <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm" target="_blank">Dokumentation zu Zusatzfunktionen</a>.</td></tr></tbody></table>

### STDEV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>STDEV(expression)</code></td></tr><tr><td>Definition</td><td>Gibt die statistische Standardabweichung aller Werte in einem Ausdruck <code>&lt;expression&gt;</code> basierend auf einer Stichprobe der Population zurück.</td></tr></tbody></table>

### STDEVP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>STDEVP(expression)</code></td></tr><tr><td>Definition</td><td>Gibt die statistische Standardabweichung aller Werte in einem Ausdruck <code>&lt;expression&gt;</code> basierend auf einer verzerrten Population zurück.</td></tr></tbody></table>

### STR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>STR(expression)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Konvertiert das Argument in eine Zeichenfolge.</td></tr><tr><td>Beispiel</td><td><pre>STR([ID])</pre></td></tr></tbody></table>

### SUM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SUM(expression)</code></td></tr><tr><td>Definition</td><td>Gibt die Summe aller Werte im Ausdruck <code>&lt;expression&gt;</code> zurück. Null-Werte werden ignoriert.</td></tr><tr><td>Hinweise</td><td><code>SUM</code> kann nur mit numerischen Feldern verwendet werden.</td></tr></tbody></table>

[Zurück zum Anfang](#top)

## T

### TAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>TAN(number)</code><p>Das Argument <code>&lt;number&gt;</code> ist der Winkel im Bogenmaß.</p></td></tr><tr><td>Ausgabe</td><td>Zahl</td></tr><tr><td>Definition</td><td>Gibt den Tangens eines Winkels zurück.</td></tr><tr><td>Beispiel</td><td><pre>TAN(PI ( )/4) = 1.0</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#ATAN2" class="xref">ATAN2</a></code>,<code><a href="#COT" class="xref">COT</a></code> und <code><a href="#PI" class="xref">PI</a></code>. Um einen Winkel von Grad in Bogenmaß umzurechnen, verwenden Sie <code><a href="#RADIANS" class="xref">RADIANS</a></code>.</td></tr></tbody></table>

### THEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>IF &lt;test1&gt; <b>THEN</b> &lt;then1&gt; 
							<br>[ELSEIF &lt;test2&gt; <b>THEN</b> &lt;then2&gt;...]
							<br>[ELSE &lt;default&gt;] 
						<br>END</code></td></tr><tr><td>Definition</td><td>Ein erforderlicher Teil eines <code>IF</code>-, <code>ELSEIF</code>- oder <code>CASE</code>-Ausdrucks, mit dem definiert wird, welches Ergebnis zurückgegeben werden soll, wenn ein bestimmter Wert oder Test "true" ist.</td></tr><tr><td>Beispiel</td><td><pre>IF [Season] = "Summer"&nbsp;<b>THEN</b>&nbsp;'Sandals' <br>ELSEIF&nbsp;[Season] = "Winter"&nbsp;<b>THEN</b>&nbsp;'Boots' <br>ELSE&nbsp;'Sneakers'&nbsp;<br>END</pre><p><i>"Wenn 'Season' (Jahreszeit) = 'Summer' (Sommer), dann gib 'Sandals' (Sandalen) zurück. Wenn nicht, schau dir den nächsten Ausdruck an. Wenn Jahreszeit = Winter, dann gib 'Boots' (Stiefel) zurück. Wenn keiner der Ausdrücke wahr ist, gib 'Sneakers' (Turnschuhe) zurück.</i></p><pre>CASE [Season] <br>WHEN 'Summer' <b>THEN</b> 'Sandals' <br>WHEN 'Winter' <b>THEN</b> 'Boots' <br>ELSE 'Sneakers' <br>END</pre><p><i>"Betrachte das Feld 'Season' (Jahreszeit). Wenn der Wert 'Summer' (Sommer) lautet, gib 'Sandals' (Sandalen) zurück. Wenn der Wert 'Winter' lautet, gib 'Boots' (Stiefel) zurück. Wenn keine der Optionen in der Berechnung mit den Angaben im Feld 'Season' übereinstimmt, gib 'Sneakers' (Turnschuhe) zurück."</i></p></td></tr><tr><td>Hinweise</td><td><p>Verwendet mit <a href="#CASE" class="xref">CASE</a>, <a href="#WHEN" class="xref">WHEN</a>, <a href="#IF" class="xref">IF</a>, <a href="#ELSEIF" class="xref">ELSEIF</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> und <a href="#END" class="xref">END</a></p></td></tr></tbody></table>

### TIMESTAMP\_TO\_USEC

`TIMESTAMP_TO_USEC(expression)`

Wird nur unterstützt, wenn eine Verbindung zu Google BigQuery besteht. Weitere Informationen finden Sie unter [Zusätzliche Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm).

### TLD

`TLD(string_url)`

Wird nur unterstützt, wenn eine Verbindung zu Google BigQuery besteht. Weitere Informationen finden Sie unter [Zusätzliche Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm).

### TODAY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>TODAY()</code></td></tr><tr><td>Ausgabe</td><td>Datum</td></tr><tr><td>Definition</td><td>Gibt das aktuelle lokale Systemdatum zurück.</td></tr><tr><td>Beispiel</td><td><pre>TODAY() = 1986-03-25</pre></td></tr><tr><td>Hinweise</td><td><p><code>TODAY</code> nimmt kein Argument entgegen.</p><p>Siehe auch <code><a href="#NOW" class="xref">NOW</a></code>, eine ähnliche Berechnung, die ein Datum/Uhrzeit anstatt eines Datums zurückgibt.</p><p>Wenn die Verbindung eine Direktverbindung ist, könnte das Systemdatum aus einer anderen Zeitzone stammen. Weitere Informationen dazu, wie mit solchen Fällen umgegangen wird, finden Sie in der <a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=de-de">Knowledgebase</a>.</p></td></tr></tbody></table>

### TOTAL

`TOTAL(expression)`

Weitere Informationen dazu finden Sie unter [Tabellenberechnungsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm).

### TRIM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>TRIM(string)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt die bereitgestellte Zeichenfolge (<code>&lt;string&gt;</code>) zurück und entfernt dabei alle vor- und nachgestellten Leerzeichen.</td></tr><tr><td>Beispiel</td><td><pre>TRIM(" Calculation ") = "Calculation"</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <a href="#LTRIM" class="xref">LTRIM</a> und <a href="#RTRIM" class="xref">RTRIM</a>.</td></tr></tbody></table>

[Zurück zum Anfang](#top)

## U

### UPPER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>UPPER(string)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt die angegebene Zeichenfolge (<code>&lt;string&gt;</code>) in Großbuchstaben zurück.</td></tr><tr><td>Beispiel</td><td><pre>UPPER("Calculation") = "CALCULATION"</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <a href="#PROPER" class="xref">PROPER</a> und <a href="#LOWER" class="xref">LOWER</a>.</td></tr></tbody></table>

### USEC\_TO\_TIMESTAMP

`USEC_TO_TIMESTAMP(expression)`

Wird nur unterstützt, wenn eine Verbindung zu Google BigQuery besteht. Weitere Informationen finden Sie unter [Zusätzliche Funktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_additional.htm).

### USERDOMAIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>USERDOMAIN(&nbsp;)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt die Domäne des aktuellen Benutzers zurück.</td></tr><tr><td>Hinweise</td><td><p>Diese Funktion prüft:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> und <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: die Benutzerdomäne des angemeldeten Benutzers</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: die lokale Domäne, wenn der Benutzer eine Domäne verwendet</li></ul></td></tr></tbody></table>

### USERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>USERNAME( )</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Gibt den Benutzernamen des aktuellen Benutzers zurück.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">USERNAME( )</pre><p>Gibt den Benutzernamen des angemeldeten Benutzers zurück, z.&nbsp;B. "hmyrer".</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre><p>Wenn der Manager "hmyrer" angemeldet ist, wird in diesem Beispiel nur dann der Wert "TRUE" zurückgegeben, wenn das Feld "Manager" in der Ansicht ebenfalls "hmyrer" enthält.</p></td></tr><tr><td>Hinweise</td><td><p>Diese Funktion prüft:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> und <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: den Benutzernamen des angemeldeten Benutzers</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: den lokalen oder Netzwerk-Benutzernamen für den Benutzer</li></ul><p><b>Benutzerfilter</b></p><p>Ein berechnetes Feld, das als Filter verwendet wird, z.&nbsp;B. <code>[Username field] = USERNAME( )</code>, kann als Benutzerfilter eingesetzt werden, der nur die Daten anzeigt, die für die am Server angemeldete Person relevant sind.</p></td></tr></tbody></table>

### USER ATTRIBUTE-JSON-Webtoken-Funktionen

- `USERATTRIBUTE('attribute_name')`
- `USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')`

Weitere Informationen finden Sie unter [Benutzerfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_user.htm).

[Zurück zum Anfang](#top)

## V

### VAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>VAR(expression)</code></td></tr><tr><td>Definition</td><td>Gibt die statistische Varianz aller Werte in einem Ausdruck basierend auf einer Stichprobe der Population zurück.</td></tr></tbody></table>

### VARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>VARP(expression)</code></td></tr><tr><td>Definition</td><td>Gibt die statistische Varianz aller Werte in einem Ausdruck basierend auf der Gesamtpopulation zurück.</td></tr></tbody></table>

[Zurück zum Anfang](#top)

## W

### WEEK

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>WEEK(date)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Gibt die Woche des angegebenen Datums <code>&lt;date&gt;</code> als Ganzzahl zurück.</td></tr><tr><td>Beispiel</td><td><pre>WEEK(#1986-03-25#) = 13</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">Quarter</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> und die ISO-Äquivalente</td></tr></tbody></table>

### WHEN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CASE &lt;expression&gt;<br><b>WHEN</b> &lt;value1&gt; THEN &lt;then1&gt;<br><b>WHEN</b> &lt;value2&gt; THEN &lt;then2&gt;<br>...<br>[ELSE &lt;default&gt;]<br>END</code></td></tr><tr><td>Definition</td><td>Ein erforderlicher Teil eines <code>CASE</code>-Ausdrucks. Sucht den ersten <code>&lt;value&gt;</code>, der mit <code>&lt;expression&gt;</code> übereinstimmt, und gibt den entsprechenden <code>&lt;then&gt;</code>-Wert zurück.</td></tr><tr><td>Beispiel</td><td><pre>CASE [Season] <br><b>WHEN</b> 'Summer' THEN 'Sandals' <br><b>WHEN</b> 'Winter' THEN 'Boots' <br>ELSE 'Sneakers' <br>END</pre><p><i>"Betrachte das Feld 'Season' (Jahreszeit). Wenn der Wert 'Summer' (Sommer) lautet, gib 'Sandals' (Sandalen) zurück. Wenn der Wert 'Winter' lautet, gib 'Boots' (Stiefel) zurück. Wenn keine der Optionen in der Berechnung mit den Angaben im Feld 'Season' übereinstimmt, gib 'Sneakers' (Turnschuhe) zurück."</i></p></td></tr><tr><td>Hinweise</td><td><p>Verwendet mit <a href="#CASE" class="xref">CASE</a>, <a href="#THEN" class="xref">THEN</a>, <a href="#ELSE" class="xref">ELSE</a> und <a href="#END" class="xref">END</a>.</p><p><code>CASE</code> unterstützt auch <code>WHEN IN</code>-Konstruktionen, wie zum Beispiel:</p><pre xml:space="preserve">CASE &lt;expression&gt; <br><b>WHEN IN</b> &lt;set1&gt; THEN &lt;then1&gt; <br><b>WHEN IN</b> &lt;combinedfield&gt; THEN &lt;then2&gt; <br>... <br>ELSE &lt;default&gt; <br>END</pre><p>Die Werte, mit denen <code>WHEN IN</code> verglichen wird, können ein Satz, eine Liste von Literalwerten oder ein kombiniertes Feld sein. Siehe auch <a href="#IN" class="xref">IN</a>.</p></td></tr></tbody></table>

### Fenstertabellenberechnungen

Weitere Informationen dazu finden Sie unter [Tabellenberechnungsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm).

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

[Zurück zum Anfang](#top)

## X

### XPATH-Funktionen.

Wird nur unterstützt, wenn eine Verbindung zu Hadoop Hive besteht. Weitere Informationen finden Sie unter [Pass-Through-Funktionen (RAWSQL)](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_passthrough.htm).

- `XPATH_BOOLEAN(XML string, XPath expression string)`
- `XPATH_DOUBLE(XML string, XPath expression string)`
- `XPATH_FLOAT(XML string, XPath expression string)`
- `XPATH_INT(XML string, XPath expression string)`
- `XPATH_LONG(XML string, XPath expression string)`
- `XPATH_SHORT(XML string, XPath expression string)`
- `XPATH_STRING(XML string, XPath expression string)`

[Zurück zum Anfang](#top)

## Y

### YEAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>YEAR(date)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Gibt das Jahr des angegebenen Datums <code>&lt;date&gt;</code> als Ganzzahl zurück.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">YEAR(#1986-03-25#) = 1,986</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">Quarter</a></code> und die ISO-Äquivalente</td></tr></tbody></table>

[Zurück zum Anfang](#top)

## Z

### ZN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ZN(expression)</code></td></tr><tr><td>Ausgabe</td><td>Abhängig vom Datentyp von <code>&lt;expression&gt;</code> oder 0.</td></tr><tr><td>Definition</td><td>Gibt <code>&lt;expression&gt;</code> zurück, sofern dieser nicht null ist; andernfalls wird 0 zurückgegeben.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">ZN([Test Grade])</pre><p><i>"Wenn 'Test Grade' (Testnote) nicht null ist, gib ihren Wert zurück. Wenn 'Test Grade' null ist, gib 0 zurück."</i></p></td></tr><tr><td>Hinweise</td><td><p><code>ZN</code> ist ein Spezialfall von <a href="#IFNULL" class="xref">IFNULL</a>, wobei die Alternative, wenn der Ausdruck null ist, immer 0 ist, anstatt in der Berechnung spezifiziert zu werden.</p><p><code>ZN</code> ist besonders nützlich, wenn zusätzliche Berechnungen durchgeführt werden und die gesamte Berechnung durch einen Nullwert null ergeben würde. Seien Sie jedoch vorsichtig bei der Interpretation dieser Ergebnisse, da null nicht immer gleichbedeutend mit 0 ist und auf fehlende Daten hinweisen könnte.</p><p>Siehe auch <a href="#ISNULL" class="xref">ISNULL</a>.</p></td></tr></tbody></table>

[Zurück zum Anfang](#top)

## Siehe auch

[Tableau-Funktionen (nach Kategorie)](https://help.tableau.com/current/public/desktop/de-de/functions_all_categories.htm)

[Funktionen in Tableau](https://help.tableau.com/current/public/desktop/de-de/functions.htm)