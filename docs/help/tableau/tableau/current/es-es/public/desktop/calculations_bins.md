---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0a1e82b57c38196aacf7d67cd1b5d61b2ab10bf9636d41a73c40a4e6222a0f4
title: Crear agrupaciones a partir de una medida continua
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/calculations_bins.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/calculations_bins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2949508f6b4198d60f67be87fbaad81483dad8e079d442e767283383d24e4a4
description: Create bins from a continuous measure to group values.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Crear agrupaciones a partir de una medida continua

Algunas veces es útil convertir una medida continua (o una dimensión numérica) en agrupaciones.

Todo campo discreto de Tableau se puede considerar un conjunto de agrupaciones. Por ejemplo, imaginemos que crea una vista con Ganancia en Filas y Estado en Columnas. Puede considerar el campo Estado como una serie de agrupaciones; cada valor de ganancia se ordena en una agrupación que corresponde al estado desde el cual se registró el valor. Pero si desea ver los valores de Ganancia asignados a las agrupaciones sin hacer referencia a una dimensión, puede crear una agrupación numérica, donde cada una se corresponda con un intervalo de valores.

**Nota:** Solo se pueden agrupar datos para fuentes de datos relacionales; los campos agrupados no se pueden usar en los cálculos. Sin embargo, se puede crear un campo calculado que replique una agrupación de un tamaño concreto. Por ejemplo: `(FLOOR([Sales]/1000)*1000)` creará contenedores con un tamaño de 1000 que se pueden usar con fuentes de datos de cubo y campos calculados.

Al crear agrupaciones a partir de una medida, se crea una dimensión nueva. Eso es así porque está creando un campo con un conjunto discreto y limitado de valores posibles a partir de un campo con un rango continuo e ilimitado de valores. Sin embargo, una vez creada la dimensión, puede convertirla en una dimensión continua. Esto puede ser de utilidad si, por ejemplo, quiere crear un histograma. Consulte [Crear un histograma a partir de una dimensión agrupada](#CreateHisto).

**Crear una dimensión agrupada:**

1. En el panel Datos, haga clic con el botón derecho en una medida (control-clic en un Mac) y seleccione Crear \> Agrupaciones.
    
    ![Un menú desplegable con opciones para crear un nuevo campo calculado, grupo o contenedor con el contenedor seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/calc_bins5.png)
2. En el cuadro de diálogo Crear agrupaciones, acepte el Nombre de campo nuevo propuesto o especifique otro nombre para el campo nuevo.
    
    ![Un gráfico que muestra el cuadro de diálogo Crear contenedores.](/tableau/current/es-es/public/desktop/es-es/Img/calc_bins3.png)
    
    En Internet, el cuadro de diálogo se llama Editar agrupaciones y tiene un aspecto un poco diferente, pero las opciones son las mismas.
3. Escriba un valor en el campo Tamaño de las agrupaciones o indique a Tableau que calcule un valor.
    - Si Tableau puede realizar el cálculo de optimización con rapidez, el valor que verá inicialmente en Tamaño de agrupaciones será la estimación que haga Tableau del tamaño de agrupación óptimo.
    - Si Tableau no puede realizar el cálculo de optimización rápidamente, el campo Tamaño de las agrupaciones muestra el valor predeterminado 10. En este caso, puede hacer clic en Sugerir tamaño de agrupación para que Tableau realice el cálculo de optimización. La fórmula que Tableau usa para calcular un tamaño de agrupación óptimo es `Number of Bins = 3 + log2(n) * log(n)`.
        
        En la fórmula, _n_ es el número de filas que hay en la tabla. El tamaño de cada agrupación se determina dividiendo entre el número de agrupaciones la diferencia que hay entre los valores mínimo y máximo.

Los cuatro campos de solo lectura que hay en la parte inferior del cuadro de diálogo Crear agrupaciones muestran los datos que Tableau usa para sugerir un tamaño de agrupación. También podría usar estos valores para establecer un tamaño de agrupación manualmente. Los valores son:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Min</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El valor mínimo del campo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Max</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El valor máximo del campo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Diff</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La diferencia entre los valores mínimo y máximo del campo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">CntD</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">El número de valores distintos (filas) que hay en los datos.</td></tr></tbody></table>

Al hacer clic en Aceptar para cerrar el cuadro de diálogo Crear agrupaciones, aparece un campo de agrupación nuevo en el panel Datos.

Cuando agrega una dimensión agrupada a la vista, cada agrupación actúa como un contenedor de igual tamaño que resume los datos de un rango determinado de valores. Se crean encabezados de columna o fila en los que cada etiqueta de agrupación designa el límite inferior del rango de números que está asignado a la agrupación. Observe que el límite inferior es inclusivo.

## Crear un histograma a partir de una dimensión agrupada

Si crea una dimensión agrupada, puede usarla como punto de inicio para crear un histograma. Empleando la dimensión Ventas (agrupación) creada según las instrucciones anteriores, use los pasos siguientes para crear un histograma.

**Nota**: Una forma más rápida de crear un histograma es mediante Mostrarme. Consulte [Crear un histograma](https://help.tableau.com/current/public/desktop/es-es/buildexamples_histogram.htm) en la sección de ejercicios prácticos para obtener información sobre cómo crear un histograma usando Mostrarme.

1. Haga clic en la dimensión Ventas (agrupación) en el panel Datos y seleccione Convertir a continuo.
2. Arrastre la dimensión Ventas (agrupación) desde el panel Datos y suéltela en el estante Columnas.
3. Arrastre el campo Ventas original del panel Datos y suéltelo en el estante Filas.
4. Haga clic en SUM(Ventas) en Filas y cambie la agregación de Suma a Conteo.

El resultado es un histograma:

![Un gráfico que muestra la correlación entre las ventas y el recuento de ventas.](/tableau/current/es-es/public/desktop/es-es/Img/calc_bins7.png)