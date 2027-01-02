---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd16966e73bbab3f8b8cb3e00c3536da16b8231caa7d0c147643517f041fbbb9
title: Pronóstico
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/forecasting.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/forecasting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 353b1f1a084d6daf4498b0169b7d437f56b74c1ff1a5fde88e2274a9e3b76f6e
description: Overview of adding a forecast to a view using a date dimension and measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Pronóstico

Puede añadir un pronóstico a una vista cuando haya como mínimo una dimensión de fecha y una medida en la vista. Si le interesa el modelado predictivo, también disponible en Tableau, consulte [Funciones de modelado predictivo en Tableau](https://help.tableau.com/current/public/desktop/es-es/predictions_overview.htm)

Para activar el pronóstico, haga clic con el botón derecho (Control clic en Mac) sobre la visualización y seleccione Pronóstico > Mostrar pronóstico o bien elija Análisis > Pronóstico > Mostrar pronóstico.

Si no hay ninguna dimensión de fecha, puede añadir un pronóstico siempre y cuando haya un campo de dimensión en la vista que contenga valores enteros. Para obtener más información, consulte [Pronóstico cuando no hay fechas en la vista](https://help.tableau.com/current/public/desktop/es-es/forecast_no_date.htm).

Ahora puede pronosticar datos en series de tiempo cuantitativas usando modelos homogéneos exponenciales en Tableau Desktop. Con los modelos homogéneos exponenciales, las observaciones recientes reciben relativamente más peso que las observaciones más antiguas. Estos modelos capturan la tendencia evolutiva o la temporalidad de sus datos, y los extrapola al futuro. El pronóstico es completamente automático, pero se puede configurar. Muchos resultados de pronósticos se pueden convertir en campos en sus visualizaciones.

Cuando se muestra un pronóstico, los valores futuros de la medida aparecen junto a los valores reales.

## Restricciones del pronóstico

El pronóstico no es compatible con fuentes de datos multidimensionales. En Tableau Desktop, las fuentes de datos multidimensionales solo son compatibles con Windows.

Puede publicar una vista que contiene una estimación y consultar la estimación al ver o editar la vista en la web, pero no puede modificar ni añadir estimaciones al editar una vista en la web.

Tampoco puede añadir una estimación a una vista si contiene alguno de los siguientes elementos:

- Cálculos de tablas
- Medidas desasociadas
- Cálculos de porcentajes
- Totales generales o subtotales
- Valores de fecha con agregación configurada en Fecha exacta

## Otros artículos de esta sección