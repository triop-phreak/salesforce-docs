---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f55a0e162488e86db3b371dcf2722be9e2932b2da9d171836831e7bc1eac3b65
title: Grundlegendes zu Berechnungen in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/calculations_calculatedfields_understand.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_understand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31e14c3b461f281fc89a3d8c2328ef186ad9d21440037077fc6a8b58e286cfa4
description: Understand why and when to use calculations to create new data in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Grundlegendes zu Berechnungen in Tableau

In dieser Reihe werden die Grundlagen für das Verstehen von Berechnungen in Tableau eingeführt. In diesem Thema erfahren Sie, warum und wann Sie Berechnungen verwenden.

## Gründe für das Verwenden von Berechnungen

Mithilfe von Berechnungen können Sie anhand von in Ihrer Datenquelle bereits vorhandenen Daten neue Daten erstellen und Berechnungen zu Ihren Daten durchführen. Dadurch können Sie komplexe Analysen durchführen und Ihrer Datenquelle Felder hinzufügen, und zwar eigenständig und spontan.

## Situationen, in denen Sie Berechnungen verwenden sollten

Wenn Sie sich mit Berechnungen in Tableau vertraut machen, müssen Sie zunächst erkennen, wann Sie tatsächlich eine benötigen. Sie können Berechnungen aus vielfältigen Gründen verwenden. Hier sind einige Beispiele:

- Zum Segmentieren von Daten
- Zum Konvertieren des Datentyps eines Felds, beispielsweise zum Konvertieren einer Zeichenfolge in ein Datum
- Zum Aggregieren von Daten
- Zum Filtern von Ergebnissen
- Zum Berechnen von Verhältnissen

Im Folgenden finden Sie einige gängige Szenarien:

- Die zu Analysezwecken benötigten Daten fehlen in Ihrer Datenquelle.
    
    Wenn in Ihrer Datenquelle beispielsweise die Felder "Sales" und "Profit" vorhanden sind, Sie aber die Kosten berechnen möchten, können Sie das Feld "Cost" _erstellen_. Dazu können Sie eine Formel verwenden, die der folgenden ähnelt.
    
    `[Sales] - [Profit]`
    
    ![Erstellen Sie mithilfe einer Formel ein Kostenfeld.](/tableau/current/de-de/pro/desktop/de-de/Img/calcs_understand_when2.gif)
- Sie möchten Werte in Ihrer Visualisierung umwandeln.
    
    Beispielsweise möchten Sie die Differenz im Gewinn von einem Jahr zu einem anderen berechnen. Sie können eine schnelle Tabellenberechnung verwenden, um die Differenz im Gewinn in der Visualisierung anzuzeigen.
    
    ![Erstellen einer schnellen Tabellenberechnung.](/tableau/current/de-de/pro/desktop/de-de/Img/calcs_understand_when3.gif)
- Sie möchten Daten schnell kategorisieren.
    
    Beispielsweise möchten Sie die Daten in Ihrer Visualisierung schnell als rentabel oder unrentabel farbig hervorheben. Sie können ein berechnetes Feld mit einer Berechnung erstellen, die der folgenden ähnelt, und sie dann zu "Farbe" auf der Karte "Markierungen" hinzufügen.
    
    `IF SUM([Profit]) > 0   THEN "Profitable"   ELSE "Nonprofitable"   END`
    
    ![Erstellen Sie ein berechnetes Feld in Tableau.](/tableau/current/de-de/pro/desktop/de-de/Img/calcs_understand_when1.gif)

  

## Andere Artikel in diesem Abschnitt