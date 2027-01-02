---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fffccc3b1267740396dc95a83500c42c8027d63344c8a0b7a4cac1da62f9086
title: Pronóstico cuando no hay fechas en la vista
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/public/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/es-es/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89179a4cd84b91476f9697d416045a8c04423820532071fcc713500a3af519cf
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

![Un cuadro de diálogo con opciones para establecer la duración del pronóstico, la agregación de datos de origen y el modelo de pronóstico.](/tableau/next/es-es/public/desktop/es-es/Img/forecast_integer1.png)