---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04c4fef20497d008d42b297324aa9e7f3926873d411b57f765600ffce548573d
title: Formatieren von Feldern und Feldbeschriftungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/formatting_specific_fields.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/formatting_specific_fields.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 421c0eb393555d81c51a8d510be14e3c72c7dd8280ad7f1d8a05f59f5b1b99ef
description: Format a specific field or field label scoped to where it appears in a view.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Formatieren von Feldern und Feldbeschriftungen

Sie können ein bestimmtes Feld in einer Ansicht sowie einzelne Feldbeschriftungen formatieren. Wenn die Formatierung auf diese Weise erfolgt, werden Ihre Formatierungsänderungen nur auf eine einzelne Beschriftung oder dort, wo das Feld in der Ansicht angezeigt wird, angewendet.

## Formatieren eines Feldes

In der Ansicht unten wurde das Feld Monat(Bestelldatum) z. B. so formatiert, dass die Kopfzeilen die Schriftart Tableau Semibold in Blau verwenden. Beachten Sie, dass sich dies nicht auf die Kopfzeilenwerte entlang der Achse "Profit" auswirkt.

![Farbauswahlmenü mit einer für ein Feld ausgewählten blauen Farboption.](/tableau/current/de-de/pro/desktop/de-de/Img/field1.png)

**So formatieren Sie ein bestimmtes Feld:**

1. Klicken Sie mit der rechten Maustaste (bzw. bei gedrückter Ctrl-Taste bei einem Mac-Computer) auf das Feld, und wählen Sie Formatieren aus.
    
    ![Ein Dropdown-Menü mit Optionen zum Formatieren eines Felds im Zeilen-Container.](/tableau/current/de-de/pro/desktop/de-de/Img/field2.png)
    
    Der Bereich Formatieren wird geöffnet, er enthält die für das ausgewählte Feld relevanten Einstellungen.
2. Nehmen Sie Ihre Änderungen im Bereich Formatieren vor.
    
    Bei diskreten Feldern wie "Region" oder "Kundenname" können Sie Schriftart- und Ausrichtungseigenschaften für die Kopfzeilen und Bereiche angeben. Für fortlaufende Felder wie "Gewinn" oder "Umsatz" können Sie Schriftarteigenschaften für den Bereich und die Achse sowie Nummer, Format und Teilstrichfarben formatieren. Weitere Informationen über andere Achsenoptionen finden Sie im Thema über das [Bearbeiten von Achsen](https://help.tableau.com/current/pro/desktop/de-de/formatting_editaxes.htm). Beim Vornehmen von Änderungen wird die Ansicht aktualisiert, damit Sie schnell erkennen können, welche Farben und Formate für Ihre Ansicht am besten geeignet sind.

## Formatieren einer Feldbeschriftung

Feldbeschriftungen sind Zeilen- und Spaltenüberschriften, die angeben, welche Datenfelder zum Erstellen einer Ansicht verwendet werden. Standardmäßig zeigt Tableau Feldbeschriftungen an, aber Sie können sie auch ausblenden. Wenn Feldbeschriftungen eingeblendet sind, werden sie in drei verschiedenen Bereichen der Ansicht angezeigt: in Zeilen, in Spalten und in der Ecke. Die Ansicht unten enthält Beispiele für die einzelnen Arten von Feldbeschriftungen.

![In einer Visualisierung sind die Feldbeschriftungen für „Kategorie“ und „Region/Bestelldatum“ hervorgehoben.](/tableau/current/de-de/pro/desktop/de-de/Img/field_label1.png)

Sie können für alle Arten von Feldbeschriftungen die Schriftart, Schattierung und Ausrichtung formatieren.

**So formatieren Sie eine bestimmte Feldbeschriftung:**

1. Klicken Sie mit der rechten Maustaste (bzw. bei gedrückter Ctrl-Taste bei einem Mac-Computer) auf die Beschriftung des Felds in der Ansicht, und wählen Sie die Option Formatieren aus.
2. Geben Sie im Bereich Formatieren die Einstellungen der Schriftart-, Schattierungs- und Ausrichtungsfeldbeschriftungen an.

**Hinweis:** Wenn Sie in den Zeilen- oder Spaltencontainern über mehrere Dimensionen verfügen, werden die Feldbeschriftungen in der Tabelle nebeneinander angezeigt. Jede Feldbeschriftung ist von den anderen durch ein Schrägstrichsymbol getrennt. Geben Sie im Bereich Formatieren ein anderes Trennzeichen an.