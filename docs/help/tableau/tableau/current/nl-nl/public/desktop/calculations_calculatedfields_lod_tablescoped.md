---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2e5e48e082e320ab435f20b6bedfeb543841395a44137596c90b8549d55f65a
title: Tabelgerichte LOD-expressies
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_lod_tablescoped.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b88b0a15edbdc7d856bc52ff10382813289244318be95b9cf6b4fe052e4afa2a
description: Understand table-scoped LOD expressions that compute across the whole table without scoping keywords.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tabelgerichte LOD-expressies

Het is mogelijk om een LOD-expressie op tabelniveau te definiëren zonder gebruik te maken van een van de scopingtrefwoorden. De volgende expressie retourneert bijvoorbeeld de minimale (vroegste) besteldatum voor de hele tabel:

`{MIN([Order Date])}`

Dit komt overeen met een FIXED-LOD-expressie zonder dimensiedeclaratie:

`{FIXED : MIN([Order Date])}`