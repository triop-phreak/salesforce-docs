---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e27a77132d5b50cb3053dbf8eb481191b4c42e6feda2b6cac7fdfcb738ebdec6
title: Visualisieren von wichtigen Fortschrittsindikatoren
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/kpi.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/kpi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14a9d135d2fd2ca06ab5b61e3e0c2e3dd5b6af1285d36006e762df858e7ff130
description: Create a view that visualizes Key Progress Indicators using threshold calculations and shapes.
products:
  - Tableau Desktop
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Visualisieren von wichtigen Fortschrittsindikatoren

In diesem Artikel wird das Erstellen einer Ansicht gezeigt, die wichtige Fortschrittsindikatoren (Key Progress Indicators, KPIs) zeigt. Eine Leistungskennzahl ist ein messbarer Wert, der zeigt, wie effektiv ein Unternehmen wichtige Geschäftsziele erreicht. Auf einem hohen Niveau müssen Sie für die Vorgehensweise Folgendes durchführen:

1. Erstellen Sie eine Ansicht, die das Feld oder die Felder (Kennzahlen) enthält, das bzw. die Sie bewerten möchten.
2. Erstellen Sie ein berechnetes Feld, das den Schwellenwert bestimmt, der Erfolg von Versagen abgrenzt.
3. Aktualisieren Sie die Ansicht zum Verwenden von KPI-spezifischen Formmarkierungen, um anzuzeigen, welche Werte über und welche unter dem Schwellenwert liegen.

Das Szenario verwendet die durch Tableau Desktop bereitgestellte Datenquelle Beispiel ‒ Superstore, um zu zeigen, wie eine KPI-Ansicht erstellt wird, die ein grünes Häkchen für Umsatzzahlen über 25.000 $ und ein rotes X für Umsatzzahlen unter 25.000 $ anzeigt.

## Erstellen einer das zu bewertende Feld enthaltenden Ansicht

In diesem Fall ist dieses Feld Umsatz.

1. Stellen Sie eine Verbindung zur Datenquelle Beispiel ‒ Superstore her.
2. Ziehen Sie Unterkategorie im Datenbereich zu Zeilen und Region zu Spalten.
3. Ziehen Sie den Wert Umsatz aus dem Datenbereich in den Bereich Text auf der Karte "Markierungen".

## Erstellen eines berechneten Felds, das den Schwellenwert bestimmt, der Erfolg von Versagen abgrenzt

1. Wählen Sie Berechnetes Feld erstellen im Menü Analyse aus, um den Berechnungs-Editor zu öffnen. Benennen Sie den Berechnungs-KPI, und geben oder fügen Sie die folgenden Informationen im Formelbereich ein:
    
    `IF SUM ([Sales]) > 25000 THEN "Above Benchmark" ELSE "Below Benchmark" END`
2. Klicken Sie auf OK.

## Aktualisieren der Ansicht für die Verwendung von KPI-spezifischen Formmarkierungen

1. Wählen Sie auf der Karte "Markierungen" die Option "Form" aus der Dropdown-Liste der Ansichten aus:
    
    ![Aus der Dropdown-Liste „Anzeigen“ auf der Markierungskarte ausgewählte Form.](/tableau/current/de-de/public/desktop/de-de/Img/kpi1.png)
2. Ziehen Sie das Feld KPI aus dem Bereich Kennzahlen des Bereichs Daten zu Form auf der Karte "Markierungen".
3. Klicken Sie auf Form auf der Karte "Markierungen", um das Dialogfeld Form bearbeiten zu öffnen.
    
    Weitere Informationen über Formen finden Sie unter [Ändern des Markierungstyps in der Ansicht](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_marktypes.htm).
4. Wählen Sie in der Dropdown-Liste Formpalette auswählen den Eintrag KPI aus.
    
    Nun sind Sie bereit, spezifische Werte für das KPI-Feld mit spezifischen Formen zu verknüpfen.
5. Klicken Sie unter Datenelement auswählen auf Über Benchmark, und klicken Sie dann auf das grüne Häkchen in der Palette.
6. Klicken Sie unter Datenelement auswählen auf Unter Benchmark, und klicken Sie dann auf das rote X in der Palette.
    
    Das Dialogfeld "Form bearbeiten" sollte nun wie folgt aussehen:
    
    ![Dialogfeld „Form bearbeiten“ mit Optionen zum Konfigurieren der Form des ausgewählten KPI.](/tableau/current/de-de/public/desktop/de-de/Img/kpi2.png)
7. Klicken Sie auf OK, um das Dialogfeld "Form bearbeiten" zu schließen.
    
    Die Formen in der Ansicht zeigen die richtigen Indikatoren. Nun müssen Sie nur die Umsatzzahlen ausblenden.
8. Ziehen Sie SUM(Sales) auf der Karte "Markierungen" zu Details.
    
    ![Die Dimension „Summe des Umsatzes“ wird im Abschnitt „Details“ der Markierungskarte abgelegt.](/tableau/current/de-de/public/desktop/de-de/Img/kpi3.png)

Ihnen steht nun eine fertiggestellte Ansicht zur Verfügung, die zeigt, wie sich die Leistung der einzelnen Produkte (Unterkategorien) in allen vier Regionen darstellt:

![Eine Visualisierung, die die Leistung mehrerer Produktunterkategorien in vier Regionen zeigt.](/tableau/current/de-de/public/desktop/de-de/Img/kpi4.png)

Die Ansicht mag an sich nicht schrecklich aufregend sein. Sie würde jedoch eine ansprechende Ergänzung zu einem Dashboard darstellen, das andere Leistungsmetriken zeigt.