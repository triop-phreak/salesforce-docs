---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d135a067c6b28fc6cede9f00fa6749531c02998a2d5b47216cccaf58f8fe595
title: Anzeigen oder Ausblenden von fehlenden Werten oder leeren Zeilen und Spalten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/missing_values.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/missing_values.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f691b0ae9b81c1a79abb890c1c0379ab6815ba71cca87393a6edab29ca15b9ab
description: Show or hide missing values, empty rows, and empty columns in a view.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Anzeigen oder Ausblenden von fehlenden Werten oder leeren Zeilen und Spalten

Beim Arbeiten mit Datumsangaben oder numerischen Partitionen werden in Tableau nur die Werte angezeigt, die in Ihren Daten vorhanden sind.Wenn Ihre Daten nicht den vollständigen Wertebereich enthalten, werden die fehlenden Werte nicht angezeigt.

Betrachten Sie den folgenden Datensatz.Er enthält eine Spalte für **Monat** und eine Spalte für **Größe**.Es gibt Zeilen für Januar bis Mai und September bis Dezember. Dagegen sind für Juni, Juli und August keine Daten erfasst.Wenn Sie in Tableau ein Liniendiagramm erstellen, werden die fehlenden Monate nicht dargestellt.Sie können die fehlenden Monate optional anzeigen, um deutlich zu machen, dass in diesem Zeitraum keine Daten aufgezeichnet wurden.

![](/tableau/current/de-de/public/desktop/de-de/Img/missing_values_0.png "ein kleiner Datensatz ohne Zeilen für Juni, Juli oder August")

## Fehlende Werte aus einem bekannten Bereich anzeigen

Tableau kann aus diesem Beispieldatensatz die fehlenden Monate Juni, Juli und August ableiten, da ein klar definierter möglicher Bereich, beispielsweise für Datumsangaben oder numerische Behälter, vorhanden ist.Wenn Ihre Daten Montag, Dienstag, Mittwoch, Samstag und Sonntag enthalten, kann Tableau die fehlenden Werte als Donnerstag und Freitag eintragen.Wenn Ihr Datensatz jedoch aus einer Liste von Farben wie Blaugrün, Grün, Blau und Gelb besteht, kann Tableau die fehlenden Werte nicht ableiten, da es keine eindeutige Möglichkeit gibt, die restlichen Werte zu ermitteln.

Wenn Sie die Option Fehlende Werte anzeigen nicht sehen, erfüllen Ihre Daten nicht die nötigen Bedingungen, damit Tableau die fehlenden Werte ermitteln kann.

### Fehlende Werte umschalten

Standardmäßig werden fehlende Kopfzeilenwerte in einem Datumsbereich oder numerischen Partitionen nicht angezeigt.Die X-Achse reicht in diesem Beispiel von Mai bis September.

![Ein Liniendiagramm, das Verkaufsdaten von Januar bis Dezember anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/missing_values1.png)

Sie können die fehlenden Kopfzeilenwerte anzeigen, um auf unvollständige Daten hinzuweisen.

- Klicken Sie dazu in einem Bereich mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf die Datums- oder Partitionskopfzeilen, und wählen Sie Fehlende Werte anzeigen aus.

![Ein Menü mit der Option fehlende Werte anzuzeigen.](/tableau/current/de-de/public/desktop/de-de/Img/missing_values3.png)

Die X-Achse in diesem Beispiel wird aktualisiert und enthält jetzt Überschriften für Juni, Juli und August.

![Ein Liniendiagramm, das die Umsatzentwicklung über einen Zeitraum von 12 Monaten veranschaulicht, mit fehlenden Werten in der Mitte.](/tableau/current/de-de/public/desktop/de-de/Img/missing_values2.png)

Um zum Standardverhalten zurückzukehren, können Sie „Fehlende Werte anzeigen“ wieder deaktivieren.

- Klicken Sie dazu mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf Datums- oder Partitionskopfzeilen, und wählen Sie Fehlende Werte anzeigen ab.

## Null vs. Fehlend

Es gibt einen Unterschied zwischen fehlenden Kopfzeilenwerten und Null-Daten.Im Beispiel der fehlenden Monate fehlen Juni, Juli und August als ganze Zeilen im Datensatz völlig.März ist dagegen als Zeile in den Daten vorhanden, aber der Wert für die Spalte „Größe“ für März ist leer.Dies ist ein so genannter Nullwert.

