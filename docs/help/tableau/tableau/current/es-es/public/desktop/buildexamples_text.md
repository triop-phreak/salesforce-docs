---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7c387f391ee07fcd02fda183a8d3416bb2c1b624a228cb71b1e646ca06113c6
title: Crear una tabla de texto
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/buildexamples_text.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/buildexamples_text.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 038e3ef58558b0d72880dd51ec339c4596c0d2d1491f06607ef1bffc9b271547
description: Build a text table (cross-tab) by placing dimensions on shelves and a measure on Text.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear una tabla de texto

En Tableau, normalmente crea tablas de texto (también llamadas tabulaciones cruzadas o tablas de pivote) ubicando una dimensión en el estante Filas y otra en el estante Columnas. A continuación, puede completar la vista arrastrando una o varias medidas a Texto en la tarjeta Marcas.

Una tabla de texto usa el tipo de marca de texto. Tableau utiliza este tipo de marca automáticamente si la vista se construye usando solo dimensiones (suponiendo que el tipo de marca se defina en Automático). Para obtener más información sobre el tipo de marcas de texto, consulte [Marca de texto](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_marktypes.htm#TextMark).

## Construir una tabla de texto con valores sin procesar

Para crear una tabla de texto que muestre los totales de ventas por año y categoría, siga estos pasos:

1. Conéctese a la fuente de datos **Muestra - Supertienda** (si es necesario, puede descargarla desde la [página de datos de muestra de Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arrastre la dimensión Order Date hasta Columnas.
    
    Tableau agrega las fechas por año y crea encabezados de columna.
3. Arrastre la dimensión Subcategoría a Filas.
    
    Tableau crea encabezados de filas. Las columnas con encabezados y las filas con encabezados indican que ahora existe una estructura de tabla válida. Para obtener más información sobre la modificación del diseño de encabezados de filas y columnas, consulte [Definir la estructura de tabla](https://help.tableau.com/current/public/desktop/es-es/formatting_tableoptions.htm).
    
    Ahora puede agregar una medida a la vista para ver los datos reales.
4. Arrastre la medida Sales a Texto en la tarjeta Marcas.
    
    Tableau agrega la medida como una suma.
    
    ![Una tabla de ventas para cada subcategoría de 2011 a 2014.](/tableau/current/es-es/public/desktop/es-es/Img/text_3.png)
    
    Tableau el tipo de marca texto. Cada una de las celdas de la tabla muestra la suma de las ventas para un año y una subcategoría determinadas. Podemos ver que las subcategorías Sillas y Teléfonos registran las ventas más altas todos los años.
5. Arrastre la dimensión Region a Filas y suéltela a la izquierda de Sub-Category. Aparecerá un pequeño triángulo para indicar que el nuevo campo se insertará a la izquierda del campo existente.
    
    ![La tabla detalla las ventas por subcategoría para 2011 y 2012.](/tableau/current/es-es/public/desktop/es-es/Img/text_8.png)
    
    La vista desglosa las ventas por región, además de por año y subcategoría. Las regiones aparecen alfabéticamente.
    
    ![Una tabla que muestra los datos de ventas por región y subcategoría de 2011 a 2014.](/tableau/current/es-es/public/desktop/es-es/Img/text_9.png)
    
    Puede arrastrar Region (Región) a la derecha de Sub-Category (Subcategoría) para organizar la vista primero por subcategoría y luego por región.
    
    ![Tabla de las ventas de material de oficina por subcategoría y región de 2011 a 2014.](/tableau/current/es-es/public/desktop/es-es/Img/text_12.png)

## Cambiar los valores a porcentajes

1. Para crear un cálculo de tablas que muestre los porcentajes, haga clic con el botón derecho (control-clic en un Mac) en el campo SUM(Ventas) en la tarjeta Marcas y, a continuación, seleccione Agregar cálculo de tablas.
    
    ![Un menú desplegable con opciones para formatear, filtrar o editar un cálculo de tabla.](/tableau/current/es-es/public/desktop/es-es/Img/text_11.png)
2. En el cuadro de diálogo Cálculo de tablas, defina el Tipo de cálculo como Porcentaje del total.
    
    Las opciones del cuadro de diálogo cambiarán en función del tipo de cálculo que elija. Para obtener más información sobre cómo usar los cálculos de tablas, consulte [Transformar valores con cálculos de tablas](https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations.htm).
    
    ![Un menú de cálculo de tabla para calcular el porcentaje de las ventas totales.](/tableau/current/es-es/public/desktop/es-es/Img/text_13.png)
3. Para la definición de cálculo, seleccione Panel (vertical) y, a continuación, cierre el cuadro de diálogo Cálculo de tablas.
    
    Ahora vemos los porcentajes calculados dentro de cada región, por año dentro de cada subcategoría. La suma de los números que hay en cada panel (área marcada) equivale al 100 %.
    
    ![Una tabla que muestra la suma de las ventas por subcategoría para cada año desde 2020 hasta 2022.](/tableau/current/es-es/public/desktop/es-es/Img/text_14.png)
    
    Panel (vertical) es la opción correcta porque especifica que el cálculo se debe realizar verticalmente dentro de cada panel de la tabla o por año.
    
    La tabla tenía dos dimensiones verticales, de modo que Tabla (vertical) hubiera calculado el porcentaje del total de arriba abajo para la tabla completa y habría ignorado la dimensión Subcategoría.
    
    ![](/tableau/current/es-es/public/desktop/es-es/Img/text_14_tabledown.png "Un cálculo de tabla que muestra la Tabla (vertical)")
    
    Panel se calcularía a lo largo del panel, calculando a lo largo de los años:
    
    ![](/tableau/current/es-es/public/desktop/es-es/Img/text_14_pane.png "Un cálculo de tabla que muestra Panel")