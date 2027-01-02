---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d1a8a4a3b3d29c3448981e32ac533d44e8e3cc2e14b7532c50ed170a2751d0e
title: Pivotación perfecta
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/es-es/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 356939ae5d50515131c3772a564909e811a62c0edf4fba891bb6f0f54a898f84
description: Understand perfect pivoting to work with cube hierarchy levels across worksheet shelves.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Pivotación perfecta

**Nota:** Lo siguiente solo se aplica a determinadas fuentes de datos multidimensionales.

En Tableau, la pivotación perfecta significa trabajar con jerarquías de las siguientes maneras:

- Usar variados niveles de detalle, incluida la omisión de niveles (por ejemplo, País y Ciudad, pero no Estado).
- Usar variados niveles de detalle en diferentes estantes de hojas de trabajo al mismo tiempo (por ejemplo, Familia de productos en el estante Columnas y Departamento de productos en Color).
- Usar variados niveles de detalle fuera de orden (por ejemplo, Trimestre antes de Año).

Por ejemplo, en la siguiente vista, la jerarquía de Mercado se desglosa para mostrar el nivel de Estado como Filas y el nivel de Región como Color.

![Un gráfico que muestra las ganancias por estado y producto, segmentado por mercado.](/tableau/next/es-es/pro/desktop/es-es/Img/pivot1.png)