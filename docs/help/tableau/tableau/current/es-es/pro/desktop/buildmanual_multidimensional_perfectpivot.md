---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 537c7a144a5719ce0cd5d096a04a1d0ad8a361a7e56914e07139d16b7265cf7f
title: Pivotación perfecta
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0947c68821e53649a7f63c65527c963f90038f599172cb43e7bd1eb7925b3d9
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

![Un gráfico que muestra las ganancias por estado y producto, segmentado por mercado.](/tableau/current/es-es/pro/desktop/es-es/Img/pivot1.png)