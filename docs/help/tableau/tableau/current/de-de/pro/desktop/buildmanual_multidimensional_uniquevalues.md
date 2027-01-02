---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c383d7b6f49dc096042ef77405a92aea4ed280dc111a53c6c66370f6b42e7d5a
title: Definieren von eindeutigen Werten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/buildmanual_multidimensional_uniquevalues.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/buildmanual_multidimensional_uniquevalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8eec428ed0ac2c158bdfcffc352863db5eb22d2d9753924c66d2870d8a7551c0
description: Understand how Tableau distinguishes duplicate member names in cube data sources by qualification.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Definieren von eindeutigen Werten

**Hinweis**: Das Folgende gilt nur für bestimmte mehrdimensionale (Cube-) Datenquellen.

Es kann vorkommen, dass ein Feld beim Erstellen von Ansichten in Tableau über mehrere Elemente mit dem gleichen Namen verfügt. Dies ist beispielsweise in einer Ansicht der Fall, bei der der Durchschnittsgewinn nach Monat über mehrere Jahre hinweg angezeigt wird. In diesem Fall wird der Monat Februar mehrmals angezeigt (einmal pro Jahr).

![Der Monat Februar wird zweimal in einem Liniendiagramm angezeigt, einmal für jedes Jahr.](/tableau/current/de-de/pro/desktop/de-de/Img/wwd_uniquevalues1.png)

Während der Name Februar wiederholt wird, können die einzelnen Elemente "Februar" entweder als gleichartig oder eindeutig betrachtet werden. Wenn Sie die einzelnen Elemente als gleichartig betrachten, werden sie in der gleichen Spalte angezeigt, sobald Sie das Feld "Jahr" in der "Farbe" platzieren. Wenn Sie sie jedoch als eindeutig betrachten, werden Sie als zwei verschiedene Werte behandelt.

![Zwei Liniendiagramme, eines mit überlappenden Linien und nicht eindeutigen Monatswerten, ein anderes mit separaten Linien und eindeutigen Monatswerten.](/tableau/current/de-de/pro/desktop/de-de/Img/unique_values3.png)

In der Regel ist es kein Problem, sich wiederholende Namen innerhalb der Datums- und Uhrzeitfelder als gleichartig zu betrachten (wie im vorherigen Beispiel). Doch wenn das Feld "Kundenname" sich wiederholende Namen enthält, möchten Sie vermeiden, dass die zwei Kunden als gleiche Person betrachtet werden.

Um zu definieren, wie Tableau ermitteln soll, ob wiederholte Werte eindeutig sind, klicken Sie mit der rechten Maustaste (Ctrl+Klick auf einem Mac) auf eine Dimension im Bereich Daten, und wählen Sie eine der folgenden Werte im Kontextmenü Eindeutige Werte:

- Nach Schlüssel: Jedes Element wird basierend auf dem Schlüssel, den der Systemadministrator beim Einrichten der Datenbank vergeben hat, als eindeutig betrachtet. Elemente mit dem gleichen Namen, aber unterschiedlichen Schlüsseln werden als eindeutige Werte behandelt.
- Nach Name: Jedes Element wird basierend auf dem Elementnamen als eindeutig betrachtet. Elemente mit dem gleichen Namen (unabhängig vom Schlüssel) werden als gleichartig behandelt.

Standardmäßig gilt für eindeutige Datums- und Uhrzeitwerte eine Festlegung über die Option "Nach Name". Für alle anderen Werte erfolgt die Festlegung über die Option "Nach Schlüssel".