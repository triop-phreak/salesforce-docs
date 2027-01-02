---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6fc012bb67f9f6edca94d3badf1154b7e07c8815870112403f13f5e5ba392df
title: Erstellen eines einfachen berechneten Felds
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/public/desktop/calculations_calculatedfields_formulas.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/de-de/calculations_calculatedfields_formulas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4b605afedceb5a3be3408447a732d3a4c5a6a45f21db342732e845a76fe7f40
description: Create a simple calculated field, such as Profit Ratio, using a formula from existing fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen eines einfachen berechneten Felds

Manchmal fehlt in Ihrer Datenquelle ein Feld (oder eine Spalte), das (bzw. die) Sie für Ihre Analyse benötigen. Ihre Datenquelle enthält beispielsweise möglicherweise Felder mit Werten für "Sales" und "Profit", aber nicht für "Profit Ratio". In diesem Fall können Sie mit den Daten aus den Feldern "Sales" und "Profit" ein berechnetes Feld für "Profit Ratio" erstellen.

In diesem Thema wird anhand eines Beispiels das Erstellen eines einfachen berechneten Felds beschrieben.

## Schritt 1: Erstellen des berechneten Felds

1. Wählen Sie in einem Arbeitsblatt in Tableau Analyse > Berechnetes Feld erstellen aus.
2. Benennen Sie das berechnete Feld im Berechnungs-Editor, der geöffnet wird. In diesem Beispiel heißt das berechnete Feld "**Profit Ratio**".

## Schritt 2: Eingeben einer Formel

1. Geben Sie im Berechnungseditor die folgende Formel ein:
    
    SUM(\[Profit\])/SUM(\[Sales\])
    
    In Formeln wird eine Kombination aus Funktionen, Feldern und Operatoren verwendet. Weitere Informationen über das Erstellen von Formeln in Tableau finden Sie unter [Verfassen von Berechnungen in Tableau](https://help.tableau.com/v0.0/public/desktop/de-de/functions_operators.htm) und [Funktionen in Tableau](https://help.tableau.com/v0.0/public/desktop/de-de/functions.htm).
2. Klicken Sie auf **OK**, wenn Sie fertig sind. Das neue berechnete Feld wird dem Datenbereich mit einem = vor dem Datentypsymbol hinzugefügt, um anzuzeigen, dass es sich um ein berechnetes Feld handelt.

Sie können das berechnete Feld nun in der Ansicht verwenden.

## Kontrollieren Sie Ihre Arbeit! So wird ein einfaches berechnetes Feld erstellt:

## Siehe auch

[Erste Schritte zu Berechnungen in Tableau](https://help.tableau.com/v0.0/public/desktop/de-de/calculations_calculatedfields_create.htm)

[Verfassen von Berechnungen in Tableau](https://help.tableau.com/v0.0/public/desktop/de-de/functions_operators.htm)

[Funktionen in Tableau](https://help.tableau.com/v0.0/public/desktop/de-de/functions.htm)

[Erstellen von Detailgenauigkeitsausdrücken in Tableau](https://help.tableau.com/v0.0/public/desktop/de-de/calculations_calculatedfields_lod.htm)

[Umwandeln von Werten mit Tabellenberechnungen](https://help.tableau.com/v0.0/public/desktop/de-de/calculations_tablecalculations.htm)