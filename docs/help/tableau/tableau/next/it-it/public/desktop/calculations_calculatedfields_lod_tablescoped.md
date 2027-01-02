---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 706d6f5c6d7084220664581a93e4a3c3f7337806cb720603f974a22a223f954e
title: Espressioni Level of Detail a livello di tabella
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/public/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/it-it/calculations_calculatedfields_lod_tablescoped.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8518789ef385373ab9f8dee5240234a6717ad0bf8904efa5fd54acaf0a4088d
description: Understand table-scoped LOD expressions that compute across the whole table without scoping keywords.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Espressioni Level of Detail a livello di tabella

Puoi definire un’espressione Level of Detail a livello di tabella senza usare nessuna delle parole chiave di ambito. Ad esempio, l’espressione seguente restituisce la data ordine minima (prima) per l’intera tabella:

`{MIN([Order Date])}`

Questo equivale a un’espressione Level of Detail FIXED senza dichiarazione di dimensione:

`{FIXED : MIN([Order Date])}`