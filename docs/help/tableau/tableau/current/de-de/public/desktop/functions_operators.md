---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60a36cb1004bea30bcb29c7bb32729cc53f17b1eea89078bf1adc7e07e863294
title: Verfassen von Berechnungen in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/functions_operators.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/functions_operators.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ddaa0b70851071e2cf2948987cd2d387cf1c0e89e4db3633384333ff6ab2621c
description: Learn how to write and format calculations in Tableau, including syntax and components.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Verfassen von Berechnungen in Tableau

In diesem Artikel wird beschrieben, wie Berechnungen in Tableau erstellt und formatiert werden. Es werden darin grundlegende Komponenten der Berechnungen aufgeführt und die jeweils entsprechende Syntax erläutert.

## Bausteine für die Berechnungserstellung

Es gibt vier grundlegende Komponenten für Berechnungen in Tableau:

- **Funktionen**: Anweisungen, die zum Umwandeln der Werte oder Mitglieder in einem Feld verwendet werden.
    - Funktionen erfordern _Argumente_ oder bestimmte Informationen. Je nach Funktion können Argumente Felder, Literale, Parameter oder verschachtelte Funktionen sein.
- **Felder**: Dimensionen oder Kennzahlen aus Ihrer Datenquelle.
- **Operatoren**: Symbole, die eine Operation bezeichnen.
- **Literale Ausdrücke**: konstante Werte, die hartcodiert sind, beispielsweise "Hoch" oder 1.500.

Beachten Sie, dass nicht in allen Berechnungen alle vier Komponenten enthalten sein müssen. Berechnungen können zudem Folgendes enthalten:

