---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53ed30894a8a8f32005605885f6a2fdf5ab8516aad7007c0ae643034e59c834f
title: Expresiones de nivel de detalle en el ámbito de tabla
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/pro/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/es-es/calculations_calculatedfields_lod_tablescoped.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fffb4f8931f8f51dd13887466f80cfdc550d58e13da0fb13234c4f178edf0c9f
description: Understand table-scoped LOD expressions that compute across the whole table without scoping keywords.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Expresiones de nivel de detalle en el ámbito de tabla

Se puede definir una expresión de nivel de detalle en el nivel de tabla sin usar ninguna palabra clave de ámbito. Por ejemplo, la expresión siguiente devuelve la fecha de pedido mínima (la más temprana) para toda la tabla:

`{MIN([Order Date])}`

Esto es equivalente a una expresión de nivel de detalle FIXED sin declaración de dimensión:

`{FIXED : MIN([Order Date])}`