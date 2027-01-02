---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 720277a50e81649b4eaec56d290709fa09d6afef82cb36c14551fe8758cef452
title: LOD-uttryck på tabellnivå
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/calculations_calculatedfields_lod_tablescoped.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 044059ec9e5f1f35d78cf7c5e7271c4f45d4e7fc891587cedb0f61f1bec80124
description: Understand table-scoped LOD expressions that compute across the whole table without scoping keywords.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# LOD-uttryck på tabellnivå

Du kan definiera ett LOD-uttryck på tabellnivå utan att använda något omfattningsnyckelord. Följande uttryck returnerar till exempel det minsta (tidigaste) orderdatumet för hela tabellen:

`{MIN([Order Date])}`

Detta motsvarar ett LOD-uttryck av typen FIXED utan någon dimensionsdeklaration:

`{FIXED : MIN([Order Date])}`