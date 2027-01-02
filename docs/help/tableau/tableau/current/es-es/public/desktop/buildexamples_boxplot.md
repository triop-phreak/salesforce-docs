---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42af35360dd9d3d63c0cb2d61827f10726ea1a6b840211b31ae75af5113d1cba
title: Crear un diagrama de caja y bigotes
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/buildexamples_boxplot.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/buildexamples_boxplot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 496d39557f7836a896bbfce6a35111e8c13932c1bf829899948657ed0ede89bb
description: Build a box-and-whisker plot to show the distribution of values across quartiles.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear un diagrama de caja y bigotes

Use diagramas de cuadro, también denominados diagramas de cuadros y bigotes, para mostrar la distribución de los valores a lo largo de un eje.

Los cuadros indican el porcentaje del 50 % central de los datos (es decir, los dos cuartiles centrales de la distribución de los datos). Puede configurar líneas, llamadas _bigotes_, para mostrar todos los puntos dentro de 1,5 veces el rango intercuartil (en otras palabras, todos los puntos comprendidos dentro de 1,5 veces el ancho del cuadro adyacente) o todos los puntos que se encuentran en la máxima extensión de los datos, como en la siguiente imagen:

![Un diagrama de caja y bigotes que muestra el peso promedio por género.](/tableau/current/es-es/public/desktop/es-es/Img/boxplot1.png)

Los bloques de diseño básicos para un diagrama de cajas y bigotes son los siguientes:

- **Tipo de marca**: Círculo
- **Estante Columnas**: Dimensión
- **Estante Filas**: Medida
- **Detalle**: Dimensión
- **Línea de referencia**: Diagrama de caja y bigotes. Para obtener más información acerca de cómo agregar una línea de referencia, consulte [Líneas de referencia, bandas, distribuciones y cajas](https://help.tableau.com/current/public/desktop/es-es/reference_lines.htm).

Para crear un conjunto de diagramas de cajas y líneas donde se muestren descuentos por región y por segmento de clientes, siga estos pasos:

1. Conéctese a la fuente de datos Muestra - Supertienda (si es necesario, puede descargarla desde la [página de datos de muestra de Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arrastre la dimensión Segmento hasta Columnas.
3. Arrastre la medida Descuento hasta Filas. Tableau crea un eje vertical y genera un gráfico de barras, el tipo de gráfico predeterminado cuando hay una dimensión en el estante Columnas y una medida en el estante Filas.
4. Haga clic en el campo Descuento en el estante Filas, pase el cursor sobre Medida (Suma) y luego cambie la agregación a **Promedio**.
5. Arrastre la dimensión Región hasta Columnas y suéltela a la derecha de Segmento. Ahora tendrá una jerarquía de dos niveles de dimensiones de izquierda a derecha en la vista, con regiones (mostradas en la parte inferior) anidadas dentro de segmentos (mostrados en la parte superior).
6. Haga clic en Mostrarme en la barra de herramientas y luego seleccione el tipo de gráfico de diagrama de cajas y líneas.
    
    ![Cuadrícula Mostrarme de las opciones de gráfico con la opción para crear un diagrama de caja y bigotes seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/boxplot_1.png)
    
    Tableau muestra el diagrama de cajas y líneas:
    
    ![Un diagrama de caja y bigotes que ilustra el descuento promedio por segmento.](/tableau/current/es-es/public/desktop/es-es/Img/boxplot_2_10.0.png)

Tenga en cuenta que solo hay unas pocas marcas en cada diagrama. Tableau reasignó Región, en el estante Columnas, a la tarjeta **Marcas**. Cuando cambió el tipo de gráfico a diagrama de cajas y líneas, Tableau determinó lo que las marcas individuales deben representar en el diagrama. Determinó que las marcas deben representar regiones. Vamos a cambiar esto.

1. Arrastre Región, en la tarjeta **Marcas**, a Columnas, que está a la derecha de Segmento.
    
    ![Un diagrama de caja y bigotes que muestra el descuento promedio por segmento y región.](/tableau/current/es-es/public/desktop/es-es/Img/boxplot_3_10.0.png)
    
    Las líneas horizontales son diagramas de cajas y líneas aplanadas, que es lo que ocurre cuando los diagramas de cajas y líneas se basan en una sola marca. Los diagramas de cajas y líneas tienen el objetivo de mostrar una distribución de datos, lo cual puede resultar difícil cuando los datos están agregados, como en la vista actual.
2. Para desasociar datos, seleccione Análisis > Agregar medidas. Esto permite activar y desactivar la agregación. Ya que los datos se agregan por defecto en Tableau, la primera vez que seleccione este comando, los datos se desagregan. Para obtener más información, consulte [Cómo desasociar datos](https://help.tableau.com/current/public/desktop/es-es/calculations_aggregation.htm#DisAggData).
    
    Ahora, en lugar de una sola marca para cada columna de la vista, verá un rango de marcas, uno por cada fila que haya en la fuente de datos.
    
    ![Un diagrama de caja y bigotes que muestra el descuento por segmento y región.](/tableau/current/es-es/public/desktop/es-es/Img/boxplot_4_10.0.png)
    
    Ahora la vista muestra la información que queremos ver. El resto de los pasos hacen que la vista sea más legible y atractiva.
3. Haga clic en el botón Intercambiar ![Botón Intercambiar ejes.](/tableau/current/es-es/public/desktop/es-es/Img/environ_swap.png) para intercambiar los ejes. Los diagramas de cajas y líneas ahora se muestran de izquierda a derecha:
    
    ![Un diagrama de caja y bigotes que muestra el descuento por segmento y región.](/tableau/current/es-es/public/desktop/es-es/Img/boxplot_5_10.0.png)
4. Haga clic con el botón derecho (o presione la tecla Control y haga clic en un Mac) en el eje inferior y elija Editar línea de referencia.
5. En el cuadro de diálogo Editar línea de referencia, banda o cuadro, en la lista desplegable Llenar, seleccione el esquema de color que más le interese.
    
    ![El cuadro de diálogo Editar diagrama de caja y bigotes.](/tableau/current/es-es/public/desktop/es-es/Img/boxplot_6_10.0.png)
    
    Para obtener más información sobre estas opciones, consulte [Añadir un diagrama de cajas](https://help.tableau.com/current/public/desktop/es-es/reference_lines.htm#Add_a_Box_Plot) en el artículo **Líneas de referencia, bandas, distribuciones y cajas**.

Ahora su vista está completa:

![Un diagrama de caja y bigotes horizontal muestra los descuentos por segmento y región.](/tableau/current/es-es/public/desktop/es-es/Img/boxplot_7_10.0.png)

Para obtener más información sobre los diagramas de cajas y líneas, consulte [Líneas de referencia, bandas, distribuciones y cajas](https://help.tableau.com/current/public/desktop/es-es/reference_lines.htm).