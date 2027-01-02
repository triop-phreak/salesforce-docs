---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3535b59e4512a267b7286b996ebc09561741e63024c941360d4bdb44efa9418
title: Crear un gráfico circular
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/buildexamples_pie.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/buildexamples_pie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c860a964a158396b3ebbc0f0fbd8663402181a074adf7f24b071c43a8bc1ef2
description: Build a pie chart to show proportions of a whole using a small number of slices.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Crear un gráfico circular

Utilice gráficos circulares para mostrar proporciones de un conjunto. Se recomienda utilizar únicamente gráficos circulares con una pequeña cantidad de porciones.

Los bloques de diseño básicos para un gráfico circular son los siguientes:

- **Tipo de marca**: Circular
- **Color**: Dimensión.
    - Cada miembro de la dimensión se representa como una porción o cuña del gráfico circular. Intente utilizar una dimensión con no más de 5 valores únicos.
- **Ángulo**: Medida. La propiedad **Ángulo** aparece en la tarjeta Marcas cuando el tipo de marca se establece en Circular.

Para crear una vista de gráfico circular que muestre cómo contribuyen las diferentes categorías de productos a las ganancias totales, siga estos pasos:

1. Conéctese a la fuente de datos Muestra - Supertienda (si es necesario, puede descargarla desde la [página de datos de muestra de Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arrastre la medida Ganancias a Columnas y arrastre la dimensión de Categoría a Filas.

Tableau agrega la medida de Ventas como una suma. De forma predeterminada, Tableau muestra un gráfico de barras.

![Gráfico de barras de Ganancia por categoría](/tableau/current/es-es/public/desktop/es-es/Img/pie_1_10.0.png)5. Haga clic en Mostrarme en la barra de herramientas y luego seleccione el tipo de gráfico circular. Los gráficos circulares requieren al menos una dimensión y una o dos medidas. Los campos agregados, como Proporción de beneficios, no contribuyen a esos requisitos.

![Menú Mostrarme con la visualización de varios tipos de gráficos](/tableau/current/es-es/public/desktop/es-es/Img/pie_2.png)

Cuando se hace clic en el icono circular en Mostrarme, ocurren tres cosas:

- El tipo de marca cambia a **Circular**.
- La medida **Ganancia** que colocó en el estante **Columnas**, que se había agregado como SUM, se mueve a las propiedades **Tamaño** y **Ángulo** de la tarjeta Marcas.
- La dimensión **Categoría** que colocó en el estante **Filas** se mueve a la propiedad **Color** de la tarjeta Marcas.

![Un gráfico circular](/tableau/current/es-es/public/desktop/es-es/Img/pie_3_10.0.png)

El resultado es un gráfico circular pequeño. Para agrandar el gráfico:

1. Navegue hasta el menú Ajustar en la barra de herramientas y seleccione Vista completa.
2. Haga clic en la propiedad **Tamaño** en la tarjeta Marcas y arrastre el control deslizante hasta que el gráfico circular tenga el tamaño que desee.

12. Agregue etiquetas al arrastrar la dimensión Categoría del panel Datos a Etiqueta en la tarjeta Marcas.

![Un gráfico circular con etiquetas de subcategoría](/tableau/current/es-es/public/desktop/es-es/Img/pie_4.png)

**Nota:** Los gráficos circulares también se pueden usar como un tipo de marcas en una visualización. Para obtener más información, consulte [Marca circular](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_marktypes.htm#PieMark).