---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e38a3c45668d2483951d16dc66137e7dd4ca121a9aff0af3b1051c55de7dd996
title: Tabellengerichtete Detailgenauigkeit von Ausdrücken
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_lod_tablescoped.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e29f83ff1219eeef8a231cce85400fc39a711f628cfcf378369d088d3f94453a
description: Understand table-scoped LOD expressions that compute across the whole table without scoping keywords.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Tabellengerichtete Detailgenauigkeit von Ausdrücken

Es ist möglich, einen Detailgenauigkeitsausdruck auf der Tabellenebene zu definieren, ohne eines der Bereichsdefinitions-Keywords zu verwenden. Beispielsweise gibt der folgende Ausdruck das minimale (früheste) Bestelldatum für die gesamte Tabelle zurück:

`{MIN([Order Date])}`

Dies entspricht einem FIXED-Detailgenauigkeitsausdruck ohne Dimensionsdeklaration:

`{FIXED : MIN([Order Date])}`