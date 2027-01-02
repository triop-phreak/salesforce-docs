---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e056971e451c9a44b89857d23f364e3c423decd3c7e3cbc9eb879e99ef8cc30
title: Typkonvertierung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/functions_functions_typeconversion.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/functions_functions_typeconversion.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f133c2c358bebb638f4fadade27686e1f5ba851dda6d6da23771d8552cf6393e
description: Reference for type conversion functions that cast fields between data types.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Typkonvertierung

In diesem Artikel werden Typkonvertierungsfunktionen sowie deren Nutzen in Tableau vorgestellt. Außerdem wird das Erstellen einer Typkonvertierungsberechnung anhand eines Beispiels dargestellt.

## Warum werden Typkonvertierungsfunktionen verwendet?

Mit Typkonvertierungsfunktionen können Sie Felder eines Datentyps in einen anderen umwandeln (dies wird "Casting" genannt). Wenn Sie beispielsweise Datumsinformationen in einem Feld mit einem Zeichenfolgendatentyp haben, können Sie dieses Feld nicht in Datumsberechnungen verwenden, es sei denn, das Feld wird in einen Datumsdatentyp umgewandelt.

Um beispielsweise ein Zeichenfolgen-Datumsfeld in einer DATEDIFF-Funktion zu verwenden, müssen Sie ebenfalls eine Datumstypkonvertierung verwenden:

`DATEDIFF('day', [Date Field], DATE([String Date Field]) )`

Wenn die DATE-Funktion den Datentyp nicht ändert, erhalten Sie die Fehlermeldung „DATEDIFF wird mit (Zeichenfolge, Datum, Zeichenfolge) aufgerufen“.

![Eine Berechnungsfehlermeldung, die einen Typkonvertierungsfehler anzeigt](/tableau/current/de-de/public/desktop/de-de/Img/function_typeconversion_error.png)

