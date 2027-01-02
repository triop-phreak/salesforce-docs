---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56425f56dd9197c0fa33f5b86e95059b9b576f89d5723bc26109bb39c3e4aa21
title: Aggregationsfunktionen in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/calculations_calculatedfields_aggregate_create.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_aggregate_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23989edfb2ac62baca923548e94182739a7947140bd669ed1bfddb3118598f86
description: Reference of Tableau aggregate functions like AVG, COUNT, and CORR, with an example calculation.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Aggregationsfunktionen in Tableau

In diesem Artikel werden Aggregationsfunktionen sowie deren Nutzen in Tableau vorgestellt. Außerdem wird das Erstellen einer Aggregationsberechnung anhand eines Beispiels dargestellt .

## Gründe für die Verwendung von Aggregationsfunktionen

Mithilfe von Aggregationsfunktionen können Sie die Granularität Ihrer Daten zusammenfassen oder ändern.

Beispielsweise möchten Sie möglicherweise wissen, wie viele Bestellungen Ihr Geschäft für ein bestimmtes Jahr genau verzeichnete. Sie können die COUNTD-Funktion verwenden, um die exakte Anzahl eindeutiger Bestellungen zu ermitteln, die Ihr Unternehmen hatte, und dann die Visualisierung nach dem Jahr aufschlüsseln.

Die Berechnung sieht in etwa so aus:

`COUNTD(Order ID)`

Die Visualisierung sieht in etwa so aus:

![](/tableau/current/de-de/public/desktop/de-de/Img/aggregate_function1.png)

## In Tableau verfügbare Aggregationsfunktionen