- **Parameter**: Platzhaltervariablen, die in Berechnungen eingefügt werden können, um konstante Werte zu ersetzen. Weitere Informationen zu Parametern finden Sie unter [Erstellen von Parametern](https://help.tableau.com/current/public/desktop/de-de/parameters_create.htm).
- **Kommentare**: Hinweise zu einer Berechnung oder zu ihren Bestandteilen, die in der eigentlichen Berechnung nicht enthalten sind.

Weitere Informationen zum Verwenden und Formatieren all dieser Komponenten in einer Berechnung finden Sie in den folgenden Abschnitten.

### Beispiel für eine Berechnung

Betrachten Sie beispielsweise die folgende Berechnung, bei der einem Datum (\[Erster Besuch\]) 14 Tage hinzugefügt werden. Eine solche Berechnung könnte nützlich sein, um automatisch den Termin für eine zweiwöchige Nachuntersuchung zu ermitteln.

DATEADD('day', 14, \[Initial Visit)

Die Komponenten in dieser Berechnung können aufgeschlüsselt werden in:

- Funktion: `DATEADD`, was drei Argumente erfordert.
    - date\_part ("Tag")
    - Intervall (14)
    - Datum (\[Erster Besuch\]).
- Feld: \[Erster Besuch\]
- Operatoren: k. A.
- Literale Ausdrücke:

- Zeichenfolge-Literal: "Tag"
- Numerisches Literal: 14

In diesem Beispiel könnte die hartcodierte Konstante 14 durch einen Parameter ersetzt werden. Dadurch könnte der Benutzer auswählen, in wie vielen Tagen sein Folgetermin stattfinden soll.

DATEADD('day', \[How many days out?\], \[Initial Visit\])

## Auf einen Blick: Berechnungssyntax

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr style="background-color: #ebebeb;" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Komponenten</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Syntax</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Beispiel</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><span style="color: #1274CA;"><b>Funktionen</b></span></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Beispiele für das Formatieren sämtlicher Funktionen in Tableau finden Sie unter <a href="https://help.tableau.com/current/public/desktop/de-de/functions_all_alphabetical.htm" target="_blank" class="xref">Tableau-Funktionen (alphabetisch)</a> oder <a href="https://help.tableau.com/current/public/desktop/de-de/functions_all_categories.htm" class="xref">Tableau-Funktionen (nach Kategorie)</a>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>SUM(expression)</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><span style="color: #e8762c;"><b>Felder</b></span></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Ein Feld in einer Berechnung ist häufig in eckige Klammern [ ] gesetzt.</p><p>Weitere Informationen finden Sie unter <a href="#Fields" class="xref">Feldsyntax</a>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>[Category]</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Operatoren</b></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><code>+</code>, <code>-</code>, <code>*</code>,<code> /</code>, <code>%</code>, <code>==</code>, <code>=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>, <code>!=</code>, <code>&lt;&gt;</code>, <code>^</code>, <code>AND</code>, <code>OR</code>, <code>NOT</code>, <code>( )</code>.</p><p>Informationen über die in Tableau-Berechnungen zulässigen Operatortypen und über die Reihenfolge ihrer Ausführung in einer Formel finden Sie unter <a href="#Operators" class="xref">Operatorsyntax</a>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>[Price]*(1-[discount])</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><span style="color: #787878;"><b>Literale Ausdrücke</b></span></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Numerische Literale werden als Zahlen eingegeben.</p><p>Zeichenfolgenliterale werden mit Anführungszeichen eingegeben.</p><p>Datumsliterale werden mit dem #-Symbol eingegeben.</p><p>Boolesche Literale geben entweder den Wahrheitswert "true" (wahr) oder "false" (falsch) an.</p><p>Null-Literale werden als "Null" eingegeben.</p><p>Weitere Informationen finden Sie im Thema über die <a href="#literals" class="xref">Syntax literaler Ausdrücke</a>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>1.3567</code></p><p><code>"Unprofitable"</code></p><p><code>#August 22, 2005#</code>,</p><p><code>true </code></p><p><code>Null</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><span style="color: #936EB0;"><b>Parameter</b></span></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Ein Parameter in einer Berechnung wird wie ein Feld in eckigen Klammern [ ] angegeben. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/public/desktop/de-de/parameters_create.htm#Parameters" class="xref">Erstellen von Parametern</a>.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>[Bin Size]</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p><span style="color: #787878;"><b>Kommentare</b></span></p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Geben Sie zum Einfügen eines Kommentars in eine Berechnung zwei Schrägstriche // ein. Weitere Informationen finden Sie im Thema über das <a href="#Comments" class="xref">Hinzufügen von Kommentaren zu einer Berechnung</a>.</p><p>Mehrzeilige Kommentare können durch Eingabe von /* am Anfang und */ am Ende des Kommentars hinzugefügt werden.</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><code>SUM([Sales]) / SUM([Profit]) </code></p><p><code>/*John's calculation</code></p><p><code>To be used for profit ratio</code></p><p><code>Do not edit*/</code></p></td></tr></tbody></table>

## Berechnungssyntax im Detail

In den folgenden Abschnitten erhalten Sie weitere Informationen über die unterschiedlichen Komponenten der Tableau-Berechnungen und wie Sie diese formatieren müssen, damit sie in Tableau funktionieren.

### Funktionssyntax

Funktionen stellen die Hauptkomponenten einer Berechnung dar und können für eine Vielzahl unterschiedlicher Zwecke verwendet werden.

Für jede Funktion in Tableau ist eine bestimmte Syntax erforderlich. Die folgende Berechnung verwendet beispielsweise zwei Funktionen, LEN und LEFT, sowie mehrere logische Operatoren (IF, THEN, ELSE, END und >).

`IF LEN([Name])> 5 THEN LEFT([Name],5) ELSE [Name] END`

- LEN verwendet ein einzelnes Argument, z. B. `LEN([Name])`, das die Anzahl der Zeichen (d. h. die Länge) für jeden Wert im Feld "Name" zurückgibt.
- LEFT verwendet zwei Argumente, ein Feld und eine Zahl, wie zum Beispiel `LEFT([Name], 5)`. Dadurch werden beginnend von links die ersten fünf Zeichen jedes Werts im Feld "Name" zurückgegeben.
- Die logischen Operatoren IF, THEN, ELSE und END erstellen in Kombination einen logischen Test.

Mit dieser Berechnung wird die Länge eines Namens geprüft, und falls er mehr als fünf Zeichen umfasst, werden nur die ersten fünf zurückgegeben. Andernfalls wird der gesamte Name zurückgegeben.

Im Berechnungs-Editor sind Funktionen blau eingefärbt.

### Verwenden der Referenzseite im Berechnungs-Editor

Sie können jederzeit nachschlagen, wie eine bestimmte Funktion verwendet und formatiert wird. So öffnen Sie die Liste der Funktionen in Tableau:

1. Wählen Sie Analyse > Berechnetes Feld erstellen aus.
2. Klicken Sie im sich öffnenden Berechnungs-Editor am rechten Rand des Editors auf das Symbol "Erweitern" (Dreieck).
    
    Es wird eine Liste von Funktionen angezeigt, die Sie durchsuchen können. Wenn Sie eine Funktion aus der Liste auswählen, wird der Abschnitt ganz rechts mit Informationen über die erforderliche Syntax dieser Funktion (1), ihre Beschreibung (2) sowie mit mindestens einem Beispiel (3) aktualisiert.
    
    ![Funktionsmenü.](/tableau/current/de-de/public/desktop/de-de/Img/functions_operators1.png)

#### Verwenden mehrerer Funktionen in einer Berechnung

Sie können mehr als eine Funktion in einer Berechnung verwenden. Beispiel:

`ZN(SUM([Order Quantity])) - WINDOW_AVG(SUM([Order Quantity]))`

Es gibt drei Funktionen in der Berechnung: ZN, SUM und WINDOW\_AVG. Die Funktionen ZN und WINDOW\_AVG werden durch den Subtraktions-Operator (-) getrennt.

Eine Funktion kann auch ein Teil einer anderen Funktion (oder verschachtelt) sein, wie im Fall der Teilmenge `ZN(SUM([Order Quantity]))` des obigen Beispiels. In diesem Fall wird die Summe von "Order Quantity" vor der ZN-Funktion berechnet, da sie in Klammern gesetzt ist. Weitere Informationen und Gründe hierfür finden Sie unter [Klammern](#Parentheses).

### Feldsyntax

Felder können in Ihre Berechnungen eingefügt werden. Die Syntax einer Funktion gibt oftmals an, wo ein Feld in der Berechnung eingefügt werden sollte. Beispiel: `SUM(expression)`.

Feldnamen sollten in einer Berechnung in eckige Klammern \[ \] gesetzt werden, wenn der Feldname ein Leerzeichen enthält oder nicht eindeutig ist. Beispielsweise \[Umsatzkategorien\].

Der von Ihnen verwendete Funktionstyp bestimmt den von Ihnen verwendeten Feldtyp. Beispielsweise können Sie mit der SUM-Funktion ein numerisches Feld einfügen, aber kein Datumsfeld. Weitere Informationen finden Sie unter [Grundlegendes zu Datentypen in Berechnungen](#Data).

Welche Felder Sie in Ihre Berechnungen einbeziehen möchten, hängt auch vom Zweck der Berechnung ab. Wenn Sie beispielsweise das Gewinnverhältnis berechnen möchten, werden in Ihrer Berechnung die Felder "Sales" und "Profit" aus Ihrer Datenquelle verwendet:

`SUM([Sales])/SUM([Profit])`

Führen Sie zum Hinzufügen eines Felds zu einer Berechnung eine der folgenden Aktionen aus:

- Ziehen Sie es aus dem Datenbereich oder der Ansicht, und legen Sie es im Berechnungs-Editor ab.
- Geben Sie im Berechnungs-Editor den Feldnamen ein. Hinweis: Der Berechnungs-Editor versucht, die Feldnamen automatisch auszufüllen.

![Funktionen und Operatoren in einem berechneten Feld.](/tableau/current/de-de/public/desktop/de-de/Img/functions_operators2.gif)

Felder werden in Tableau-Berechnungen in Orange dargestellt.

### Operatorsyntax

Zum Erstellen von Berechnungen müssen Sie die von Tableau unterstützten Operatoren verstehen. In diesem Abschnitt werden die grundlegenden verfügbaren Operatoren sowie deren Ausführungsreihenfolge (Priorität) erläutert.

Operatoren werden in Tableau-Berechnungen in Schwarz dargestellt.

#### \+ (addition)

Mit dem Operator + werden Zahlen addiert bzw. Zeichenfolgen verkettet. Bei Datumsangaben kann er verwendet werden, um eine bestimmte Anzahl an Tagen zu einem Datum hinzuzufügen.

Beispiel:

- `7 + 3`
- `Profit + Sales`
- `'abc' + 'def' = 'abcdef'`
- `#April 15, 2024# + 15 = #April 30, 2024#`

#### – (subtraction)

Durch den Operator - werden Zahlen subtrahiert und Ausdrücke verneint. Bei Datumsangaben kann er verwendet werden, um eine bestimmte Anzahl an Tagen von einem Datum abzuziehen. Dieser Operator kann also auch verwendet werden, um eine Differenz in Tagen zwischen zwei Datumsangaben zu berechnen.

Beispiel:

- `7 - 3`
- `Profit - Sales`
- `-(7+3) = -10`
- `#April 16, 2024# - 15 = #April 1, 2024#`
- `#April 15, 2024# - #April 8, 2024# = 7`

#### \* (multiplication)

Durch den Operator \* erfolgt eine numerische Multiplikation.

Beispiel: `5 * 4 = 20`

#### / (division)

Durch den Operator / erfolgt eine numerische Division.

Beispiel: `20 / 4 = 5`

#### % (modulo)

Der %-Operator gibt den Rest einer Division zurück. Modulo kann nur auf Ganzzahlen angewendet werden.

Beispiel: `9 % 2 = 1`. (Weil 9 dividiert durch 2 vier und einen Rest von 1 ergibt.)

#### \==, =, >, <, >=, <=, !=, <> (Vergleichsoperatoren)

Dies sind die grundlegenden Vergleichsoperatoren, die in Ausdrücken verwendet werden können. Ihre Bedeutung ist wie folgt:

- **\==** oder **\=** (gleich)
- **\>** (größer als)
- **<** (kleiner als)
- **\>=** (größer als oder gleich)
- **<=** (kleiner als oder gleich)
- **!=** oder **<>** (ungleich)

Jeder Operator vergleicht zwei Zahlen, Datumsangaben oder Zeichenfolgen und gibt entweder den Wert TRUE, FALSE oder NULL zurück.

#### ^ (Potenzierung)

Dieses Symbol steht für die Funktion POWER. Es potenziert die Zahl mit dem Exponenten.

Beispiel: `6^3 = 216`

#### AND

Dies ist ein logischer Operator. Dieser Operator muss zwischen Ausdrücken oder booleschen Werten stehen.

Beispiel: `IIF(Profit =100 AND Sales =1000, "High", "Low")`

Weitere Informationen finden Sie unter `**AND**` in [Logische Funktionen](https://help.tableau.com/current/public/desktop/de-de/functions_functions_logical.htm).

#### OR

Dies ist ein logischer Operator. Dieser Operator muss zwischen Ausdrücken oder booleschen Werten stehen.

Beispiel: `IIF(Profit =100 OR Sales =1000, "High", "Low")`

Weitere Informationen finden Sie unter `**OR**` in [Logische Funktionen](https://help.tableau.com/current/public/desktop/de-de/functions_functions_logical.htm).

#### NOT

Dies ist ein logischer Operator. Dieser Operator kann verwendet werden, um einen anderen booleschen Wert oder einen Ausdruck zu negieren. Beispiel:

`IIF(NOT(Sales = Profit),"Not Equal","Equal")`

#### Andere Operatoren

CASE, ELSE, ELSEIF, IF, THEN, WHEN und END sind ebenfalls Operatoren, die für [Logische Funktionen](https://help.tableau.com/current/public/desktop/de-de/functions_functions_logical.htm) verwendet werden.

### Operatorrangfolge

Alle Operatoren in einer Berechnung werden in einer bestimmten Reihenfolge ausgewertet. Beispielsweise ist `2*1+2` gleich 4, aber ungleich 6, da die Punktrechnung vor Strichrechnung geht (der Operator \* wird immer vor dem Operator + ausgewertet).

Wenn zwei Operatoren dieselbe Priorität aufweisen (beispielsweise Addition und Subtraktion (+ oder -)), werden sie in der Berechnung von links nach rechts ausgewertet.

Zum Ändern der Priorität können Klammern verwendet werden. Weitere Informationen finden Sie im Abschnitt [Klammern](#Parentheses).

| Priorität | Operator |
| --- | --- |
| 1 | – (Negation) |
| 2 | ^ (Potenzierung) |
| 3 | \*, /, % |
| 4 | +, – |
| 5 | \==, =, >, <, >=, <=, !=, <> |
| 6 | NOT |
| 7 | AND |
| 8 | OR |

#### Klammern

Zum Erzwingen einer Prioritätsreihenfolge können Klammern verwendet werden. Operatoren, die innerhalb von Klammern stehen, werden vor den Operatoren außerhalb von Klammern ausgewertet. Dabei wird immer bei den innersten Klammern begonnen.

Beispielsweise ergibt (1 + (2\*2+1)\*(3\*6/3) ) = 31, da die Operatoren in den innersten Klammern zuerst berechnet werden. Die Berechnung erfolgt in der folgenden Reihenfolge:

1. (2\*2+1) = 5
2. (3\*6/3) = 6
3. (1+ 5\*6) = 31

### Syntax literaler Ausdrücke

In diesem Abschnitt wird die richtige Syntax für die Verwendung literaler Ausdrücke in Tableau-Berechnungen beschrieben. Durch literale Ausdrücke werden konstante Werte festgelegt, die als Istwert repräsentiert werden. Bei der Verwendung von Funktionen kann es vorkommen, dass Sie für die Repräsentation von Zahlen, Zeichenfolgen, Datumsangaben usw. möglicherweise Literale verwenden möchten.

So verfügen Sie beispielsweise über eine Funktion, bei der die Eingabe ein Datum ist. Statt einfach "1. Mai 2005" einzugeben, was als eine Zeichenfolge interpretiert werden würde, müssen Sie "#1. Mai 2005#" eingeben. Dies entspricht der Verwendung einer Datumsfunktion zum Konvertieren des Arguments von einer Zeichenfolge in ein Datum (siehe [Datumsfunktionen](https://help.tableau.com/current/public/desktop/de-de/functions_functions_date.htm)).

Sie können numerische Literale, Zeichenfolgen-Literale, Datums-Literale, boolesche Literale und Null-Literale in Tableau-Berechnungen verwenden. Im Folgenden wird jeder Typ und dessen jeweilige Formatierung beschrieben.

Literale Ausdrücke sind in Tableau-Berechnungen schwarz und grau.

#### Numerische Literale

Ein numerisches Literal wird als eine Zahl eingegeben. Wenn Sie beispielsweise die Zahl eins als ein numerisches Literal eingeben möchten, sollten Sie `1` eingeben. Geben Sie `0.25` ein, wenn Sie die Zahl 0,25 als ein numerisches Literal eingeben möchten.

#### Zeichenfolge-Literale

Ein Zeichenfolgen-Literal ist entweder in einfache oder doppelte Anführungszeichen eingeschlossen.

Wenn Ihre Zeichenfolge bereits ein einfaches oder doppeltes Anführungszeichen enthält, verwenden Sie die jeweils andere Option für die äußersten Zeichenfolgen-Literale.

Beispiel: Um die Zeichenfolge `"cat"` als Zeichenfolge-Literal einzugeben, tippen Sie `'"cat"'`. Für `'cat'` geben Sie `"'cat'"` ein. Wenn Sie die Zeichenfolge `She's my friend` als Zeichenfolge-Literal eingeben möchten, verwenden Sie für die Literale doppelte Anführungszeichen, wie in `"She's my friend."`

#### Datums-Literale

Datums-Literale werden durch das Rautezeichen (#) gekennzeichnet. Geben Sie das gemäß ISO formatierte Datum `#2005-08-22#` ein, um das Datum "22. August 2005" als ein Datums-Literal einzugeben.

#### Boolesche Literale

Boolesche Literale geben entweder den Wahrheitswert "true" (wahr) oder "false" (falsch) an. Geben Sie `true` ein, um "true" als ein boolesches Literal einzugeben.

#### Null-Literale

Null-Literale werden als "Null" eingegeben. Geben Sie `Null` ein, um "Null" als ein Null-Literal einzugeben.

### Hinzufügen von Parametern zu einer Berechnung

Parameter sind Platzhaltervariablen, die in Berechnungen eingefügt werden können, um konstante Werte zu ersetzen. Wenn Sie einen Parameter in einer Berechnung verwenden, können Sie ein Parametersteuerelement in einer Ansicht oder einem Dashboard verwenden, um Benutzer die dynamische Änderung des Werts zu gestatten.

Weitere Informationen finden Sie unter [Verwenden eines Parameters](https://help.tableau.com/current/public/desktop/de-de/parameters_create.htm#Calc).

Parameter werden in Tableau-Berechnungen in Violett dargestellt.

### Hinzufügen von Kommentaren zu einer Berechnung

Sie können einer Berechnung Kommentare hinzufügen, um Notizen dazu oder zu deren Bestandteilen zu vermerken. Beachten Sie, dass Kommentare in der Ausführung der Berechnung nicht enthalten sind.

Geben Sie zum Hinzufügen eines Kommentars zu einer Berechnung zwei Schrägstriche (//) ein.

Beispiel:

`SUM([Sales])/SUM([Profit]) //My calculation`

In diesem Beispiel ist `//My calculation` ein Kommentar.

Ein Kommentar beginnt mit zwei Schrägstrichen (//) und reicht bis zum Ende der Zeile. Sie müssen eine neue Zeile beginnen, um Ihre Berechnung fortzusetzen.

Ein mehrzeiliger Kommentar kann geschrieben werden, indem er mit einem Schrägstrich, gefolgt von einem Sternchen (/\*), beginnt und mit einem Sternchen, gefolgt von einem Schrägstrich (\*/), abgeschlossen wird. Beispiel:

`SUM([Sales])/SUM([Profit])   /* This calculation is   used for profit ratio.   Do not edit */`

Kommentare werden in Tableau-Berechnungen in Grau dargestellt.

## Grundlegendes zu Datentypen in Berechnungen

Wenn Sie berechnete Felder erstellen, müssen Sie wissen, wie Sie die unterschiedlichen [Datentypen](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles_datatypes.htm) in Berechnungen verwenden und kombinieren. Viele Funktionen, die Ihnen bei der Definition von Berechnungen zur Verfügung stehen, können nur verwendet werden, wenn sie auf spezielle Datentypen angewendet werden.

Beispielsweise akzeptiert die Funktion `DATEPART()` als Argument nur den Datentyp "Datum/DatumZeit". Sie können `DATEPART('year',#2024-04-15#)` eingeben und erhalten ein gültiges Ergebnis: 2024. Wenn Sie `DATEPART('year',"Tom Sawyer")` eingeben, werden Sie kein gültiges Ergebnis erhalten. In diesem Beispiel wird ein Fehler ausgegeben, da "`Tom Sawyer`" eine Zeichenfolge und keine Datums- bzw. Zeitangabe ist.

**Hinweis:** Obwohl Tableau versucht, alle Berechnungen vollständig zu validieren, können einige Datentypfehler erst gefunden werden, wenn die Abfrage mit der Datenbank abgeglichen wird. In diesem Fall wird eine Fehlermeldung zum Zeitpunkt der Abfrage ausgegeben und nicht im Berechnungsdialogfeld.

Im Folgenden werden die von Tableau unterstützten Datentypen beschrieben. Unter [Typkonvertierung](https://help.tableau.com/current/public/desktop/de-de/functions_functions_typeconversion.htm) erfahren Sie, wie Sie einen Datentyp in einen anderen Datentyp umwandeln.

### Zeichenfolge

Eine Folge von null oder mehreren Zeichen. So sind beispielsweise "`Wisconsin`", "`ID-44400`", und "`Tom Sawyer`" allesamt Zeichenfolgen. Zeichenfolgen erkennen Sie durch einfache oder doppelte Anführungszeichen. Das Anführungszeichen kann auch innerhalb der Zeichenfolge verwendet werden, indem Sie das Zeichen wiederholen. Beispiel: `'O''Hanrahan'`.

### Datum/Datum+Uhrzeit

Dabei handelt es sich um eine Datums- oder Zeitangabe. Beispiel: Zum Beispiel "`January 23, 1972`"oder "`January 23, 1972 12:32:00 AM`". Wenn Sie möchten, dass ein ausgeschriebenes Datum als Datum/Datum+Zeit interpretiert wird, müssen Sie das Datum zwischen zwei Rautezeichen (#) setzen. Zum Beispiel wird "`January 23, 1972`" als Datentyp "Zeichenfolge" behandelt, doch `#January 23, 1972#` als Datentyp "Datum/DatumZeit".

### Zahl

Numerische Werte in Tableau können entweder _Ganzzahlen_ oder _Gleitkommazahlen_ sein.

Bei Gleitkommazahlen sind die Ergebnisse einiger Aggregationen möglicherweise nicht immer so genau, wie dies erwartet wird. Beispiel: Die SUM-Funktion gibt möglicherweise einen Wert wie -1.42e-14 für ein Zahlenfeld zurück, deren Summe exakt 0 sein sollte. Der Grund hierfür ist, dass der Fließkommastandard 754 des Institute of Electrical and Electronics Engineers (IEEE) die Speicherung der Zahlen in einem Binärformat erfordert, was bedeutet, dass Zahlen manchmal mit extremer Präzision gerundet werden. Sie eliminieren diese mögliche Ablenkung, indem Sie die Zahl so formatieren, dass weniger Dezimalstellen angezeigt werden. Weitere Informationen finden Sie unter ROUND in [In Tableau verfügbare Zahlenfunktionen](https://help.tableau.com/current/public/desktop/de-de/functions_functions_number.htm#type).

Vorgänge, die Gleitkommawerte für Gleichheit testen, können sich aus diversen Gründen nicht erwartungsgemäß verhalten. Derartige Vergleiche können auftreten, wenn Detailgenauigkeitsausdrücke als Dimensionen, in der Kategoriefilterung verwendet werden, sowie beim Erstellen von Ad-hoc-Gruppen, beim Erstellen von IN-/OUT-Sätzen und mit der Datenverschmelzung.

**Hinweis:** Die größte vorzeichenbehaftete 64-Bit-Ganzzahl ist 9.223.372.036.854.775.807. Wenn Sie eine Verbindung zu einer neuen Datenquelle herstellen, können alle Spalten mit dem Datentyp Zahl (Ganzzahl) Werte bis zu dieser Höhe aufnehmen. Da die Option Zahl (Ganzzahl) keine Gleitkommazahlen verwendet, zeigt Tableau für größere Zahlen "Null" an. Wenn als Datentyp Zahl (Dezimalzahl) ausgewählt ist, können größere Werte verwendet werden.

### Boolesch

Ein Feld mit dem Wert `TRUE` oder `FALSE`. Es kann ein unbekannter Wert zurückgegeben werden, wenn das Ergebnis eines Vergleichs unbekannt ist. So führt beispielsweise der Ausdruck `7 > Null` zu einem unbekannten Ergebnis. Unbekannte boolesche Werte werden automatisch in null umgewandelt.

## Siehe auch

[Grundlegendes zu Berechnungen in Tableau](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_understand.htm)

[Erstellen eines einfachen berechneten Felds](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_formulas.htm)

[Erste Schritte zu Berechnungen in Tableau](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_create.htm)