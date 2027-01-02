---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 874fde3fad4d688c6eea95baad9eeaa4dcb7e0e7b989c0106b95da361556d4c1
title: Ausführen von Prognosen ohne Datum in der Ansicht
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/public/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/de-de/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 479774b23e28a17f644acc41f54d5e3ef3399f505656911bf9e801ad475642bf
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

![Ein Dialogfeld mit Optionen zum Festlegen der Prognosedauer, der Quelldatenaggregation und des Prognosemodells.](/tableau/next/de-de/public/desktop/de-de/Img/forecast_integer1.png)