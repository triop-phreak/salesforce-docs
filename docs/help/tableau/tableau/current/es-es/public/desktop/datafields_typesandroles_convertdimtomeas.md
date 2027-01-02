---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b9e1186804dc019d000883485b726c1be04dd780f4e75670775d3e3d1fbfe4e
title: Convertir una medida en una dimensión
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/datafields_typesandroles_convertdimtomeas.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/datafields_typesandroles_convertdimtomeas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f09961d990af6dfde37f843ffc8def0730df252cbeb53bdaf0e95901c52419e
description: Convert a measure to a dimension in the view or across the workbook in the Data pane.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Convertir una medida en una dimensión

Se puede convertir un campo de medida en dimensión en la vista actual. Asimismo, si desea que el cambio afecte a todos los usos futuros del campo en el libro de trabajo, puede convertir un campo del panel Datos de una medida a una dimensión. Para obtener más información sobre dimensiones y medidas, consulte [Dimensiones y medidas, azul y verde](https://help.tableau.com/current/public/desktop/es-es/datafields_typesandroles.htm).

También puede [Convertir campos a discretos o continuos](https://help.tableau.com/current/public/desktop/es-es/datafields_typesandroles_convertdisctocont.htm).

## Convertir una medida de la vista en una dimensión discreta

En el panel Datos puede arrastrar una campo de medidas, pero deberá utilizarlo como dimensión en la vista. Por ejemplo, imaginémonos que desea obtener los totales de ventas agregados de todas las tasas de descuento posibles. La vista que busca tiene el siguiente aspecto:

![Un gráfico de barras que muestra las ventas por descuento.](/tableau/current/es-es/public/desktop/es-es/Img/fieldTypes3.png)

El campo Descuento contiene datos numéricos de modo que, al conectarse a la fuente de datos, Tableau lo asigna al área Medidas del panel Datos. En la fuente de datos Muestra - Supertienda, que se incluye con Tableau Desktop, los valores de Descuento están comprendidos entre el 0 y el 80 %.

A continuación se indican los pasos necesarios para crear la vista que se muestra más arriba:

1. Arrastre Ventas hasta Filas y Descuento hasta Columnas. Tableau muestra un diagrama de dispersión; se trata del tipo de gráfico predeterminado cuando se coloca una medida en Filas y otra en Columnas.
    
    ![Un diagrama de dispersión que ilustra un único punto de datos con niveles elevados de ventas y descuentos.](/tableau/current/es-es/public/desktop/es-es/Img/fieldTypes1.png)
    
    Tableau agrega Descuento como AVG y Ventas como SUM. Ambos campos son continuos, por lo que Tableau muestra ejes (en vez de encabezados de columna o de fila) a lo largo de la zona inferior y la zona izquierda de la vista.
2. Para tratar Descuento como una dimensión, haga clic en la flecha desplegable del campo (en el estante Columnas) y seleccione Dimensión en el menú contextual. Tableau ya no agrega los valores de Descuento, de modo que lo que ahora ve es una línea. Pero los valores de Descuento siguen siendo continuos, por lo que Tableau sigue mostrando ejes continuos para ambos campos:
    
    ![Un gráfico lineal que ilustra la relación inversa entre el descuento y las ventas.](/tableau/current/es-es/public/desktop/es-es/Img/fieldTypes2.png)
3. Para llevar a cabo el proceso, vuelva a hacer clic en la flecha desplegable de Descuento y, en el menú contextual, seleccione Discreto. La transformación de Descuento ya es completa. Ahora puede ver el gráfico de barras igual que en la imagen inicial que aparece al principio de este tema. En la parte inferior ahora puede ver encabezados de columna (0 %, 10 %, 20 %, etc.) en lugar de un eje.
    
    Repasemos cómo hemos llegado hasta aquí:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Acción</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Resultado</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Convertir <span class="uicontrol">Descuento</span> de una medida a una dimensión...</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Los valores de ventas ya no se agregan según la tasa de descuento, lo que genera un gráfico de líneas en vez de un diagrama de dispersión.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Convertir <span class="uicontrol">Descuento</span> de continuo a discreto...</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau muestra encabezados en la parte inferior de la vista, en vez de un eje continuo.</td></tr></tbody></table>
    
    Lo único que queda por hacer es arrastrar Ventas hasta Etiqueta y dar formato a las etiquetas para que sean legibles.

El gráfico final es un tanto útil porque solo hay 12 valores únicos para Descuento en la fuente de datos. Si hubiera habido un valor único para cada fila, lo que no sería nada raro para un campo numérico, el número de barras individuales de la vista resultante habría sido igual al número de filas de la fuente de datos, por lo que probablemente se habría generado una visualización poco útil.

## Convertir una medida del panel Datos en una dimensión

La primera vez que se conecta a una fuente de datos, Tableau asigna todos los campos que contengan información numérica cuantitativa (es decir, campos en los que los valores son números) a los campos de medidas del panel Datos. La excepción se aplica a los campos en los que el nombre sugiere el tipo de datos, como Año o Mes (que Tableau identificaría como dimensiones de fecha), o a los campos que contengan palabras como “ID” o “Clave”, que Tableau clasificaría como dimensiones, aunque sean numéricas.

Sin embargo, podría decidir que algunos de estos campos, clasificados como medidas por Tableau, deben tratarse como dimensiones. Los códigos postales representan el paradigma clásico: normalmente están formados totalmente por números, pero la información es categórica y no continua. Nunca le interesará añadir códigos postales sumándolos o calculando su media. De forma parecida, un campo que contiene edades de personas puede clasificarse como una medida de forma predeterminada en Tableau, puesto que contiene datos numéricos. En algunos casos le interesaría sumar edades o calcular su media, pero tal vez también querría analizar cada edad como agrupación o categoría; en tal caso, haría que Tableau creara encabezados para este campo en lugar de un eje. Si desea utilizar la edad así en la vista, puede convertir el campo en una dimensión.

Para convertir una medida en una dimensión en el panel Datos, lleve a cabo una de las siguientes acciones.

- Haga clic y arrastre el campo desde un área Medidas del panel Datos y suéltelo en el área Dimensiones (por encima de la línea).
    
    ![Arrastrar un campo de medida a la sección de dimensiones para convertirlo en una dimensión.](/tableau/current/es-es/public/desktop/es-es/Img/data_model_datapane_intro.gif)
- Haga clic con el botón derecho en la medida (Control clic en un Mac) en el panel Datos y seleccione Convertir a dimensión.

Si coloca un campo convertido de una medida a una dimensión en un estante, producirá encabezados en lugar de un eje.

![Un campo convertido de una medida a una dimensión ahora se muestra como un encabezado en lugar de un eje.](/tableau/current/es-es/public/desktop/es-es/Img/schema_convert7.png)

## Utilizar el cuadro de diálogo Soltar campo

Como atajo en algunos casos de uso, puede hacer clic derecho y arrastrar (Opción y arrastrar en un Mac) un campo desde el panel Datos a la vista. Esto abre el cuadro de diálogo Soltar campo con varias formas del campo. Las opciones disponibles dependen del tipo de datos del campo que se está arrastrando. El propósito principal de este cuadro de diálogo es elegir la agregación, pero puede ofrecer opciones para cambiar de una dimensión a una medida o elegir entre continua y discreta.

![](/tableau/current/es-es/public/desktop/es-es/Img/dropfield_string.png "El cuadro de diálogo Soltar campo para una dimensión de cadena")

Seleccione la opción que desee utilizar y haga clic en Aceptar para completar la acción de arrastrar.