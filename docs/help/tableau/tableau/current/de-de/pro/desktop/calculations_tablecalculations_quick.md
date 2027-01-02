---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b18bda8a83b033efe5de3321599cc64b21194f34d7577010023c110b09c40ae
title: Schnelle Tabellenberechnungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/calculations_tablecalculations_quick.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/calculations_tablecalculations_quick.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f762adc59c984464531edb4d27e9a8b42382d4b72348a1d0c26bbbf5c0c08098
description: Apply quick table calculations to a visualization using common default settings.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Schnelle Tabellenberechnungen

Mithilfe der schnellen Tabellenberechnungen können Sie unter Verwendung der am häufigsten für diesen Berechnungstyp verwendeten Einstellungen eine allgemeine Tabellenberechnung auf Ihre Visualisierung anwenden. In diesem Artikel erfahren Sie anhand eines Beispiels, wie Sie eine schnelle Tabellenberechnung auf eine Visualisierung anwenden.

Die folgenden schnellen Tabellenberechnungen können Sie in Tableau verwenden:

- Laufende Summe
- Differenz
- Differenz in Prozent
- Prozent der Gesamtsumme
- Rang
- Perzentil
- Gleitender Mittelwert
- YTD-Gesamtwert
- Gesamtwachstumsrate
- Verlaufswachstum
- YTD-Wachstum

Weitere Informationen zu einigen dieser Berechnungen finden Sie unter [Typen von Tabellenberechnungen](https://help.tableau.com/current/pro/desktop/de-de/calculations_tablecalculations_definebasic_runningtotal.htm).

## Worin unterscheidet sich eine schnelle Tabellenberechnung von einer Tabellenberechnung?

Bei schnellen Tabellenberechnungen handelt es sich um Tabellenberechnungen, die Sie auf Ihre Visualisierung in Tableau anwenden können. Sie werden mit den am häufigsten verwendeten Einstellungen für den von Ihnen ausgewählten Berechnungstyp auf die Visualisierung angewendet, sodass Sie den Vorgang mit Ihrer Analyse fortsetzen können. Bei herkömmlichen Tabellenberechnungen können Sie dieselben Einstellungen anwenden, die Anwendung erfolgt jedoch grundsätzlich manuell.

## Anwenden einer schnellen Tabellenberechnung auf die Visualisierung

Führen Sie die nachfolgenden Schritte aus, um zu erfahren, wie Sie eine schnelle Tabellenberechnung auf eine Visualisierung anwenden.

### Einrichten der Visualisierung

1. Öffnen Sie Tableau Desktop, stellen Sie eine Verbindung zur standardmäßig in Tableau enthaltenen Datenquelle **Beispiel – Superstore** her und navigieren Sie zu einem neuen Arbeitsblatt.
2. Ziehen Sie das Feld Bestelldatum aus dem Bereich **Daten** in den Spalten\-Container.
3. Ziehen Sie das Feld Staat in den Zeilen\-Container.
4. Ziehen Sie das Feld Umsatz zu Text auf der Karte "Markierungen".
5. Ziehen Sie Gewinn auf Farbe auf der Karte "Markierungen":
6. Klicken Sie auf der Karte "Markierungen" auf die Dropdown-Liste "Markierungstyp", und wählen Sie Quadrat aus.
    
    ![Dropdown-Liste "Markierungskarte".](/tableau/current/de-de/pro/desktop/de-de/Img/quicktablecalc1.png)

Die aktualisierte Visualisierung sieht folgendermaßen aus:

![Eine Heatmap mit Vertriebsdaten nach Bundesland und Jahr.](/tableau/current/de-de/pro/desktop/de-de/Img/quicktablecalc2.png)

### Anwenden der schnellen Tabellenberechnung

1. Klicken Sie auf der Karte "Markierungen" mit der rechten Maustaste auf SUM(Gewinn), und wählen Sie Summe > Gleitender Mittelwert aus.
    
    **Hinweis**: Sie können schnelle Tabellenberechnungen nur auf Kennzahlen in der Ansicht anwenden.
    
    Ein Deltasymbol (Dreieck) erscheint in dem Feld, um anzuzeigen, dass eine schnelle Tabellenberechnung auf dieses Feld angewendet wird. Die Farben in der Visualisierung werden aktualisiert, um den gleitenden Mittelwert des Gewinns über die Jahre anzuzeigen.

![Schnelle Tabellenberechnung.](/tableau/current/de-de/pro/desktop/de-de/Img/quicktablecalc3.gif)

### (Optional) Anpassen der schnellen Tabellenberechnung

1. Klicken Sie auf der Karte "Markierungen" mit der rechten Maustaste auf SUM(Gewinn), und wählen Sie Tabellenberechnung bearbeiten aus.
2. Im daraufhin geöffneten Dialogfeld können Sie die folgenden Optionen konfigurieren:

- den Berechnungstyp
- die Art, wie die Werte aggregiert werden
- wie die Berechnung erfolgt (wie die Berechnung adressiert und partitioniert wird)

Weitere Informationen zu diesen Optionen finden Sie unter [Typen von Tabellenberechnungen](https://help.tableau.com/current/pro/desktop/de-de/calculations_tablecalculations_definebasic_runningtotal.htm) und [Grundlagen: Adressierung und Partitionierung](https://help.tableau.com/current/pro/desktop/de-de/calculations_tablecalculations.htm#Basics).

Die Visualisierung wird aktualisiert, sobald Sie Änderungen an der Berechnung vornehmen. Hervorhebungen und Nummerierungen werden verwendet, um aufzuzeigen, wie die Berechnung durchgeführt wird. Im folgenden Bild wird die Berechnung beispielsweise tabellenübergreifend für jeden Bundesstaat durchgeführt.

![Dialogfeld „Tabellenberechnung“.](/tableau/current/de-de/pro/desktop/de-de/Img/quicktablecalc4.png)

Wenn diese Einstellung geändert wird, werden auch die Visualisierung und Hervorhebung aktualisiert, um die Änderung widerzuspiegeln.

![Dialogfeld „Tabellenberechnung“.](/tableau/current/de-de/pro/desktop/de-de/Img/quicktablecalc5.png)

## Siehe auch

[Grundlegendes zu Berechnungen: Tabellenberechnungen](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_understand_types.htm#Table)

[Umwandeln von Werten mit Tabellenberechnungen](https://help.tableau.com/current/pro/desktop/de-de/calculations_tablecalculations.htm)

[Anpassen von Tabellenberechnungen](https://help.tableau.com/current/pro/desktop/de-de/calculations_tablecalculations_custom.htm)