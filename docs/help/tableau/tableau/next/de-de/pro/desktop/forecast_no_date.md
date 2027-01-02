---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26fc47b6a72a7188aa1120c1e5da75d4452a5f3b46819227f47d4f419784da4b
title: Ausführen von Prognosen ohne Datum in der Ansicht
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96f52c813e42d72c6c70b955e33dbd61724d188e9e622b0ed0f6a3de2f21568b
description: Understand how Tableau forecasts when no date dimension is in the view.
products:
  - Tableau Desktop
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Ausführen von Prognosen ohne Datum in der Ansicht

Wenn die Ansicht kein gültiges Datum enthält, sucht Tableau in der Ansicht nach einer Dimension mit ganzzahligen Werten. Wenn eine solche Dimension vorliegt, werden damit zusätzliche Werte für die Kennzahlen in der Ansicht prognostiziert. Wie bei Datumsangaben gilt: Wenn die zu prognostizierenden Werte mithilfe einer ganzzahligen Dimension sortiert werden, kommt diese Dimension nicht mehr beim Partitionieren der Daten zum Einsatz. Falls mehrere ganzzahlige Dimensionen aufgefunden werden, gilt die folgende Reihenfolge in Tableau:

- Eine ganzzahlige Dimension im Spaltencontainer. Falls mehrere dieser Dimensionen vorliegen, wird die erste Dimension (äußerst linke Position im Container) herangezogen.
- Eine ganzzahlige Dimension im Zeilencontainer.
- Eine ganzzahlige Dimension im Seitencontainer.
- Eine ganzzahlige Dimension auf der Karte "Markierungen".

Wenn die Prognose in Tableau anhand einer ganzzahligen Dimension erfolgt, wird in den Dialogfeldern "Prognoseoption" und "Prognosebeschreibung" jeweils automatisch festgelegt, dass die Prognose nach Zeiträumen aggregiert wird:

![Ein Dialogfeld mit Optionen zum Festlegen der Prognosedauer, der Quelldatenaggregation und des Prognosemodells.](/tableau/next/de-de/pro/desktop/de-de/Img/forecast_integer1.png)