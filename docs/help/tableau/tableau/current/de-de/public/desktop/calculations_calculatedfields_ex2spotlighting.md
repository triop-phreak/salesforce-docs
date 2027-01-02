---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62cd60c24727845db3f91e93b7ce0d76abc0d36a0793dfa9342aea833a9b60ac
title: Beispiel – "Spotlighting" mithilfe von Berechnungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee43059b2e5e1e48d60c393b1ff88d05d9764145c5922cebbcab67e242c1ebd7
description: Example of using a calculation to spotlight discrete thresholds, such as color-coding sales.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Beispiel – "Spotlighting" mithilfe von Berechnungen

Spotlighting ist eine Technik, bei der diskrete Schwellenwerte basierend auf den Werten einer Kennzahl angezeigt werden. Sie möchten beispielsweise Umsätze so farbig codieren, dass Werte über 10.000 grün und unter 10.000 rot angezeigt werden. Eine Spotlighting-Berechnung ist lediglich ein Sonderfall einer Berechnung, bei der sich eine diskrete Kennzahl ergibt. Eine diskrete Kennzahl ist eine Berechnung, bei der es sich um eine abhängige Variable (und daher um eine Kennzahl) handelt, deren Ergebnis jedoch ein diskretes Ergebnis (und kein fortlaufendes Ergebnis) ist. Daher wird die Bezeichnung "diskrete Kennzahl" verwendet. Nachfolgend finden Sie ein Beispiel:

![Berechnungsdialog mit einer Formel, die mithilfe der IIF-Funktion prüft, ob eine Bedingung erfüllt wird. Sie gibt einen bestimmten Wert zurück, wenn dies wahr (TRUE) ist, einen anderen Wert, wenn es falsch (FALSE) ist, und optional einen dritten Wert oder NULL, wenn es unbekannt ist.](/tableau/current/de-de/public/desktop/de-de/Img/calc_spotlight1.png)

Die Formel in diesem Beispiel definiert eine diskrete Kennzahl mit der Bezeichnung Umsatz ‒ Spotlight. Diskrete Kennzahlen werden im Bereich Daten immer mit einem blauen abc\-Symbol angezeigt. Umsatz ‒ Spotlight wird in Tableau als Kennzahl klassifiziert, da es sich hierbei um eine Funktion einer anderen Kennzahl handelt. Sie ist diskret, weil sie diskrete Werte ("Gut" und "Schlecht") erzeugt. Nachfolgend finden Sie ein Anwendungsbeispiel für diese Kategoriekennzahl:

![Eine Tabelle in einer Visualisierung, die die Umsätze für verschiedene Kategorien und Unterkategorien in drei Segmenten zeigt: Verbraucher, Unternehmen und Home-Office.](/tableau/current/de-de/public/desktop/de-de/Img/calc_spotlight2.png)

Hier befindet sich das Feld Umsatz ‒ Spotlight unter Farbe auf der Karte Markierungen. Es wird mit dem Präfix AGG angezeigt, weil es sich um eine Aggregationsberechnung handelt. Werten über und unter 10.000 werden unterschiedliche Farben zugewiesen.