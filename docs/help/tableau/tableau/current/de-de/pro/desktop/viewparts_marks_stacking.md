---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea428dee45f1bfa112596dfc765e4c1320d765cdb7cf79d7c7613ca200b7b2d4
title: Stapeln von Markierungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/viewparts_marks_stacking.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/viewparts_marks_stacking.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 033c90dd89608592dc750890991cf89c028ed7a0f048961bdab787047661f2f3
description: Understand how marks are stacked along a numeric axis.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Stapeln von Markierungen

Das Stapeln von Markierungen ist relevant, wenn Ihre Datenansicht numerische Achsen enthält. Dazu muss mindestens eine Kennzahl im Zeilen\- oder Spaltencontainer angeordnet werden. Wenn Markierungen gestapelt werden, werden sie kumulativ entlang einer Achse gezeichnet. Wenn Markierungen nicht gestapelt werden, werden sie unabhängig voneinander entlang einer Achse gezeichnet. Dabei kommt es zu Überlappungen.

Stapelmarkierungen sind besonders für Balkendiagramme nützlich, und aus diesem Grund werden Balken in Tableau automatisch gestapelt. Es kann sein, dass das Stapeln von Markierungen für Sie auch für andere Markierungen nützlich ist, z.

Sie können steuern, ob Markierungen in einer Ansicht gestapelt werden oder sich überlappen sollen, indem Sie die Menüoption Analyse \> Markierungen stapeln wählen.

Sie können entweder zulassen, dass Tableau das automatische Stapeln von Markierungen selbst auswählen kann, oder Sie können die Option nach Bedarf aktivieren oder deaktivieren. Die Standardeinstellung ist Automatisch. Im Modus "Automatisch" wird im Menü "Markierungen stapeln" angegeben, ob gestapelte Markierungen aktiviert oder deaktiviert sind.

Wenn Sie im Menü Markierungen stapeln die Option Ein oder Aus wählen, wird der manuelle Modus aktiviert. Ihre Auswahl bleibt so lange aktiv, wie Sie in der Ansicht Änderungen vornehmen.

Die folgenden Beispiele veranschaulichen das Stapeln von Markierungen.

## Beispiel: Stapeln von Balken

Sehen Sie sich unten die Ansicht mit den gestapelten Balken an. Die Ansicht wurde erstellt, indem eine Datumsdimension im Container Spalten und eine Kennzahl im Container Zeilen angeordnet wurde. Danach wurden die Daten für eine Dimension farbig codiert (d. h., eine Dimension wurde auf das Ziel Farben auf der Karte "Markierungen" gezogen).

![Gestapeltes Balkendiagramm über den Gewinn nach Kundensegment und Versandart.](/tableau/current/de-de/pro/desktop/de-de/Img/stackmarks_4.png)

## Beispiel: Stapeln von Linien

Sehen Sie sich unten die Datenansicht an. Die Ansicht wurde erstellt, indem eine Datumsdimension im Container Spalten und eine Kennzahl im Container Zeilen angeordnet wurde. Danach wurden die Daten für eine Dimension farbig codiert (d. h., eine Dimension wurde auf das Ziel Farben auf der Karte "Markierungen" gezogen). Da der Markierungstyp "Linie" lautet, werden die Markierungen nicht automatisch gestapelt. Stattdessen werden sie unabhängig voneinander ab der horizontalen Achse gezeichnet.

![Liniendiagramm über den Gewinn nach Kundensegment.](/tableau/current/de-de/pro/desktop/de-de/Img/stackmarks_2.png)