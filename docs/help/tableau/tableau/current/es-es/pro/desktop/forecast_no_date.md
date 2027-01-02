---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88419a270c12e57c946932361a55182cd172687ad9b524fe8c7c45c34bc22aac
title: Pronóstico cuando no hay fechas en la vista
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4011f371e67d4300bf07b412d0be72249b9858460b34fc11f0b6a90a9f9c8b23
description: Understand how Tableau forecasts when no date dimension is in the view.
products:
  - Tableau Desktop
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Pronóstico cuando no hay fechas en la vista

Si hay una fecha válida que no está en la vista, Tableau buscará una dimensión en la vista que tenga valores enteros. Si encuentra una dimensión como esta, la usará para pronosticar más valores para las medidas de la vista. Como sucede con las fechas, al seleccionar una dimensión de enteros para que se pronostiquen las medidas, ya no se utiliza para dividir los datos. Si hay más de una dimensión de enteros como esta, Tableau seguirá este orden:

- Una dimensión de enteros en el estante Columnas. Si hay más de una dimensión como esta, utilizará la primera (la situada más a la izquierda en el estante).
- Una dimensión de enteros en el estante Filas.
- Una dimensión de enteros en el estante Páginas.
- Una dimensión de enteros en la tarjeta Marcas.

Cuando Tableau utiliza una dimensión de enteros para efectuar un pronóstico, los cuadros de diálogo Opción de pronóstico y Descripción de pronóstico especificarán automáticamente que el pronóstico está efectuando una agregación por períodos:

![Un cuadro de diálogo con opciones para establecer la duración del pronóstico, la agregación de datos de origen y el modelo de pronóstico.](/tableau/current/es-es/pro/desktop/es-es/Img/forecast_integer1.png)