![](/tableau/current/de-de/public/desktop/de-de/Img/missing_vs_null.png "ein kleiner Datensatz mit einer leeren Zelle für Februar und überhaupt keinen Zeilen für Juni, Juli oder August")

In einer Visualisierung gibt es einen Nullindikator nur für Nullen, aber nicht für Lücken aufgrund fehlender Kopfzeilenwerte.

![](/tableau/current/de-de/public/desktop/de-de/Img/missing_vs_null_2.png "Ein Liniendiagramm mit Lücken aufgrund von Nullwerten und fehlenden Werten")

Sie können Nullwerte mithilfe der Funktion ZN() durch ein berechnetes Feld ersetzen.ZN ersetzt Nullen (aber nicht fehlende Kopfzeilenwerte) durch Nullen.Die Größe für März ist null, also würde `ZN(Size)` für März eine Null eintragen.Es gibt aber überhaupt keine Zeilen für Juni, Juli oder August ZN würde für diese Monate weder Zeilen erstellen noch Nullen hinzufügen, da sie völlig fehlen, anstatt null zu sein.

![](/tableau/current/de-de/public/desktop/de-de/Img/missing_vs_null_3.png "zwei Balkendiagramme mit fehlenden Informationen für mehrere Monate.Einer hat außerdem eine Null, der andere hat eine 0")

Sehen [Zahlenfunktionen](https://help.tableau.com/current/public/desktop/de-de/functions_functions_number.htm) für Details zur ZN-Funktion oder [Formatieren von Nullwerten](https://help.tableau.com/current/public/desktop/de-de/formatting_specific_numbers.htm#Format_null_values) für weitere Informationen zum Umgang mit Nullen.

**Hinweis**: Sie können auch Berechnungen für fehlende Werte durchführen, die in der Ansicht angezeigt werden.Öffnen Sie dazu oben das Menü Analyse, und wählen Sie dann Eigenschaften aus fehlenden Werten ableiten aus.Ein Beispiel hierzu finden Sie unter [Prädiktive Modellierung mit generierten Markierungen](https://help.tableau.com/current/public/desktop/de-de/predictions_generated_marks.htm).

## Einblenden und Ausblenden von leeren Zeilen und Spalten

Nur in Tableau Desktop verfügbar.

Beim Arbeiten mit Feldern, die keine Datumsangaben oder numerische Partitionen enthalten, werden die fehlenden Werte von Tableau standardmäßig ausgeblendet.

Stellen Sie sich beispielsweise vor, Sie schauen sich Studentenclubs und die Studenten an, die diesen Clubs angehören.Wenn es einen Studenten gibt, der keinem Club angehört, wird der Name dieses Studenten in einer Nur-Dimensions-Visualisierung von Student und Club nicht angezeigt.Sie können die leeren Zeilen anzeigen, indem Sie Analyse > Tabellenlayout \> Leere Zeilen einblenden auswählen.

<table class="table--plain"><colgroup><col style="width: 50%;"><col><col></colgroup><tbody><tr><td><p><b>Leere Zeilen ausgeblendet (Standard)</b></p><p>Jay ist in keinem Club, also gibt es für den Studenten Jay keine Zeile.Jede Zeile hat ein Platzhalterzeichen (Abc).</p></td><td><p><b>Leere Zeilen eingeblendet</b></p><p>Jay ist in keinem Club, aber es werden leere Zeilen angezeigt, sodass es für Jay eine Zeile ohne Platzhaltermarkierung (Abc) gibt.</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/missing_values5.png" alt="Ein horizontales Balkendiagramm der Gesamtarbeitsstunden von drei Mitarbeitern."></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/missing_values4.png" alt="Ein horizontales Balkendiagramm der Gesamtarbeitsstunden von vier Mitarbeitern."></td></tr></tbody></table>

Leere Spalten können Sie auf die gleiche Weise anzeigen. Wählen Sie dazu Analyse > Tabellenlayout \> Leere Spalten einblenden aus.

**Hinweis**: Wenn Sie mit Beziehungen mit mehreren Fakten in Datenquellen mit mehreren Basistabellen arbeiten, kann es eine komplexere Logik geben, die bestimmt, wann Nullen in leeren Zeilen angezeigt werden.Weitere Informationen finden Sie unter [Über Datenmodelle mit Multi-Fakten-Beziehungen](https://help.tableau.com/current/public/desktop/de-de/datasource_mfr_multiple_base_tables.htm).