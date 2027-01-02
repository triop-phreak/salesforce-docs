---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7bb6f4dc6957cd266ee062d85c112a338280e2ab8fc3e950b14094451224f82
title: Ausführen von Prognosen ohne Datum in der Ansicht
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ae1729f24d258a31b188e98c22394513089fb332abf5e04721f7c232dcbba0a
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

![Ein Dialogfeld mit Optionen zum Festlegen der Prognosedauer, der Quelldatenaggregation und des Prognosemodells.](/tableau/current/de-de/public/desktop/de-de/Img/forecast_integer1.png)