---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 023464e9ccf2fb42fc53cfaa5303253528b0e2574a60853501106f589a640d2e
title: Typen von Tabellenberechnungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/calculations_tablecalculations_definebasic_runningtotal.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/calculations_tablecalculations_definebasic_runningtotal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cbffbc87657f1afb7bfe1258403046e12bc71c6bbc46a258779db029ad090609
description: Reference of table calculation types like Difference From, Moving, and Percent of Total.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Typen von Tabellenberechnungen

In diesem Artikel werden die in Tableau verfügbaren Tabellenberechnungstypen beschrieben, und es wird erläutert, wann sie zum Einsatz kommen. Anhand einfacher Beispiele wird demonstriert, wie die Daten mithilfe der einzelnen Berechnungen in einer Tabelle umgewandelt werden. Weitere Informationen zum Erstellen und Konfigurieren von Tabellenberechnungen finden Sie unter [Erstellen einer Tabellenberechnung](https://help.tableau.com/current/public/desktop/de-de/calculations_tablecalculations.htm#Create).

## Berechnung "Differenz zu"

Eine Tabellenberechnung vom Typ Differenz zu berechnet für jede Markierung in der Visualisierung die Differenz zwischen dem aktuellen Wert und einem anderen Wert in der Tabelle.

Bei einer Berechnung vom Typ Differenz zu, Differenz in Prozent zu oder Prozent von müssen immer zwei Werte berücksichtigt werden: der aktuelle Wert und der Wert, von dem die Differenz berechnet werden soll. In den meisten Fällen möchten Sie die Differenz zwischen dem aktuellen Wert und dem vorherigen Wert berechnen. In manchen Fällen möchten Sie möglicherweise jedoch etwas anderes.

So geben Sie an, von welchem Wert die Differenz berechnet werden soll:

1. Klicken Sie mit der rechten Maustaste auf eine Ansicht, und wählen Sie die Option Tabellenberechnung hinzufügen aus.
2. Wählen Sie im Dialogfeld „**Tabellenberechnung**“ eine dieser aus:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Zurück</td><td>Berechnet die Differenz zwischen dem aktuellen Wert und dem <i>vorherigen</i> Wert in der Partition. Dies ist der Standardwert.</td></tr><tr><td>Nächste</td><td>Berechnet die Differenz zwischen dem aktuellen Wert und dem <i>nächsten</i> Wert in der Partition.</td></tr><tr><td>Erstes</td><td>Berechnet die Differenz zwischen dem aktuellen Wert und dem <i>ersten</i> Wert in der Partition.</td></tr><tr><td>Letzte</td><td>Berechnet die Differenz zwischen dem aktuellen Wert und dem <i>letzten</i> Wert in der Partition.</td></tr></tbody></table>

  

### Beispiel

Schauen Sie sich diese Texttabelle an. Sie zeigt die monatlichen Gesamtumsätze einer großen Handelskette über einen Zeitraum von vier Jahren an.

![Eine Tabelle mit Umsatzzahlen nach Monat und Quartal von 2022 bis 2024.](/tableau/current/de-de/public/desktop/de-de/Img/calcs_table_types1.png)

Mithilfe einer Tabellenberechnung vom Typ „Differenz zu“ können Sie berechnen, wie die Umsätze zwischen den Jahren für jeden Monat fluktuieren (wie viel sie zu- oder abnehmen).

![Eine Tabelle, die den Umsatz nach Quartal und Monat anzeigt. Eine Zeile ist ausgewählt und das Fenster „Tabellenberechnung“ zeigt Optionen zum Bearbeiten des Berechnungstyps und der -spezifikationen.](/tableau/current/de-de/public/desktop/de-de/Img/calcs_table_type2.png)

Sie können sehen, dass es im Januar eine Differenz von 3.944 $ zwischen den Verkäufen in den Jahren 2022 und 2023 gab.

> [!TIP]
> 
> **Tipp:** Wenn Sie beispielsweise das Wachstum verglichen mit dem Vorjahr berechnen, dann gibt es für das erste Jahr kein Vorjahr, das verglichen werden könnte. Blenden Sie die Spalte aus, die nicht angezeigt werden soll, um die Berechnung beizubehalten. Details finden Sie unter [Ausblenden von Zeilen und Spalten](https://help.tableau.com/current/public/desktop/de-de/buildmanual_shelves.htm#HideRowCol).  
>   
> Warum? Wenn Sie das erste Jahr herausgefiltert haben, um es aus der Ansicht zu entfernen, wird es aus der Berechnung entfernt. Dann gibt es für das zweite Jahr kein Vorjahr, mit dem es verglichen werden könnte, und es bleibt leer. Anstatt zu filtern, bleibt mit dem Ausblenden der Spalte die Berechnung intakt.

## Gleitende Berechnung

Für jede Markierung in der Ansicht ermittelt eine Tabellenberechnung vom Typ Gleitende Berechnung (oder auch _rollende_ Berechnung) den Wert für eine Markierung in der Ansicht, indem sie eine Aggregation über eine festgelegte Anzahl von Werten um den aktuellen Wert herum durchführt.

Mit einer gleitenden Berechnung werden üblicherweise kurzzeitige Fluktuationen in Ihren Daten ausgeglichen, sodass Sie langfristige Trends anzeigen können. Beispiel: Bei Sicherheitsdaten gibt es jeden Tag so viele Fluktuationen, dass es nicht einfach ist, im Auf und Ab des Tages größere Trends zu erkennen. Sie können eine gleitende Berechnung zum Definieren eines Bereichs mit Werten verwenden, die mit einer Aggregation Ihrer Wahl zusammengefasst werden sollen.

#### Beispiel

Schauen Sie sich diese Texttabelle an. Sie zeigt die monatlichen Gesamtumsätze einer großen Handelskette über einen Zeitraum von vier Jahren an.

![Eine Tabelle mit Umsatzzahlen nach Monat und Quartal von 2022 bis 2024.](/tableau/current/de-de/public/desktop/de-de/Img/calcs_table_types1.png)

Verwenden Sie eine gleitende Berechnung, um festzustellen, wie sich die Umsätze über einen bestimmten Zeitraum verhalten. Dazu können Sie alle monatlichen Gesamtwerte umwandeln, sodass der Durchschnitt des monatlichen Gesamtwerts für die zwei vorherigen Monate und den aktuellen Monat berechnet wird.

![Eine Texttabelle und das Optionsmenü für die Tabellenberechnung, in dem die Berechnung mithilfe der Tabelle angezeigt wird (nach unten und dann nach oben).](/tableau/current/de-de/public/desktop/de-de/Img/table_calculations_moving4.png)

Sie sehen den durchschnittlichen Umsatz für einen bestimmten Zeitraum. Der für Dezember 2024 aufgelistete Wert entspricht beispielsweise dem durchschnittlichen Umsatz für Oktober, November und Dezember 2024. Der für Januar 2025 aufgeführte Wert ist der Durchschnittsumsatz für November und Dezember 2025 und Januar 2025.

### Sekundäre Berechnung hinzufügen

Mit den Tabellenberechnungen Laufender Gesamtwert und Gleitende Berechnung können Werte zweifach umgewandelt werden, um die gewünschten Ergebnisse abzurufen, d. h., dass zusätzlich zur primären Tabellenberechnung eine sekundäre Tabellenberechnung hinzugefügt wird. Beispielsweise könnten Sie zum Berechnen der laufenden Summe in jedem einzelnen Jahr für die Umsätze pro Monat eine anfängliche Tabellenberechnung und dann eine sekundäre Kalkulation hinzufügen, um die prozentuale Differenz von Jahr zu Jahr für jeden Monat von einem Jahr zum nächsten zu berechnen.

Ein Beispiel für das Erstellen einer sekundären Berechnung finden Sie unter [Berechnung "Laufende Summe"](#Running).

## Berechnung "Differenz in Prozent zu"

Eine Tabellenberechnung vom Typ Differenz in Prozent zu berechnet für jede Markierung in der Visualisierung die Differenz in Prozent zwischen dem aktuellen Wert und einem anderen Wert.

Bei einer Berechnung vom Typ Differenz zu, Differenz in Prozent zu oder Prozent von müssen immer zwei Werte berücksichtigt werden: der aktuelle Wert und der Wert, von dem die Differenz berechnet werden soll. In den meisten Fällen möchten Sie die Differenz zwischen dem aktuellen Wert und dem vorherigen Wert berechnen. In manchen Fällen möchten Sie möglicherweise jedoch etwas anderes.

So geben Sie an, von welchem Wert die Differenz berechnet werden soll:

1. Klicken Sie mit der rechten Maustaste auf eine Ansicht, und wählen Sie die Option Tabellenberechnung hinzufügen aus.
2. Wählen Sie im Dialogfeld „**Tabellenberechnung**“ eine dieser aus:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Zurück</td><td>Berechnet die Differenz zwischen dem aktuellen Wert und dem <i>vorherigen</i> Wert in der Partition. Dies ist der Standardwert.</td></tr><tr><td>Nächste</td><td>Berechnet die Differenz zwischen dem aktuellen Wert und dem <i>nächsten</i> Wert in der Partition.</td></tr><tr><td>Erstes</td><td>Berechnet die Differenz zwischen dem aktuellen Wert und dem <i>ersten</i> Wert in der Partition.</td></tr><tr><td>Letzte</td><td>Berechnet die Differenz zwischen dem aktuellen Wert und dem <i>letzten</i> Wert in der Partition.</td></tr></tbody></table>

  
  

#### Beispiel

Schauen Sie sich diese Texttabelle an. Sie zeigt die monatlichen Gesamtumsätze einer großen Handelskette über einen Zeitraum von vier Jahren an.

![Eine Tabelle mit Umsatzzahlen nach Monat und Quartal von 2022 bis 2024.](/tableau/current/de-de/public/desktop/de-de/Img/calcs_table_types1.png)

Mithilfe einer Tabellenberechnung vom Typ „Differenz in Prozent zu“ können Sie berechnen, wie die Umsätze zwischen den Jahren für jeden Monat fluktuieren (wie viel sie zu- oder abnehmen). Die Werte werden als Prozentsätze berechnet.

![Eine Texttabelle mit einer hervorgehobenen Spalte und dem Menü mit den Tabellenberechnungsoptionen, in dem „Berechnen mithilfe der Tabelle“ angezeigt wird (nach unten).](/tableau/current/de-de/public/desktop/de-de/Img/table_calculations_pctdifffrom1.png)

Sie sehen, dass es zwischen dem Januar und dem Februar 2022 eine Umsatzdifferenz von -69 % gab, während sich die Umsätze zwischen dem Februar und dem März jedoch um erfreuliche 1.160 % verbesserten.

## Berechnung "Prozent von"

Eine Tabellenberechnung vom Typ Prozent von berechnet für jede Markierung in der Visualisierung einen Wert als einen Prozentsatz eines anderen Werts – normalerweise als Prozentsatz des vorherigen Werts in der Tabelle.

Bei einer Berechnung vom Typ Differenz zu, Differenz in Prozent zu oder Prozent von müssen immer zwei Werte berücksichtigt werden: der aktuelle Wert und der Wert, von dem die Differenz berechnet werden soll. In den meisten Fällen möchten Sie die Differenz zwischen dem aktuellen Wert und dem vorherigen Wert berechnen. In manchen Fällen möchten Sie möglicherweise jedoch etwas anderes.

So geben Sie an, von welchem Wert die Differenz berechnet werden soll:

1. Klicken Sie mit der rechten Maustaste auf eine Ansicht, und wählen Sie die Option Tabellenberechnung hinzufügen aus.
2. Wählen Sie im Dialogfeld „**Tabellenberechnung**“ eine dieser aus:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Zurück</td><td>Berechnet die Differenz zwischen dem aktuellen Wert und dem <i>vorherigen</i> Wert in der Partition. Dies ist der Standardwert.</td></tr><tr><td>Nächste</td><td>Berechnet die Differenz zwischen dem aktuellen Wert und dem <i>nächsten</i> Wert in der Partition.</td></tr><tr><td>Erstes</td><td>Berechnet die Differenz zwischen dem aktuellen Wert und dem <i>ersten</i> Wert in der Partition.</td></tr><tr><td>Letzte</td><td>Berechnet die Differenz zwischen dem aktuellen Wert und dem <i>letzten</i> Wert in der Partition.</td></tr></tbody></table>

  
  

#### Beispiel

Schauen Sie sich diese Texttabelle an. Sie zeigt die monatlichen Gesamtumsätze einer großen Handelskette über einen Zeitraum von vier Jahren an.

![Eine Tabelle mit Umsatzzahlen nach Monat und Quartal von 2022 bis 2024.](/tableau/current/de-de/public/desktop/de-de/Img/calcs_table_types1.png)

Mithilfe einer Tabellenberechnung vom Typ „Prozent von“ können Sie den Prozentsatz eines vorherigen Werts berechnen.

![Eine Texttabelle mit einer hervorgehobenen Spalte und dem Menü mit Optionen für Tabellenberechnungen, in dem „Berechnen per“ „Tabelle (vertikal)“ angezeigt wird.](/tableau/current/de-de/public/desktop/de-de/Img/table_calculations_pctfrom1.png)

Im Jahr 2022 machte der Februar 31 % des Umsatzes im Januar aus, der März machte 1.260 % des Umsatzes im Februar aus, und so weiter.

## Berechnung "Prozent der Gesamtsumme"

Für jede Markierung in der Ansicht berechnet eine Tabellenberechnung vom Typ Prozent des Gesamtwerts einen Wert als einen Prozentsatz sämtlicher Werte in der aktuellen Partition.

#### Beispiel

Schauen Sie sich diese Texttabelle an. Sie zeigt die monatlichen Gesamtumsätze einer großen Handelskette über einen Zeitraum von vier Jahren an.

![Eine Tabelle mit Umsatzzahlen nach Monat und Quartal von 2022 bis 2024.](/tableau/current/de-de/public/desktop/de-de/Img/calcs_table_types1.png)

Verwenden Sie eine Tabellenberechnung vom Typ „Prozent des Gesamtwerts“, um den Prozentsatz eines Gesamtbetrags zu berechnen. Sie können beispielsweise mithilfe von „Bereich (vertikal)“ angeben, welcher Anteil vom Quartalsumsatz aus den einzelnen Monaten stammt. Im Jahr 2022 machte der Januar 19,11 % der Umsätze aus, die im 1. Quartal erzielt wurden.

![Eine Texttabelle mit hervorgehobenem Schnittpunkt einer Zeile und einer Spalte und dem Menü mit den Berechnungsoptionen der Tabelle, in dem „Berechnen mithilfe des Bereichs“ (nach unten) angezeigt wird.](/tableau/current/de-de/public/desktop/de-de/Img/table_calculations_pctoftotal1.png)

Verwenden Sie „Tabelle (vertikal)“, um den Prozentsatz vom Gesamtumsatz zu berechnen, der in den einzelnen Monaten eines Jahres erzielt wurde. Sie können beispielsweise sehen, dass 2,94 % der in ganz 2022 erzielten Umsätze auf den Januar 2022 entfallen.

![Eine Texttabelle mit einer hervorgehobenen Spalte und dem Menü mit den Tabellenberechnungsoptionen, in dem „Berechnen mithilfe der Tabelle“ angezeigt wird (nach unten).](/tableau/current/de-de/public/desktop/de-de/Img/table_calculations_pctoftotal2.png)

## Berechnung "Perzentil"

Für jede Markierung in der Ansicht berechnet eine Tabellenberechnung vom Typ Perzentil einen Perzentil-Rang für jeden Wert in einer Partition.

#### Beispiel

Schauen Sie sich diese Texttabelle an. Sie zeigt die monatlichen Gesamtumsätze einer großen Handelskette über einen Zeitraum von vier Jahren an.

![Eine Tabelle mit Umsatzzahlen nach Monat und Quartal von 2022 bis 2024.](/tableau/current/de-de/public/desktop/de-de/Img/calcs_table_types1.png)

Verwenden Sie eine Tabellenberechnung vom Typ „Perzentil“, um den Gesamtumsatz für jeden Monat eines Jahres als Prozentsatz anstelle einer ganzen Zahl (z. B. von 1 bis 12) einzuordnen.

![Eine Texttabelle mit einer hervorgehobenen Spalte und dem Menü mit Optionen für Tabellenberechnungen, in dem „Berechnen per“ „Tabelle (vertikal)“ angezeigt wird.](/tableau/current/de-de/public/desktop/de-de/Img/table_calculations_percentile1.png)

Da nur ein sehr geringer Teil (im Vergleich zur Gesamtsumme) des Jahresumsatzes von 2022 auf den Februar entfiel, wird dieser mit 0,0 % (oder mit der Zahl 1 von 12) eingestuft. Dieses Beispiel ist mit der Option „Aufsteigend“ konfiguriert und wird daher vom kleinsten zum größten Wert geordnet. Der Umsatz im Januar fiel etwas höher aus und wurde daher mit 9,1 % (mit der Zahl 2 von 12) klassifiziert. Da im November der höchste Umsatz in 2022 erzielt wurde, erhielt er die 100 %-Rangstufe (oder die Zahl 12 von 12).

### Absteigend vs. aufsteigend

In der aufsteigenden Reihenfolge werden die Werte vom niedrigsten zum höchsten aufgeführt. In der absteigenden Reihenfolge werden die Werte vom höchsten zum niedrigsten aufgeführt.

## Berechnung "Rang"

Für jede Markierung in der Ansicht berechnet eine Tabellenberechnung vom Typ Rang einen Rang für jeden Wert in einer Partition.

#### Beispiel

Schauen Sie sich diese Texttabelle an. Sie zeigt die monatlichen Gesamtumsätze einer großen Handelskette über einen Zeitraum von vier Jahren an.

![Eine Tabelle mit Umsatzzahlen nach Monat und Quartal von 2022 bis 2024.](/tableau/current/de-de/public/desktop/de-de/Img/calcs_table_types1.png)

Verwenden Sie eine Tabellenberechnung vom Typ „Rang“, um eine Rangfolge für die einzelnen Monate eines Jahres zu berechnen.

![table\_calculations\_rank1.png](/tableau/current/de-de/public/desktop/de-de/Img/table_calculations_rank1.png)

Da die höchsten Umsätze von 2022 im September erzielt wurden, liegt dieser Monat auf Platz 1. Der Rang wird in absteigender Reihenfolge (d. h.vom höchsten zum niedrigsten Wert) sortiert. Da im Februar des Jahres 2022 der geringste Umsatz erzielt wurde, liegt er auf Platz 12.

### Absteigend vs. aufsteigend

In der aufsteigenden Reihenfolge werden die Werte vom niedrigsten zum höchsten aufgeführt. In der absteigenden Reihenfolge werden die Werte vom höchsten zum niedrigsten aufgeführt. Bei einer Tabellenberechnung vom Typ "Rang" lautet der Standardwert Absteigend.

### Rangtyp

Ein Problem bei Berechnungen vom Typ Rang besteht darin, dass mehr als eine Markierung mit demselben Wert vorhanden sein kann. Was würde zum Beispiel passieren, wenn "Tische" in der Region "Central" und "Geräte" in der Region "Süd" genau den gleichen Umsatz von 36.729 US-Dollar aufweisen? In Tableau können Sie angeben, wie derartige Fälle verarbeitet werden sollen, indem Sie ein zusätzliches Feld im Dialogfeld „Tabellenberechnung“ verwenden, wenn Sie Berechnungstyp auf Rang festlegen.

Die Auswahlmöglichkeiten sind nachfolgend aufgeführt. Die Zahlenfolge zeigt, wie jede Option die Rangfolge eines hypothetischen Satzes von vier Werten wiedergeben würde, wobei zwei der Werte identisch sind:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 40%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 60%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Option</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Ergebnis</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wettbewerb (1, 2, 2, 4)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Identischen Werten wird ein identischer Rang zugewiesen. Der höchste Wert wird auf Rang&nbsp;1 festgelegt, und die nächsten zwei identischen Werte liegen beide auf Rang&nbsp;2. Der letzte Wert wird auf Rang&nbsp;4 festgelegt.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Geänderter Wettbewerb (1, 3, 3, 4)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Identischen Werten wird ein identischer Rang zugewiesen. Der höchste Wert wird auf Rang&nbsp;1 festgelegt, und die nächsten zwei identischen Werte liegen beide auf Rang&nbsp;3. Der letzte Wert wird auf Rang&nbsp;4 festgelegt.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dicht (1, 2, 2, 3)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Identischen Werten wird ein identischer Rang zugewiesen. Der nächste Wert nach den doppelten Werten wird so berechnet, als seien die doppelten Werte ein einzelner Wert.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Eindeutig (1, 2, 3, 4)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Doppelte Werte erhalten einen eindeutigen Rang entsprechend der Richtung, in der die Rangfolge berechnet wird.</td></tr></tbody></table>

## Berechnung "Laufende Summe"

Für jede Markierung in der Ansicht aggregiert eine Tabellenberechnung vom Typ Laufender Gesamtwert die Werte kumulativ in einer Partition. Dies kann auf die folgenden Weisen erfolgen: durch Summieren von Werten, durch Bilden von Durchschnittswerten oder durch Ersetzen aller Werte mit entweder dem niedrigsten oder dem höchsten Ist-Wert.

### Beispiel zum Mitmachen

Schauen Sie sich diese Texttabelle an. Sie zeigt die monatlichen Gesamtumsätze einer großen Handelskette über einen Zeitraum von vier Jahren an.

![Eine Tabelle mit Umsatzzahlen nach Monat und Quartal von 2022 bis 2024.](/tableau/current/de-de/public/desktop/de-de/Img/calcs_table_types1.png)

Sie möchten einen laufenden Gesamtwert der Umsätze für jedes Jahr sehen, sodass die Umsätze jedes Monats zu den Umsätzen aus allen vorherigen Monaten hinzugefügt werden.

### Erstellen der Basisansicht

1. Stellen Sie eine Verbindung zu der Datenquelle Beispiel ‒ Superstore her.
2. Klicken Sie auf das Feld Bestelldatum im Datenbereich, und ziehen Sie es in den Spalten-Container.
    
    Die standardmäßige Datumsebene lautet "YEAR(Bestelldatum)".
3. Klicken Sie auf und ziehen Sie erneut Bestelldatum, und legen Sie es dieses Mal im Container "Zeilen" ab.
4. Klicken Sie auf die rechte Seite des Felds, um das Kontextmenü zu öffnen. Wählen Sie dann Quartal aus.
    
    ![Das Kontextmenü eines Datumsfeldes, in dem der Datumsteil „Diskretes Quartal“ angezeigt wird](/tableau/current/de-de/public/desktop/de-de/Img/table_calculations_base2.png)
    
    Es werden zwei Optionen mit dem Namen Quartal angezeigt. Wählen Sie die erste Option aus.
    
    Das Feld lautet nun QUARTER(Bestelldatum).
    
    **Hinweis**: Wenn Sie die Ansicht online erstellen, sieht das Menü ein wenig anders aus.
5. Klicken Sie ein drittes Mal auf Bestelldatum, ziehen Sie es in den Zeilen-Container, und legen Sie es rechts neben QUARTER(Bestelldatum) ab.
6. Klicken Sie auf die rechte Seite des Feldes, um das Kontextmenü zu öffnen. Wählen Sie Monat aus (wählen Sie dabei wieder die erste der beiden Optionen namens Monat aus). Das Feld heißt nun MONTH(Bestelldatum).
7. Ziehen Sie Umsatz aus dem Datenbereich, und legen Sie es auf „Text“ auf der Markierungskarte ab.

Sie haben nun die Basisansicht, in der Umsätze über einen vierjährigen Zeitraum nach Monat, Quartal und Jahr angezeigt werden.

### Hinzufügen einer Tabellenberechnung vom Typ "Laufende Summe" zur Grundansicht

1. Klicken Sie auf das Feld SUM(Umsatz) auf der Markierungskarte, und wählen Sie dann Tabellenberechnung hinzufügen... aus.
2. Wählen Sie im Dialogfeld „Tabellenberechnung“ die Option Laufender Gesamtwert als den Berechnungstyp aus.
3. Wählen Sie Tabelle (vertikal) aus der Liste Berechnen per aus.
    
    Die Hervorhebung in der Ansicht zeigt, wie dieser Wert vom Typ Berechnen per den Umfang der Berechnung in der Ansicht festlegt:
    
    ![Eine Tabelle mit monatlichen Bestellsummen, wobei die Spalte für ein Jahr hervorgehoben ist](/tableau/current/de-de/public/desktop/de-de/Img/table_calculations_running1.png)
    
    Beim Vergleichen der Werte in der ursprünglichen Textansicht mit den Werten in dieser Ansicht wird gezeigt, dass das Ergebnis richtig ist. Die monatlichen Werte steigen stetig an. Der Wert vom Dezember (494.040) ist derselbe Wert, den Sie sehen, wenn Sie Spaltengesamtsummen anzeigen (wenn Sie im Menü „Analyse“ die Option Gesamtwerte > Spaltengesamtsummen anzeigen auswählen).
4. Klicken Sie in der oberen rechten Ecke des Dialogfelds "Tabellenberechnungen" auf das X, um es zu schließen.

### Der laufende Gesamtwert kann eine andere Aggregation sein

Bei einer Tabellenberechnung vom Typ Laufender Gesamtwert kann Tableau Werte kumulativ aktualisieren, mit anderen Aggregationen als „Summe“. Wählen Sie eine der Optionen in der Dropdown-Liste aus, die sich direkt unter dem Feld Berechnungstyp befindet:

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">Aggregation</span></td><td><span class="uicontrol">Bedeutung</span></td></tr><tr><td>Summe</td><td>Jeder Wert wird zum vorherigen Wert hinzugefügt.</td></tr><tr><td>Mittelwert</td><td>Die laufende Gesamtsumme bildet den Mittelwert der aktuellen und aller vorherigen Werte.</td></tr><tr><td>Minimum</td><td>Alle Werte werden durch den niedrigsten Wert in der ursprünglichen Partition ersetzt.</td></tr><tr><td>Maximum</td><td>Alle Werte werden durch den höchsten Wert in der ursprünglichen Partition ersetzt.</td></tr></tbody></table>

### Option "Neustart alle"

Die Option Neustart alle ist nur verfügbar, wenn Sie Bestimmte Dimensionen im Dialogfeld "Tabellenberechnungen" auswählen und wenn mehr als eine Dimension im Feld direkt unter den Optionen Berechnen per ausgewählt ist, d. h., wenn mehr als eine Dimension als ein Adressierungsfeld definiert ist.

![Der Abschnitt „Berechnen mit“ eines Tabellenberechnungsfensters mit ausgewählten spezifischen Dimensionen](/tableau/current/de-de/public/desktop/de-de/Img/table_calculations_restartingevery.png)

Die Option „Neustart alle“ ist nicht verfügbar, wenn Sie eine Tabellenberechnung mit einer anderen Option vom Typ Berechnen mit definieren.

Mithilfe dieser Einstellung können Sie in Abhängigkeit einer bestimmten Dimension einen Umbruch (d. h. Neustart der Berechnung) in der Ansicht festlegen.

#### Die Option "Neustart alle" kann in den folgenden Situationen hilfreich sein:

- Wenn Sie bei Datumsangaben oder anderen Hierarchien jeden Monat neu starten, partitioniert Tableau automatisch, wenn Sie "Jahr" oder "Quartal" hinzufügen.
- Bei Nicht-Hierarchien wirkt sich Neustart alle auf die Sortierung aus. Wenn Sie unter Produkte eine Adresse hinzufügen und nach Staat partitionieren möchten, die Produkte jedoch innerhalb der einzelnen Staaten nach SUMME (Umsatz) sortiert werden sollen, müssen Sie unter "Bestimmte Dimensionen" als Adressfeld Staaten hinzufügen, dann jedoch jeden Staat neu starten. Andernfalls würde die Sortierung nach SUMME (Umsatz) anhand der Umsätze des Produkts in allen Staaten durchgeführt.

Beispiel: Wenn Sie das Ergebnis der Berechnung vom Typ Laufender Gesamtwert nehmen, können Sie sehen, wie sich Neustart alle auswirkt, indem Sie wie folgt vorgehen:

1. Klicken Sie auf das Feld SUM(Umsatz) auf der Karte Markierungskarte, und wählen Sie dann Tabellenberechnung bearbeiten aus.
2. Wählen Sie im Dialogfeld „Tabellenberechnung“ die Option Bestimmte Dimensionen aus.
    
    Beachten Sie, dass im Listenfeld der Dimensionen nun zwei Dimensionen aktiviert sind: Quartal von Bestelldatum und Monat von Bestelldatum. Hierbei handelt es sich um die Adressierungsfelder. Da mehr als ein Feld für die Adressierung verwendet wird, steht "Neustart alle" nun zur Verfügung.
    
    In der Dropdown-Liste **Neustart alle** stehen die folgenden Auswahlmöglichkeiten zur Verfügung:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Keine</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gibt an, dass die Berechnung auf der Ebene mit der größten Genauigkeit ausgeführt werden sollte. Dies ist die Standardoption. Diese Option ändert nicht die Ansicht.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Quartal von Bestelldatum</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Gibt an, dass die Berechnung auf Quartalsebene ausgeführt werden sollte.</td></tr></tbody></table>
3. Wenn Sie „Quartal von Bestelldatum“ auswählen, wird die Ansicht so aktualisiert, dass sie die Auswirkungen dieser Änderung anzeigt:
    
    ![Eine Texttabelle, bei der der Schnittpunkt einer Zeile und einer Spalte hervorgehoben ist](/tableau/current/de-de/public/desktop/de-de/Img/table_calculations_running2.png)
    
    Die Berechnung wird nun nach jedem Quartal neu gestartet. Wenn Sie außerhalb des Dialogfelds "Tabellenberechnungen" klicken (um die Hervorhebung zu verwerfen), sehen Sie dies deutlicher.
4. Klicken Sie in der oberen rechten Ecke des Dialogfelds "Tabellenberechnungen" auf das X, um es zu schließen.

### Sekundäre Berechnung hinzufügen

Mit den Tabellenberechnungen Laufender Gesamtwert und Gleitende Berechnung können Werte zweifach umgewandelt werden, um die gewünschten Ergebnisse abzurufen, d. h., dass zusätzlich zur primären Tabellenberechnung eine sekundäre Tabellenberechnung hinzugefügt wird. Beispielsweise könnten Sie zum Berechnen der laufenden Summe in jedem einzelnen Jahr für die Umsätze pro Monat eine anfängliche Tabellenberechnung und dann eine sekundäre Kalkulation hinzufügen, um die prozentuale Differenz von Jahr zu Jahr für jeden Monat von einem Jahr zum nächsten zu berechnen.

Fügen Sie hierzu zunächst die primäre Tabellenberechnung hinzu, wie oben gezeigt. Setzen Sie den Vorgang dann wie folgt fort:

1. Klicken Sie auf das Feld SUMME(Umsatz) auf der Karte "Markierungen", und wählen Sie dann Tabellenberechnung bearbeiten aus.
2. Klicken Sie im Dialogfeld "Tabellenberechnung" auf Sekundäre Berechnung hinzufügen.
3. Wählen Sie im zweiten Bereich als Sekundärer Berechnungstyp die Option Differenz in Prozent zu aus.
4. Die Auswahl bei Berechnen per brauchen Sie nicht zu ändern – Tabelle (horizontal) ist die richtige Option.
    
    ![Ein Tabellenberechnungsfenster, in dem Sie Berechnungen anpassen können.](/tableau/current/de-de/public/desktop/de-de/Img/table_calculations_running3.png)
5. Klicken Sie in der oberen rechten Ecke auf das X, um das Dialogfeld "Tabellenberechnung" auszublenden.
    
    Ihre Ansicht zeigt nun das Benötigte an: eine prozentuale Differenz einer laufenden Gesamtsumme von Jahr zu Jahr:
    
    ![Eine Tabelle, die die Bestellmengen nach Monat und Jahr anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/table_calculations_running4.png)
    
    ## Siehe auch
    
    [Erstellen einer Tabellenberechnung](https://help.tableau.com/current/public/desktop/de-de/calculations_tablecalculations.htm#Create)
    
    [Grundlagen: Adressierung und Partitionierung](https://help.tableau.com/current/public/desktop/de-de/calculations_tablecalculations.htm#Basics)