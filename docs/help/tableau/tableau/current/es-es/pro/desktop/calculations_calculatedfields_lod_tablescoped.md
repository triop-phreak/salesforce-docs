---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c58ed2c3d51fad0e2ccac8aece077308a44ccc331b2d4dfc03f6cf18c95ab61
title: Expresiones de nivel de detalle en el ámbito de tabla
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/calculations_calculatedfields_lod_tablescoped.htm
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