---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b260a685e9f04c7df706545df23b56b24ea6514ad1e2015a6627c93122a318a1
title: Formatieren von Feldern und Feldbeschriftungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/formatting_specific_fields.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/formatting_specific_fields.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec3f669c7271d6c3ba5027ee17ec798106aabf55845ff7fda2849d9720e601a0
description: Format a specific field or field label scoped to where it appears in a view.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Formatieren von Feldern und Feldbeschriftungen

Sie können ein bestimmtes Feld in einer Ansicht sowie einzelne Feldbeschriftungen formatieren. Wenn die Formatierung auf diese Weise erfolgt, werden Ihre Formatierungsänderungen nur auf eine einzelne Beschriftung oder dort, wo das Feld in der Ansicht angezeigt wird, angewendet.

## Formatieren eines Feldes

In der Ansicht unten wurde das Feld Monat(Bestelldatum) z. B. so formatiert, dass die Kopfzeilen die Schriftart Tableau Semibold in Blau verwenden. Beachten Sie, dass sich dies nicht auf die Kopfzeilenwerte entlang der Achse "Profit" auswirkt.

![Farbauswahlmenü mit einer für ein Feld ausgewählten blauen Farboption.](/tableau/current/de-de/public/desktop/de-de/Img/field1.png)

**So formatieren Sie ein bestimmtes Feld:**

1. Klicken Sie mit der rechten Maustaste (bzw. bei gedrückter Ctrl-Taste bei einem Mac-Computer) auf das Feld, und wählen Sie Formatieren aus.
    
    ![Ein Dropdown-Menü mit Optionen zum Formatieren eines Felds im Zeilen-Container.](/tableau/current/de-de/public/desktop/de-de/Img/field2.png)
    
    Der Bereich Formatieren wird geöffnet, er enthält die für das ausgewählte Feld relevanten Einstellungen.
2. Nehmen Sie Ihre Änderungen im Bereich Formatieren vor.
    
    Bei diskreten Feldern wie "Region" oder "Kundenname" können Sie Schriftart- und Ausrichtungseigenschaften für die Kopfzeilen und Bereiche angeben. Für fortlaufende Felder wie "Gewinn" oder "Umsatz" können Sie Schriftarteigenschaften für den Bereich und die Achse sowie Nummer, Format und Teilstrichfarben formatieren. Weitere Informationen über andere Achsenoptionen finden Sie im Thema über das [Bearbeiten von Achsen](https://help.tableau.com/current/public/desktop/de-de/formatting_editaxes.htm). Beim Vornehmen von Änderungen wird die Ansicht aktualisiert, damit Sie schnell erkennen können, welche Farben und Formate für Ihre Ansicht am besten geeignet sind.

## Formatieren einer Feldbeschriftung

Feldbeschriftungen sind Zeilen- und Spaltenüberschriften, die angeben, welche Datenfelder zum Erstellen einer Ansicht verwendet werden. Standardmäßig zeigt Tableau Feldbeschriftungen an, aber Sie können sie auch ausblenden. Wenn Feldbeschriftungen eingeblendet sind, werden sie in drei verschiedenen Bereichen der Ansicht angezeigt: in Zeilen, in Spalten und in der Ecke. Die Ansicht unten enthält Beispiele für die einzelnen Arten von Feldbeschriftungen.

![In einer Visualisierung sind die Feldbeschriftungen für „Kategorie“ und „Region/Bestelldatum“ hervorgehoben.](/tableau/current/de-de/public/desktop/de-de/Img/field_label1.png)

Sie können für alle Arten von Feldbeschriftungen die Schriftart, Schattierung und Ausrichtung formatieren.

**So formatieren Sie eine bestimmte Feldbeschriftung:**

1. Klicken Sie mit der rechten Maustaste (bzw. bei gedrückter Ctrl-Taste bei einem Mac-Computer) auf die Beschriftung des Felds in der Ansicht, und wählen Sie die Option Formatieren aus.
2. Geben Sie im Bereich Formatieren die Einstellungen der Schriftart-, Schattierungs- und Ausrichtungsfeldbeschriftungen an.

**Hinweis:** Wenn Sie in den Zeilen- oder Spaltencontainern über mehrere Dimensionen verfügen, werden die Feldbeschriftungen in der Tabelle nebeneinander angezeigt. Jede Feldbeschriftung ist von den anderen durch ein Schrägstrichsymbol getrennt. Geben Sie im Bereich Formatieren ein anderes Trennzeichen an.