**Aggregationen und Fließkommaarithmetik**: Die Ergebnisse einiger Aggregationen entsprechen möglicherweise nicht immer genau den Erwartungen. Beispiel: Sie stellen fest, dass die SUM-Funktion einen Wert wie -1.42e-14 für eine Spalte von Zahlen zurück gibt, von der Sie jedoch wissen, dass deren Summe exakt 0 sein sollte. Der Grund hierfür ist, dass der Fließkommastandard 754 des Institute of Electrical and Electronics Engineers (IEEE) die Speicherung der Zahlen in einem Binärformat erfordert, was bedeutet, dass Zahlen manchmal mit extremer Präzision gerundet werden. Sie eliminieren diese mögliche Ablenkung mit der ROUND-Funktion (siehe [Zahlenfunktionen](https://help.tableau.com/current/public/desktop/de-de/functions_functions_number.htm)) oder indem Sie die Zahl so formatieren, dass weniger Dezimalstellen angezeigt werden.

### ATTR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ATTR(expression)</code></td></tr><tr><td>Definition</td><td>Gibt den Wert des Ausdrucks zurück, wenn für alle Zeilen ein einziger Wert vorliegt. Andernfalls wird ein Sternchen zurückgegeben. Null-Werte werden ignoriert.</td></tr></tbody></table>

### AVG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>AVG(expression)</code></td></tr><tr><td>Definition</td><td>Gibt den Mittelwert aller Werte im Ausdruck zurück. Null-Werte werden ignoriert.</td></tr><tr><td>Hinweise</td><td><code>AVG</code> kann nur mit numerischen Feldern verwendet werden.</td></tr></tbody></table>

### COLLECT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COLLECT(spatial)</code></td></tr><tr><td>Definition</td><td>Eine Aggregationsberechnung, bei der Werte im Argumentfeld kombiniert werden. Null-Werte werden ignoriert.</td></tr><tr><td>Hinweise</td><td><code>COLLECT</code> kann nur mit räumlichen Feldern verwendet werden.</td></tr></tbody></table>

### CORR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>CORR(expression1, expression2)</code></td></tr><tr><td>Ausgabe</td><td>Zahl von -1 bis 1</td></tr><tr><td>Definition</td><td>Gibt den Pearson-Korrelationskoeffizienten von zwei Ausdrücken zurück.</td></tr><tr><td>Beispiel</td><td><pre>example</pre></td></tr><tr><td>Hinweise</td><td><p>Bei der Kennzahl der Pearson-Korrelation handelt es sich um eine lineare Beziehung zwischen zwei Variablen. Der Ergebnisbereich liegt zwischen -1 und +1 (einschließlich), wobei 1 eine exakte positive lineare Beziehung bezeichnet, 0 bedeutet, dass keine lineare Beziehung zwischen der Varianz besteht, und -1 eine exakte negative Beziehung bedeutet.</p><p>Das Quadrat eines CORR-Ergebnisses entspricht dem Bestimmtheitsmaß-Wert für ein lineares Trendlinienmodell. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/trendlines_add.htm#Terms" target="_blank">Trendlinienmodell-Begriffe</a>.</p><p><b>Verwendung mit tabellenbereichsbezogenen LOD-Ausdrücken:</b></p><p>Sie können CORR verwenden, um die Korrelation in einer disaggregierten Streuung mithilfe eines <a href="https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_lod.htm#Table" target="_blank">tabellenbereichsbezogenen Detailgenauigkeitsausdrucks</a> zu visualisieren. Beispiel:</p><pre>{CORR(Sales, Profit)}</pre><p>Die Korrelation wird mit einem Genauigkeitsausdruck über alle Reihen durchgeführt. Wenn Sie eine Formel wie z. B. <code>CORR(Sales, Profit)</code> verwendet haben (ohne die umschließenden Klammern, um daraus einen Genauigkeitsausdruck zu machen), sollte in der Ansicht eine Korrelation für jeden einzelnen Punkt im Streudiagramm mit jedem anderen Punkt dargestellt werden, der nicht definiert ist.</p></td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p><code>CORR</code> ist mit den folgenden Datenquellen verfügbar: Tableau-Datenextrakte, Cloudera Hive, EXASolution, Firebird (Version 3.0 und höher), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica.</p><p>Für andere Datenquellen können Sie entweder die Daten extrahieren oder <code>WINDOW_CORR</code> verwenden. Informationen dazu finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm" target="_blank">Tabellenberechnungsfunktionen</a>.</p></td></tr></tbody></table>

### COUNT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COUNT(expression)</code></td></tr><tr><td>Definition</td><td>Gibt die Anzahl der Elemente zurück. Null-Werte werden nicht gezählt.</td></tr></tbody></table>

### COUNTD

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COUNTD(expression)</code></td></tr><tr><td>Definition</td><td>Gibt die Anzahl an eindeutigen Elementen in einer Gruppe zurück. Null-Werte werden nicht gezählt.</td></tr></tbody></table>

### COVAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COVAR(expression1, expression2)</code></td></tr><tr><td>Definition</td><td>Gibt die <i>Stichprobenkovarianz</i> von zwei Ausdrücken zurück.</td></tr><tr><td>Hinweise</td><td><p>Die Kovarianz beziffert, auf welche Weise sich zwei Variablen gemeinsam ändern. Eine positive Kovarianz gibt an, dass die Variablen die Tendenz aufweisen, sich in die gleiche Richtung zu bewegen, und im Schnitt weisen höhere Werte einer Variablen die Tendenz auf, den höheren Werten der anderen Variablen zu entsprechen. Die <i>Stichprobenkovarianz</i> verwendet zum Normalisieren der Kovarianzberechnung die Anzahl n – 1 an Datenpunkten, die nicht null sind, anstelle von n, das von der Populationskovarianz verwendet wird (mit der Funktion <code>COVARP</code>). Die Stichprobenkovarianz ist dann die richtige Wahl, wenn es sich bei den Daten um eine Zufallsstichprobe handelt, die zum Schätzen der Kovarianz für eine größere Population verwendet wird.</p><p>Wenn <code>&lt;expression1&gt;</code> und <code>&lt;expression2&gt;</code> identisch sind, z.&nbsp;B. <code>COVAR([profit], [profit])</code>, gibt <code>COVAR</code> einen Wert zurück, der angibt, wie weit Werte verteilt sind.</p><p>Der Wert von <code>COVAR(X, X)</code> entspricht dem Wert von <code>VAR(X)</code> sowie dem Wert von <code>STDEV(X)^2</code>.</p></td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p><code>COVAR</code> ist mit den folgenden Datenquellen verfügbar: Tableau-Datenextrakte, Cloudera Hive, EXASolution, Firebird (Version 3.0 und höher), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica.</p><p>Für andere Datenquellen können Sie entweder die Daten extrahieren oder <code>WINDOW_COVAR</code> verwenden. Informationen dazu finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm" target="_blank">Tabellenberechnungsfunktionen</a>.</p></td></tr></tbody></table>

### COVARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>COVARP(expression 1, expression2)</code></td></tr><tr><td>Definition</td><td>Gibt die <i>Populationskovarianz</i> von zwei Ausdrücken zurück.</td></tr><tr><td>Hinweise</td><td><p>Die Kovarianz beziffert, auf welche Weise sich zwei Variablen gemeinsam ändern. Eine positive Kovarianz gibt an, dass die Variablen die Tendenz aufweisen, sich in die gleiche Richtung zu bewegen, und im Schnitt weisen höhere Werte einer Variablen die Tendenz auf, den höheren Werten der anderen Variablen zu entsprechen. Bei der <i>Populationskovarianz </i>handelt es sich um die Stichprobenkovarianz multipliziert mit (n–1)/n, wobei n für die Gesamtanzahl an Datenpunkten steht, die nicht null sind. Die Populationskovarianz ist die geeignete Wahl, wenn für alle gewünschten Elemente Daten vorhanden sind, im Gegensatz zu den Fällen, in denen nur eine zufällige Teilmenge an Elementen vorhanden ist. In solchen Fällen ist die Stichprobenkovarianz (mit der Funktion <code>COVAR</code>) die geeignete Wahl.</p><p>Wenn <code>&lt;expression1&gt;</code> und <code>&lt;expression2&gt;</code> identisch sind, z.&nbsp;B. <code>COVARP([profit], [profit])</code>, gibt <code>COVARP</code> einen Wert zurück, der angibt, wie weit Werte verteilt sind. Anmerkung: Der Wert von <code>COVARP(X, X)</code> entspricht dem Wert von <code>VARP(X)</code> sowie dem Wert von <code>STDEVP(X)^2</code>.</p></td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p><code>COVARP</code> ist mit den folgenden Datenquellen verfügbar: Tableau-Datenextrakte, Cloudera Hive, EXASolution, Firebird (Version 3.0 und höher), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica</p><p>Für andere Datenquellen können Sie entweder die Daten extrahieren oder <code>WINDOW_COVAR</code> verwenden. Informationen dazu finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_tablecalculation.htm" target="_blank">Tabellenberechnungsfunktionen</a>.</p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAX(expression)</code> oder <code>MAX(expr1, expr2)</code></td></tr><tr><td>Ausgabe</td><td>Gleicher Datentyp wie das Argument oder <code>NULL&nbsp;</code>, wenn ein Teil des Arguments null ist.</td></tr><tr><td>Definition</td><td><p>Gibt den Maximalwert der zwei Argumente zurück, die vom selben Datentyp sein müssen.</p><p><code>MAX</code> kann auch auf ein einzelnes Feld als Aggregation angewendet werden.</p></td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>Hinweise</td><td><p><b>Für Zeichenfolgen</b></p><p><code>MAX</code> ist normalerweise der Wert, der in alphabetischer Reihenfolge an letzter Stelle steht.</p><p class="note">Bei Datenquellen einer Datenbank ist der Zeichenfolgenwert <code>MAX</code> in der Sortierfolge am höchsten und wird von der Datenbank für diese Spalte definiert.</p><p><b>Für Datumsangaben</b></p><p>Für Datumsangaben ist <code>MAX</code> das aktuellste Datum. Wenn <code>MAX</code> eine Aggregation ist, weist das Ergebnis keine Datumshierarchie auf. Wenn <code>MAX</code> ein Vergleich ist, behält das Ergebnis die Datumshierarchie bei.</p><p><b>Als Aggregation</b></p><p><code>MAX(expression)</code> ist eine Aggregatfunktion und gibt ein einziges aggregiertes Ergebnis zurück. Dieses wird in der Visualisierung als <code>AGG(expression)</code> angezeigt.</p><p><b>Als Vergleich</b></p><p><code>MAX(expr1, expr2)</code> vergleicht die beiden Werte und gibt einen Wert auf Zeilenebene zurück.</p><p>Siehe auch <code><a href="#MIN" class="xref">MIN</a></code>.</p></td></tr></tbody></table>

### MEDIAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MEDIAN(expression)</code></td></tr><tr><td>Definition</td><td>Gibt den Median eines Ausdrucks über alle Datensätze hinweg zurück. Null-Werte werden ignoriert.</td></tr><tr><td>Hinweise</td><td><code>MEDIAN</code> kann nur mit numerischen Feldern verwendet werden.</td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p><code>MEDIAN</code> ist für die folgenden Datenquellen <b>nicht</b> verfügbar: Access, Amazon Redshift, Cloudera Hadoop, HP Vertica, IBM DB2, IBM PDA (Netezza), Microsoft SQL Server, MySQL, SAP HANA, Teradata.</p><p>Bei anderen Datenquellentypen können Sie Ihre Daten in eine Extraktdatei extrahieren, um diese Funktion zu nutzen. Informationen dazu finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm" target="_blank">Extrahieren von Daten</a>.</p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MIN(expression)</code> oder <code>MIN(expr1, expr2)</code></td></tr><tr><td>Ausgabe</td><td>Gleicher Datentyp wie das Argument oder <code>NULL&nbsp;</code>, wenn ein Teil des Arguments null ist.</td></tr><tr><td>Definition</td><td><p>Gibt den Minimalwert der zwei Argumente zurück, die vom selben Datentyp sein müssen.</p><p><code>MIN </code> kann auch auf ein einzelnes Feld als Aggregation angewendet werden.</p></td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>Hinweise</td><td><p><b>Für Zeichenfolgen</b></p><p><code>MIN</code> ist normalerweise der Wert, der in alphabetischer Reihenfolge an erster Stelle steht.</p><p class="note">Bei Datenquellen einer Datenbank ist der Zeichenfolgenwert <code>MIN</code> in der Sortierfolge am niedrigsten und wird von der Datenbank für diese Spalte definiert.</p><p><b>Für Datumsangaben</b></p><p>Für Datumsangaben ist <code>MIN</code> das früheste Datum. Wenn <code>MIN</code> eine Aggregation ist, weist das Ergebnis keine Datumshierarchie auf. Wenn <code>MIN</code> ein Vergleich ist, behält das Ergebnis die Datumshierarchie bei.</p><p><b>Als Aggregation</b></p><p><code>MIN(expression)</code> ist eine Aggregatfunktion und gibt ein einziges aggregiertes Ergebnis zurück. Dieses wird in der Visualisierung als <code>AGG(expression)</code> angezeigt.</p><p><b>Als Vergleich</b></p><p><code>MIN(expr1, expr2)</code> vergleicht die beiden Werte und gibt einen Wert auf Zeilenebene zurück.</p><p>Siehe auch <code><a href="#MAX" class="xref">MAX</a></code>.</p></td></tr></tbody></table>

### PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>PERCENTILE(expression, number)</code></td></tr><tr><td>Definition</td><td>Gibt den Wert des angegebenen Ausdrucks als Perzentil zurück, das der angegebenen Zahl (<code>&lt;number&gt;</code>) entspricht. Die Zahl (<code>&lt;number&gt;</code>) muss eine numerische Konstante zwischen 0 und 1 (einschließlich) sein.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">PERCENTILE([Score], 0.9)</pre></td></tr><tr><td>Datenbankseitige Einschränkungen</td><td><p>Diese Funktion ist für die folgenden Datenquellen verfügbar: Nicht-Legacy-Microsoft Excel- und Textdatei-Verbindungen, Extrakte und Datenquellen vom Typ "Nur-Extrakt" (z.&nbsp;B. Google Analytics, OData oder Salesforce), sowie Datenquellen der Versionen Sybase IQ&nbsp;15.1 (und höher), Oracle&nbsp;10 (und höher), Cloudera Hive und Hortonworks Hadoop Hive sowie EXASolution&nbsp;4.2 (und höher).</p><p>Bei anderen Datenquellentypen können Sie Ihre Daten in eine Extraktdatei extrahieren, um diese Funktion zu nutzen. Informationen dazu finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm" target="_blank">Extrahieren von Daten</a>.</p></td></tr></tbody></table>

### STDEV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>STDEV(expression)</code></td></tr><tr><td>Definition</td><td>Gibt die statistische Standardabweichung aller Werte in einem Ausdruck basierend auf einer Stichprobe der Population zurück.</td></tr></tbody></table>

### STDEVP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>STDEVP(expression)</code></td></tr><tr><td>Definition</td><td>Gibt die statistische Standardabweichung aller Werte in einem Ausdruck basierend auf einer verzerrten Population zurück.</td></tr></tbody></table>

### SUM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SUM(expression)</code></td></tr><tr><td>Definition</td><td>Gibt die Summe aller Werte im Ausdruck zurück. Null-Werte werden ignoriert.</td></tr><tr><td>Hinweise</td><td><code>SUM</code> kann nur mit numerischen Feldern verwendet werden.</td></tr></tbody></table>

### VAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>VAR(expression)</code></td></tr><tr><td>Definition</td><td>Gibt die statistische Varianz aller Werte in einem Ausdruck basierend auf einer Stichprobe der Population zurück.</td></tr></tbody></table>

### VARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>VARP(expression)</code></td></tr><tr><td>Definition</td><td>Gibt die statistische Varianz aller Werte in einem Ausdruck basierend auf der Gesamtpopulation zurück.</td></tr></tbody></table>

  

## Erstellen einer Aggregationsberechnung

Sehen Sie sich das Beispiel unten an, um mehr über das Erstellen einer Aggregationsberechnung zu erfahren.

1. Stellen Sie in Tableau Desktop eine Verbindung zur standardmäßig in Tableau enthaltenen gespeicherten Datenquelle **Beispiel – Superstore** her.
2. Navigieren Sie zu einem Arbeitsblatt, und wählen Sie Analyse > Berechnetes Feld erstellen aus.
3. Gehen Sie in dem Berechnungs-Editor, der daraufhin geöffnet wird, wie folgt vor:
    
    - Geben Sie dem berechneten Feld den Namen Marge.
    - Geben Sie die folgende Formel ein:
        
        `IIF(SUM([Sales]) !=0, SUM([Profit])/SUM([Sales]), 0)`
        
        **Hinweis:** Sie können die Funktionsreferenz verwenden, um Aggregations- und andere Funktionen (wie die logische IIF-Funktion in diesem Beispiel) zu suchen und zur Berechnungsformel hinzuzufügen. Weitere Informationen finden Sie im Thema über das [Verwenden der Funktionsreferenz im Berechnungs-Editor](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_tips.htm#functions).
    - Klicken Sie auf OK, wenn Sie fertig sind.
    
    Das neue Feld mit der Aggregationsberechnung wird im **Datumsfenster** unter **Kennzahlen** angezeigt. Wie bei Ihren anderen Feldern ist die Verwendung in mindestens einer Visualisierung möglich.
    
    **Hinweis:** Bei Aggregationsberechnungen handelt es sich immer um Kennzahlen.
    
    Wenn Marge auf einem Container oder einer Karte im Arbeitsblatt platziert wird, wird der zugehörige Name in AGG(Marge) geändert. Dies gibt an, dass es sich hierbei um eine Aggregationsberechnung handelt und nicht weiter aggregiert werden kann.
    
    ![Eine Grafik, die zeigt, was passiert, wenn eine Aggregationsberechnung in einem Container abgelegt wird. Das Feld zeigt das AGG-Präfix an.](/tableau/current/de-de/public/desktop/de-de/Img/calc_agg8.png)

## Regeln für Aggregationsberechnungen

Folgende Regeln gelten für Aggregationsberechnungen:

- Für alle Aggregationsberechnungen gilt, dass Sie einen aggregierten Wert nicht mit einem disaggregierten Wert kombinieren können. Beispielsweise handelt es sich bei `SUM(Price)*[Items]` nicht um einen gültigen Ausdruck, da „SUM(Price)“ aggregiert ist, „Items“ jedoch nicht. Jedoch wären `SUM(Price*Items)` und `SUM(Price)*SUM(Items)` beide gültig.
- Konstante Begriffe in einem Ausdruck fungieren je nach Bedarf als aggregierte oder disaggregierte Werte. Beispiel: `SUM(Price*7)` und `SUM(Price)*7` sind gültige Ausdrücke.
- Alle Funktionen können für aggregierte Werte ausgewertet werden. Die Argumente einer Funktion müssen jedoch entweder alle aggregiert oder alle disaggregiert sein. Beispiel: `MAX(SUM(Sales),Profit)` ist kein gültiger Ausdruck, weil „Sales“ aggregiert ist, „Profit“ jedoch nicht. `MAX(SUM(Sales),SUM(Profit))` ist jedoch ein gültiger Ausdruck.
- Das Ergebnis einer Aggregationberechnung ist immer eine Kennzahl. Hierzu gehören Ausdrücke wie ATTR(Dimension) oder MIN(Dimension).
- Genau wie bei vordefinierten Aggregationen werden Aggregationsberechnungen für Gesamtsummen richtig berechnet. Weitere Informationen finden Sie unter "Gesamtsummen".

## Siehe auch

[Grundlegendes zu Berechnungen: Aggregationsberechnungen](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_understand_types.htm#Aggregate)

[Datenaggregation in Tableau](https://help.tableau.com/current/public/desktop/de-de/calculations_aggregation.htm)

[Funktionen in Tableau](https://help.tableau.com/current/public/desktop/de-de/functions.htm)

[Tableau-Funktionen (nach Kategorie)](https://help.tableau.com/current/public/desktop/de-de/functions_all_categories.htm)

[Tableau-Funktionen (alphabetisch)](https://help.tableau.com/current/public/desktop/de-de/functions_all_alphabetical.htm)