> [!TIP]
> 
> **Tipp**: Felder haben eine Standardeinstellung für [Datentypen](https://help.tableau.com/current/public/desktop/de-de/datafields_typesandroles_datatypes.htm) im Datenbereich. In vielen Fällen müssen Sie überhaupt keine Typkonvertierungsfunktion verwenden. Sie können den Datentyp des Feldes ändern, indem Sie auf das Symbol klicken. In manchen Fällen kann es jedoch sinnvoll sein, den Datentyp nur für eine bestimmte Berechnung zu ändern, da Tableau sonst möglicherweise nicht in der Lage ist, den Inhalt des Felds korrekt in den gewünschten Datentyp umzuwandeln (z. B. wenn das Datumsformat nicht erkannt wird). Dann müssten Sie eine Typkonvertierungsfunktion wie die unten aufgeführten verwenden.

## In Tableau verfügbare Typkonvertierungsfunktionen

### DATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATE(expression)</code></td></tr><tr><td>Ausgabe</td><td>Datum</td></tr><tr><td>Definition</td><td>Gibt für eine Zahl, eine Zeichenfolge oder einen Datumsausdruck ein Datum zurück.</td></tr><tr><td>Beispiel</td><td><pre>DATE([Employee Start Date])</pre><pre>DATE("September 22, 2018") </pre><pre xml:space="preserve">DATE("9/22/2018")</pre><pre>DATE(#2018-09-22 14:52#)</pre></td></tr><tr><td>Hinweise</td><td><p>Im Gegensatz zu <a href="https://help.tableau.com/v0.0/pro/desktop/de-de/functions_functions_date.htm#dateparse" target="_blank">DATEPARSE</a> muss kein Muster angegeben werden, da DATE automatisch viele Standarddatumsformate erkennt. Wenn DATE die Eingabe jedoch nicht erkennt, versuchen Sie es mit DATEPARSE und geben Sie dabei das Format an.</p><p><a href="https://help.tableau.com/v0.0/pro/desktop/de-de/functions_functions_date.htm#makedate" target="_blank">MAKEDATE</a> ist eine weitere ähnliche Funktion, erfordert jedoch die Eingabe numerischer Werte für Jahr, Monat und Tag.</p></td></tr></tbody></table>

### DATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATETIME(expression)</code></td></tr><tr><td>Ausgabe</td><td>Datum/Uhrzeit</td></tr><tr><td>Definition</td><td>Gibt für eine Zahl, eine Zeichenfolge oder einen Datumsausdruck einen Datum/Uhrzeit-Wert zurück.</td></tr><tr><td>Beispiel</td><td><pre>DATETIME("April 15, 2005 07:59:00") = April 15, 2005 07:59:00</pre></td></tr></tbody></table>

### FLOAT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FLOAT(expression)</code></td></tr><tr><td>Ausgabe</td><td>Gleitkommazahl (dezimal)</td></tr><tr><td>Definition</td><td>Konvertiert das Argument in eine Gleitkommazahl.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">FLOAT(3) = 3.000</pre></td></tr><tr><td>Hinweise</td><td>Siehe auch INT, das eine Ganzzahl zurückgibt.</td></tr></tbody></table>

### INT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>INT(expression)</code></td></tr><tr><td>Ausgabe</td><td>Ganzzahl</td></tr><tr><td>Definition</td><td>Konvertiert das Argument in eine ganze Zahl. Bei Ausdrücken kürzt diese Funktion das Ergebnis zur nächsten ganzen Zahl gegen null.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">INT(8/3) = 2</pre><pre xml:space="preserve">INT(-9.7) = -9</pre></td></tr><tr><td>Hinweise</td><td><p>Bei der Konvertierung einer Zeichenfolge in eine ganze Zahl, wird sie zunächst in eine Gleitkommazahl konvertiert und anschließend gerundet.</p><p>Siehe auch FLOAT, das eine Dezimalzahl zurückgibt.<br>Siehe auch <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_number.htm#round" target="_blank">ROUND</a>, <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_number.htm#ceiling" target="_blank">CEILING</a> und <a href="https://help.tableau.com/current/pro/desktop/de-de/functions_functions_number.htm#floor" target="_blank">FLOOR</a></p></td></tr></tbody></table>

### MAKEDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKEDATE(year, month, day)</code></td></tr><tr><td>Ausgabe</td><td>Datum</td></tr><tr><td>Definition</td><td>Gibt einen Datumswert zurück, der aus dem angegebenen Jahr, Monat und Datum gebildet wird.</td></tr><tr><td>Beispiel</td><td><pre>MAKEDATE(1986,3,25) = #1986-03-25#</pre><p>Beachten Sie, dass fehlerhaft eingegebene Werte so angepasst werden, dass sie ein Datum ergeben. So würde zum Beispiel MAKEDATE(2020,4,31) den 1. Mai 2020 ausgeben, anstatt einen Fehler zu melden, dass es keinen 31.&nbsp;Tag im April gibt.</p></td></tr><tr><td>Hinweise</td><td><p>Ist für Extrakte verfügbar. Prüfen Sie die Verfügbarkeit in anderen Datenquellen.</p><p>MAKEDATE erfordert numerische Eingaben für die Teile eines Datums. Wenn Ihre Daten eine Zeichenfolge sind, die ein Datum sein soll, versuchen Sie es mit der DATE-Funktion. DATE erkennt viele Standarddatumsformate automatisch. Wenn DATE die Eingabe jedoch nicht erkennt, versuchen Sie es mit DATEPARSE.</p></td></tr></tbody></table>

### MAKEDATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKEDATETIME(date, time)</code></td></tr><tr><td>Ausgabe</td><td>Datum/Uhrzeit</td></tr><tr><td>Definition</td><td>Gibt einen Datum/Zeit-Wert zurück, der ein Datum und eine Uhrzeit kombiniert. Das Datum kann den Datentyp Datum, Datum/Zeit oder Zeichenfolge haben. Die Uhrzeit muss ein Datum/Zeit-Wert sein.</td></tr><tr><td>Beispiel</td><td><p></p><pre>MAKEDATETIME("1899-12-30", #07:59:00#) = #12/30/1899 7:59:00 AM#</pre><p></p><p></p><pre>MAKEDATETIME([Date], [Time]) = #1/1/2001 6:00:00 AM#</pre><p></p></td></tr><tr><td>Hinweise</td><td><p>Diese Funktion ist nur für MySQL-kompatible Verbindungen verfügbar (für Tableau wären das MySQL und Amazon Aurora).</p><p>MAKETIME ist eine ähnliche Funktion, die für Extrakte und einige andere Datenquellen verfügbar ist.</p></td></tr></tbody></table>

### MAKELINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKELINE(&lt;Spatial Point1&gt;,&lt;Spatial Point2&gt;)</code></td></tr><tr><td>Ausgabe</td><td>Geometrie-Raumobjekt (Linie)</td></tr><tr><td>Definition</td><td>Erzeugt eine Linienmarkierung zwischen zwei Punkten.</td></tr><tr><td>Beispiel</td><td><pre>MAKELINE(OriginPoint, DestinationPoint)</pre><pre>MAKELINE( MAKEPOINT(OriginLat],[OriginLong]) , MAKEPOINT([DestinationLat],[DestinationLong] )</pre></td></tr><tr><td>Hinweise</td><td>Nützlich zum Erstellen von Ursprungs-Ziel-Karten oder zum Umwandeln von Breiten- und Längengraden in räumliche Objekte mit MAKEPOINT.</td></tr></tbody></table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKEPOINT(&lt;latitude&gt;, &lt;longitude&gt;)</code></td></tr><tr><td>Ausgabe</td><td>Geometrie räumliches Objekt (Punkt)</td></tr><tr><td>Definition</td><td>Konvertiert Daten aus Breiten- und Längengradspalten in Raumobjekte.</td></tr><tr><td>Beispiel</td><td><pre>MAKEPOINT([AirportLatitude],[AirportLongitude])</pre></td></tr><tr><td>Hinweise</td><td><p>Mit MAKEPOINT können Sie eine Datenquelle räumlich aktivieren, sodass sie über eine räumliche Verknüpfung mit einer räumlichen Datei verknüpft werden kann. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/public/desktop/de-de/maps_spatial_join.htm" class="xref">Verknüpfen räumlicher Dateien in Tableau</a>.</p><p>Um MAKEPOINT verwenden zu können, müssen Ihre Daten Breiten- und Längengradkoordinaten enthalten.</p></td></tr></tbody></table>

### MAKETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKETIME(hour, minute, second)</code></td></tr><tr><td>Ausgabe</td><td>Datum/Uhrzeit Siehe Hinweise.</td></tr><tr><td>Definition</td><td>Gibt einen Datumswert zurück, der aus der angegebenen Stunde, Minute und Sekunde gebildet wird.</td></tr><tr><td>Beispiel</td><td><pre>MAKETIME(14, 52, 40) = #1/1/1899 14:52:40#</pre></td></tr><tr><td>Hinweise</td><td><p>Da Tableau keinen Datentyp "Uhrzeit" unterstützt, nur "Datum/Uhrzeit"(datetime), ist die Ausgabe ein Wert im Format "Datum+Uhrzeit". Im Datumsteil des Feldes wird "01.01.1899" stehen.</p><p>Ähnliche Funktion wie MAKEDATETIME, die nur für MYSQL-kompatible Verbindungen verfügbar ist.</p></td></tr></tbody></table>

### STR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>STR(expression)</code></td></tr><tr><td>Ausgabe</td><td>Zeichenfolge</td></tr><tr><td>Definition</td><td>Konvertiert das Argument in eine Zeichenfolge.</td></tr><tr><td>Beispiel</td><td><pre xml:space="preserve">STR([ID])</pre></td></tr></tbody></table>  

## Umwandeln von booleschen Ausdrücken

Ein boolescher Wert kann in eine ganze Zahl, Gleitkommazahl oder Zeichenfolge konvertiert werden, jedoch nicht in ein Datum.

- `True` entspricht 1, 1.0 oder „1“
- `False` entspricht 0, 0,0 oder „0“
- `Unknown` entspricht `Null`.

## Erstellen einer Typkonvertierungsberechnung

Sehen Sie sich das Beispiel unten an, um mehr über das Erstellen einer Typkonvertierungsberechnung zu erfahren.

1. Stellen Sie in Tableau Desktop eine Verbindung zur standardmäßig in Tableau enthaltenen gespeicherten Datenquelle **Beispiel – Superstore** her.
2. Navigieren Sie zu einem Arbeitsblatt.
3. Wählen Sie Analyse > Berechnetes Feld erstellen aus.
4. Der Berechnungseditor öffnet sich und wandelt den numerischen Wert des Postleitzahl-Feldes in eine Zeichenfolge um.

- Geben Sie dem berechneten Feld den Namen "Postal Code String" ("Postleitzahl-Zeichenfolge").
- Geben Sie die folgende Formel ein:
    
    `STR([Postal Code])`
- Klicken Sie auf **OK**, wenn Sie fertig sind.

Das neue berechnete Feld wird im Bereich **Daten** unter "Dimensionen" angezeigt. Wie bei Ihren anderen Feldern ist die Verwendung in mindestens einer Visualisierung möglich.

Die Konvertierung dieses Felds von einer Zahl in eine Zeichenfolge stellt sicher, dass Tableau es als Zeichenfolge und nicht als Zahl behandelt (d. h., der Wert wird nicht aggregiert).

## Siehe auch

[Datentypen](https://help.tableau.com/current/public/desktop/de-de/datafields_typesandroles_datatypes.htm)

[Konvertieren eines Felds in ein Datumsfeld](https://help.tableau.com/current/public/desktop/de-de/data_dateparse.htm)

[Verfassen von Berechnungen in Tableau](https://help.tableau.com/current/public/desktop/de-de/functions_operators.htm)

[Funktionen in Tableau](https://help.tableau.com/current/public/desktop/de-de/functions.htm)

[Tableau-Funktionen (alphabetisch)](https://help.tableau.com/current/public/desktop/de-de/functions_all_alphabetical.htm)

[Tableau-Funktionen (nach Kategorie)](https://help.tableau.com/current/public/desktop/de-de/functions_all_categories.htm)