---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16611bec886933237c6283339a65c801debb4a377ee984df784653fe3b126055
title: Konvertieren eines Felds in ein Datumsfeld
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/data_dateparse.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/data_dateparse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41b9c643a7025c0d2cfa15062a0e8f03c4aabdf29e6c8cb7eafc19f29871f597
description: Convert a text or numeric field to a date using data type changes and the DATEPARSE function.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Konvertieren eines Felds in ein Datumsfeld

In jeder Datenbank werden Datumsfelder leicht unterschiedlich gespeichert. Tableau versucht, die Datenfelder möglichst optimal zu interpretieren. Manchmal werden jedoch Felder als Textzeichenfolge oder numerisches Feld in Tableau importiert. Wenn dieser Fall eintritt, lässt sich das Problem mit einigen Schritten beheben.

> [!TIP]
> 
> **Tipp**: In den folgenden Informationen geht es darum, den Datentyp eines Feldes in ein Datum zu ändern. Wie Sie ein vorhandenen Datumsfeld formatieren und steuern, wie es in einer Visualisierung angezeigt werden soll, erfahren Sie unter [Benutzerdefinierte Datumsformate](https://help.tableau.com/current/pro/desktop/de-de/dates_custom_date_formats.htm).

## Überprüfen von Datenfeldern

Ein Datumsfeld kann als Zeichenfolge mit einem Symbol ![Text- oder Zeichenfolgenwerte.](/tableau/current/de-de/public/desktop/de-de/Img/symbol_text_row.png) für den Datentyp „Abc“ angezeigt werden.

Wenn Datumsangaben als Zeichenfolgen interpretiert werden, gehen alle Funktionen und bequemen Nutzungsvorteile zum Arbeiten mit Datumsfeldern verloren, beispielsweise Drilldown-Vorgänge, Verwenden von Datumsberechnungen und Wechseln zwischen fortlaufenden und diskreten Kennzahlen.

Wenn Datumsangaben nicht korrekt interpretiert werden, führen Sie nacheinander die folgenden Schritte durch:

1. [Ändern des Datentyps eines Felds](#type)
2. [Erstellen einer Berechnung mit der DATEPARSE-Funktion](#dateparse)
3. [Erstellen einer Berechnung mit der "DATE"-Funktion](#date)

## Ändern des Datentyps eines Felds

Der erste Schritt zum Beheben eines Problems mit der Interpretation von Datumsfeldern besteht darin, sicherzustellen, dass der Datentyp auf Datum oder Datum und Uhrzeit festgelegt ist.

1. Klicken Sie im Bereich Datenquelle oder im Datenbereich auf das Datentypsymbol für das Datumsfeld, und ändern Sie den Datentyp zu Datum oder Datum und Uhrzeit.
    
    ![In einem Dropdown-Menü werden die Datentypen für ein Feld angezeigt, wobei die Option für Datum und Uhrzeit hervorgehoben ist.](/tableau/current/de-de/public/desktop/de-de/Img/dateparse_type.png)
2. Untersuchen Sie die Daten in der Ansicht oder im Bereich Datenquelle. Wenn viele Nullwerte angezeigt werden, legen Sie den Datentyp wieder auf Zeichenfolge fest, und fahren Sie mit dem [Erstellen einer Berechnung mit der DATEPARSE-Funktion](#dateparse) fort, um das Problem zu beheben.
    
    ![Nullwerte werden auf dem Bildschirm "Datenquelle" angezeigt.](/tableau/current/de-de/public/desktop/de-de/Img/dateparse_example_3.png "Es sind Nullwerte vorhanden.")

## Erstellen einer Berechnung mit der DATEPARSE-Funktion

Datumsangaben werden in nahezu unendlich vielen Formaten gespeichert. In einigen Datumsfeldern steht die Jahresangabe vor dem Monat, während in anderen die Bestandteile des Datums per Punkt getrennt werden und wieder andere eine Kombination aus Formaten nutzen. Wenn Tableau ein Datumsfeld nicht interpretieren kann, liegt dies möglicherweise daran, dass das jeweilige Format nicht umgewandelt werden kann.

Mithilfe der Funktion DATEPARSE können Sie klar definieren, welche Teile des Feldes welchen Teilen eines Datums entsprechen. Im Wesentlichen erstellen Sie eine Karte, anhand derer Tableau die Zeichenfolge in ein Datumsfeld umwandeln kann. Diese Karte wird als das Format bezeichnet.

**Hinweis:** Diese Funktion ist über die folgenden Connectoren verfügbar: nicht veraltete Excel- und Textdateiverbindungen, Amazon EMR Hadoop Hive-, Cloudera Hadoop-, Google Sheets-, Hortonworks Hadoop Hive-, MapR Hadoop Hive-, MySQL-, Oracle-, PostgreSQL- und Tableau-Extrakte. Einige Formate stehen möglicherweise nicht für alle Verbindungen zur Verfügung.  
  
DATEPARSE wird in Hive-Varianten nicht unterstützt. Es werden nur Denodo, Drill und Snowflake unterstützt.

### Erstellen der DATEPARSE-Berechnung

1. Untersuchen Sie das aktuelle Format Ihres Datumsfeldes. Achten Sie darauf, an welcher Stelle die Monate, Jahre, Stunden und Tage in Ihrem Feld angezeigt werden. Sie benötigen diese Informationen für die DATEPARSE-Funktion.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/dateparse_example4.png" alt="DATEPARSE-Formel mit Abschnitten der Formel namens A, B, C und D."></td><td><p><span class="uicontrol">A</span>. Tag im Monat</p><p><span class="uicontrol">B</span>. Monat</p><p><span class="uicontrol">C</span>. Jahr</p><p><span class="uicontrol">D</span>. Stunde, Minute, Sekunde, Millisekunde, Zeitraum</p></td></tr></tbody></table>
2. Klicken Sie im Bereich Dimensionen mit der rechten Maustaste auf Ihr Datumsfeld, und wählen Sie Erstellen \> Berechnetes Feld aus.
3. Schreiben Sie die DATEPARSE-Funktion in das Dialogfeld. Die DATEPARSE-Funktion umfasst zwei Teile: das Format und die Zeichenfolge. Die Zeichenfolge ist das Feld, das Sie konvertieren möchten. Dabei muss es sich um einen Zeichenfolgen-Datentyp ![Text- oder Zeichenfolgenwerte.](/tableau/current/de-de/public/desktop/de-de/Img/symbol_text_row.png) handeln.
    
    <table class="table--plain" style="width: 100%;"><colgroup><col style="width: 569px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/dateparse_example_5.png" alt="Datenanalyseformel, wobei die Formelteile A und B genannt werden."></td><td><p><span class="uicontrol">A</span>. Format</p><p><span class="uicontrol">B</span>. Zeichenfolge</p></td></tr></tbody></table>
    
    Das Format ist die Anleitung, mit deren Hilfe Tableau die Zeichenfolge als Datum interpretiert. Alle Teile einer Datums- oder Uhrzeitzeichenfolge haben ein zugehöriges Symbol, wie in der Tabelle unten angegeben. Das Format muss die Art und Weise der Datumsanzeige exakt duplizieren. Wenn beispielsweise ein einzelner Jahrescode ("J") verwendet wird und die Zeichenfolge einen 2-stelligen Jahrescode beinhaltet ("26"), gibt die Berechnung möglicherweise Nullwerte zurück.
    
    Hinweis: Die Ausnahme bei der exakten Duplizierung der angezeigten Zeichenfolge durch das Format besteht darin, dass die Langformat-Teile von Datumsangaben ("September") mit vier Symbolen formatiert werden können ("September" = "MMMM").
    
    Das Format muss alle Leerzeichen, Bindestriche und anderen nicht-alphanumerischen Symbole beinhalten, damit die Zeichenfolge korrekt interpretiert wird.
    
    ### Symbole für das Datumsfeld
    
    <table class="table-plain"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><th class="BodyE-Column1-Body1" style="font-weight: bold;">Teil des Datums</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">Symbol</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">Beispielausgabe</th></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Jahr</td><td class="BodyE-Column1-Body2"><p>yy</p><p>y, yyyy</p><p>Y</p></td><td class="BodyE-Column1-Body2"><p>26</p><p>2026</p><p>2026 (wird für Kalender verwendet, die auf der Woche des Jahres basieren)</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Quartal des Jahres</td><td class="BodyE-Column1-Body1"><p>Q</p><p>QQ</p><p>QQQ</p><p>QQQQ</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>02</p><p>Q2</p><p>2.&nbsp;Quartal</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Monat</td><td class="BodyE-Column1-Body1"><p>M</p><p>MM</p><p>MMM</p><p>MMMM</p></td><td class="BodyE-Column1-Body1"><p>9</p><p>09</p><p>Sep</p><p>September</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Woche des Jahres</td><td class="BodyE-Column1-Body2">w, ww</td><td class="BodyE-Column1-Body2">47</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Wochentag</td><td class="BodyE-Column1-Body2"><p>E, EE, EEE</p><p>EEEE</p><p>EEEEE</p></td><td class="BodyE-Column1-Body2"><p>Mon</p><p>Montag</p><p>M</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Tag im Monat</td><td class="BodyE-Column1-Body1"><p>d</p><p>dd</p></td><td class="BodyE-Column1-Body1"><p>1, 15</p><p>01, 15</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Tag des Jahres (1 bis 365)</td><td class="BodyE-Column1-Body2">D</td><td class="BodyE-Column1-Body2">23, 143</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>Stunde (1 bis 12)</p></td><td class="BodyE-Column1-Body2"><p>h</p><p>hh</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Stunde (0 bis 23)</td><td class="BodyE-Column1-Body2"><p>H</p><p>HH</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Minute</td><td class="BodyE-Column1-Body1"><p>m</p><p>mm</p></td><td class="BodyE-Column1-Body1"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Sekunde einer Minute</td><td class="BodyE-Column1-Body2"><p>s</p><p>ss</p></td><td class="BodyE-Column1-Body2"><p>5</p><p>05</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Sekundenbruchteil</td><td class="BodyE-Column1-Body1"><p>S</p><p>SS</p><p>SSS</p><p>SSSS</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>23</p><p>235</p><p>2350</p></td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Millisekunden am Tag</td><td class="BodyB-Column1-Body2">A</td><td class="BodyB-Column1-Body2">34532</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Zeitraum (am/pm-Marker)</td><td class="BodyE-Column1-Body1">a, aa, aaa</td><td class="BodyE-Column1-Body1">AM, am, PM</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Zeitzone</td><td class="BodyE-Column1-Body2"><p>z, zz, zzz</p><p>zzzz</p><p>Z, ZZ, ZZZ</p><p>ZZZZ</p></td><td class="BodyE-Column1-Body2"><p>PDT</p><p>Pazifische Sommerzeit</p><p>-0800</p><p>PST-08:00</p></td></tr></tbody></table>
    
    Eine umfassendere Liste der Datumssymbole finden Sie auf der Seite [Formatieren von Datums- und Zeitangaben – Übersicht über die internationalen Komponenten](https://unicode-org.github.io/icu/userguide/format_parse/datetime/) für Unicode.
    
    **Hinweis:** Einige Datumsformate werden nicht von allen Datenbanken und Dateitypen unterstützt.
4. Überprüfen Sie Ihr Format anhand der in Tableau angezeigten Zeichenfolge. Wenn die Symbole und die Formatierung korrekt sind, wählen Sie OK aus, um das neu berechnete Feld zu erstellen. Das berechnete Feld fungiert als Datumsfeld in Ihrer Ansicht.
    
    ![Ein Diagramm der Funktion "DATEPARSE".](/tableau/current/de-de/public/desktop/de-de/Img/dateparse_example_6.png "Vergleichen Sie das Format mit der Zeichenfolge.")

### Hyper-Extrakte

Für .hyper-Extraktdatenquellen wurden die Symbole vom Unicode-Konsortium definiert. Wechseln Sie zu [Formatieren der Syntax in der Funktion DATEPARSE für Extraktdatenquellen](https://help.tableau.com/current/public/desktop/de-de/dates_custom_date_formats.htm#dateparse), um weitere Informationen zu erhalten und um einige der Feldtypen und Symbole zu sehen, die mit der DATEPARSE-Funktion in .hyper-Extrakten verwendet werden können.

### Lokale Überlegungen

Die Funktion "DATEPARSE" nutzt das in Ihren Computereinstellungen festgelegte Gebietsschema für die Interpretation und Anzeige der Zeichenfolgen, die Sie konvertieren möchten. Genauer gesagt, das Gebietsschema hat Einfluss darauf, ob ein bestimmtes Format erkannt wird. Das bedeutet, dass Sie einen Nullwert sehen oder kein Wert zurückgegeben wird, wenn ein Format vom Gebietsschema nicht unterstützt wird. Nehmen Sie beispielsweise an, dass in Ihren Daten die folgende Zeichenfolge vorhanden ist:

`12Sep2026:9:8:8.6546`

Die von der DATEPARSE-Funktion zurückgegebenen Werte für diese Zeichenfolge unterscheiden sich je nach Gebietsschema. Im englischen Gebietsschema erhalten Sie einen bestimmten Wert, während Sie für das japanische Gebietsschema keinen Wert erhalten. In diesem Fall wird kein Wert zurückgegeben, weil das japanische Gebietsschema den Wert „Sep“ nicht kennt.

**Datum-Uhrzeit-Wert**

| Englisches Gebietsschema | Japanisches Gebietsschema |
| --- | --- |
| #9/12/2026 9:08:09 AM# | – |

Wie bei allen Datumsangaben zeigt Tableau standardmäßig den Datum-Uhrzeit-Wert im Standardformat Ihres Gebietsschemas an, nachdem Sie die DATEPARSE-Funktion zur Konvertierung einer Zeichenfolge zum Datum-Uhrzeit-Typ verwendet haben. Wenn das Gebietsschema geändert wird, wird als Ergebnis der Funktion "DATEPARSE" unter Umständen der neue Datum-Uhrzeit-Wert in einem anderen Format angezeigt.

## Erstellen einer Berechnung mit der "DATE"-Funktion

Wenn die Funktion "DATEPARSE" für die Daten, mit denen Sie arbeiten, nicht verfügbar ist oder es sich bei dem Feld, das Sie umwandeln möchten, um einen Zahlendatentyp handelt, können Sie stattdessen die Funktion "DATE" verwenden.

Mithilfe der Funktion "DATE" wird eine Zahl, Zeichenfolge oder ein Datumsausdruck in einen Datumstyp konvertiert. Beim Erstellen einer Berechnung, die die Funktion "DATE" nutzt, erstellt Tableau ein neues Feld in der Tableau-Datenquelle, über das Sie mit den Datumsdaten als Datum interagieren können. Um mithilfe der Funktion "DATE" aus einer Zahl, Zeichenfolge oder einem Datumsausdruck erfolgreich Datenwerte zu erstellen, muss Tableau in der Lage sein, die Komponenten der Zeichenfolge als Datumsbestandteile zu interpretieren. Nachdem die Komponenten des Datums ermittelt wurden, nutzt Tableau das Gebietsschema des Computers zur Ermittlung des Standardformats für das Datum.

Angenommen, die Tabelle, mit der Sie arbeiten, enthält eine Spalte mit Datumsdaten mit dem Namen "Originaldatum". Die Spalte "Originaldatum" entspricht dem Datentyp "Zeichenfolge".

- **Ursprüngliches Datum**: 03Jan2026, 05Jan2026, 07Mar2026, 19Mar2026, 30Apr2026

In diesem Fall können Sie ein berechnetes Feld erstellen mit dem Namen "Neues Datum" wofür ein Ausdruck in einer "DATE"-Funktion verwendet wird für die Umwandlung der Zeichenfolgenwerte in "Originaldatum" in Datumswerte konvertiert.

`DATE (LEFT([Original Date], 2) + "/" + MID([Original Date],3,3) + "/" + RIGHT([Original Date],4))`

In diesem Beispiel setzt sich der Datumsausdruck aus der Funktion "LEFT" für die Isolation der Tageskomponente, der Funktion "MID" für die Isolation der Monatskomponente sowie der Funktion "RIGHT" für die Isolation der Jahreskomponente zusammen.

Der Benutzer "Neues Datum" erzeugt die folgende Spalte:

- **Neues Datum**: 03.01.2026, 05.01.2026, 07.03.2026, 19.03.2026, 30.04.2026

In diesem Beispiel basieren die neuen Datumswerte auf einem englischen Gebietsschema und der Standardformatierung.

## Siehe auch

[Benutzerdefinierte Datumsformate](https://help.tableau.com/current/public/desktop/de-de/dates_custom_date_formats.htm)

[Datumsformatierung für Wochen und Jahre nach ISO-8601](https://help.tableau.com/current/public/desktop/de-de/dates_custom_date_formats_week.htm)

[Datumsfunktionen](https://help.tableau.com/current/public/desktop/de-de/functions_functions_date.htm)

[Alle Funktionen (nach Kategorie): Datum](https://help.tableau.com/current/public/desktop/de-de/functions_all_categories.htm#Date)

[STR()-Funktion ignoriert die standardmäßige Datums- und Zahlenformatierung](http://kb.tableau.com/articles/Issue/str-function-ignores-date-and-number-formatting?lang=de-de) (Tableau-Knowledgebase)