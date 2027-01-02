---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6b70b7619b641656ed63dfde63298c67ddb910f0a4806021d62584823d25157
title: Transformar valores con cálculos de tablas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/calculations_tablecalculations.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9ec4db5f3acb30d29a72ef3e674f0957ca0fcadac207dc0ecb37ca0ab1aec01
description: Transform values with table calculations using addressing and partitioning across the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Transformar valores con cálculos de tablas

En este artículo se explican los conceptos básicos de los cálculos de tablas y cómo crearlos en Tableau.

## ¿Qué es un cálculo de tabla?

  

Un cálculo de tabla es una transformación que puede aplicar a los valores en una visualización. Los cálculos de tablas son un tipo especial de campo calculado que se calcula sobre los datos locales de Tableau. Se calculan en función de lo que hay actualmente en la visualización y no consideran ninguna medida ni dimensión excluida de la visualización mediante filtros.

Puede usar los cálculos de tablas para una serie de fines, incluidos:

- Transformar valores en clasificaciones
- Transformar valores para mostrar totales acumulados
- Transformar valores para mostrar el porcentaje del total

Para todas las visualizaciones de Tableau, hay una tabla virtual determinada por las dimensiones de la vista. Esta tabla no es la misma que las tablas de la fuente de datos. Concretamente, la tabla virtual se determina por las dimensiones en el "nivel de detalle", es decir, las dimensiones de cualquiera de los siguientes estantes o tarjetas de una hoja de trabajo de Tableau:

![Los estantes y las secciones de visualización relacionadas con las expresiones LOD se resaltan en un dashboard de Tableau vacío. Las áreas resaltadas son páginas, columnas, filas, área de hoja y las siguientes marcas en la tarjeta Marcas: color, tamaño, etiqueta, detalle y ruta.](/tableau/current/es-es/public/desktop/es-es/Img/calculations_lod_shelves.png)

## Conceptos básicos: direccionamiento y creación de divisiones

Al añadir un cálculo de tabla, debe usar todas las dimensiones en el nivel de detalle, bien para creación de divisiones (alcance), bien para direccionamiento (dirección):

Las dimensiones que definen cómo agrupar el cálculo (el alcance de los datos en los que se realiza) se denominan **campos de creación de divisiones**. El cálculo de tabla se realiza de forma independiente en cada división.

Las dimensiones restantes, sobre las que se realiza el cálculo de tabla, reciben el nombre de **campos de direccionamiento** y determinan la dirección del cálculo.

Los campos de creación de divisiones dividen la vista en varias subvistas (o subtablas) y, entonces, el cálculo de tablas se aplica a las marcas de cada división. La dirección en la que se mueve el cálculo (por ejemplo, para calcular una suma de ejecución o hallar la diferencia entre valores) está determinada por los campos de direccionamiento. Así cuando, en la sección Dimensiones específicas del cuadro de diálogo Cálculo de tablas, ordena los campos de arriba abajo, está especificando la dirección en la que se moverá el cálculo a través de las diferentes marcas en la división.

Al añadir un cálculo de tabla con las opciones de Calcular usando, Tableau identifica algunas dimensiones como direccionamiento y otras como creación de divisiones de forma automática, en función de los ajustes que haya seleccionado. Sin embargo, al usar Dimensiones específicas, debe determinar qué dimensiones se usarán para el direccionamiento y cuáles para la creación de divisiones.

### Tabla (a lo largo)

El cálculo se realiza a lo largo de la tabla en sentido horizontal y se reinicia tras cada división.

Por ejemplo, en la siguiente tabla, el cálculo se efectúa a lo largo de las columnas (YEAR(Order Date)), en cada fila (MONTH(Order Date)).

![](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations1.png)

### Tabla (abajo)

El cálculo se realiza hacia abajo en la tabla y se reinicia tras cada división.

Por ejemplo, en la siguiente tabla, el cálculo se efectúa hacia abajo en las filas (MONTH(Order Date)), en cada columna (YEAR(Order Date)).

![](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations2.png)

### Tabla (a lo largo y abajo)

El cálculo se realiza a lo largo de la tabla en sentido horizontal y, después, hacia abajo.

Por ejemplo, en la siguiente tabla, el cálculo se efectúa horizontalmente a lo largo de las columnas (YEAR(Order Date)), baja una fila (MONTH(Order Date)) y, después, a lo largo de las columnas de nuevo en toda la tabla.

![](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations3.png)

### Tabla (abajo y a lo largo)

El cálculo se realiza hacia abajo en la tabla y, después, a lo largo.

Por ejemplo, en la siguiente tabla, el cálculo se efectúa hacia abajo en las filas (MONTH(Order Date)), a lo largo de una columna (YEAR(Order Date)) y, después, hacia abajo en las filas de nuevo.

![](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations4.png)

### Panel (abajo)

El cálculo se realiza hacia abajo en un panel entero.

Por ejemplo, en la siguiente tabla, el cálculo se efectúa hacia abajo en las filas (MONTH(Order Date)) de un solo panel.

![](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations5.png)

### Panel (a lo largo y abajo)

El cálculo se realiza a lo largo de un panel entero y, después, hacia abajo en el panel.

Por ejemplo, en la siguiente tabla, el cálculo se efectúa a lo largo de las columnas (YEAR(Order Date)) en el panel, baja una fila (MONTH(Order Date)) y, después, a lo largo de las columnas del panel de nuevo.

![](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations6.png)

### Panel (abajo y a lo largo)

El cálculo se realiza hacia abajo en un panel entero y, después, a lo largo del panel.

Por ejemplo, en la siguiente tabla, el cálculo se efectúa hacia abajo en las filas (MONTH(Order Date)) en el panel, se desplaza una columna a lo largo (YEAR(Order Date)) y, después, continúa hacia abajo de nuevo por el panel.

![](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations7.png)

### Celda

El cálculo se realiza dentro de una sola celda.

![](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations8.png)

### Dimensiones específicas

El cálculo se realiza solo con las dimensiones que especifique.

Por ejemplo, en la siguiente visualización las dimensiones Mes de fecha de pedido y Trimestre de fecha de pedido son los campos de direccionamiento (ya que están seleccionadas) y Año de fecha de pedido es el campo de división (puesto que no está seleccionado). Es decir, el cálculo transforma la diferencia de cada mes a lo largo de todos los trimestres de un año. El cálculo empieza de nuevo con cada año.

Tenga en cuenta que, si se seleccionan todas las dimensiones, toda la tabla entrará en el alcance.

![](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations11.png)

#### A nivel

La opción A nivel solo está disponible cuando se selecciona Dimensiones específicas en el cuadro de diálogo Cálculos de tablas y cuando se selecciona más de una dimensión en el campo situado justo debajo de las opciones de Calcular usando (es decir, cuando se ha definido más de una dimensión como campo de direccionamiento).

Esta opción no está disponible si está definiendo un cálculo de tablas con Calcular usando, porque esos valores establecen divisiones por posición. Sin embargo, con Dimensiones específicas, dado que la estructura visual y el cálculo de tablas no están necesariamente alineados, la opción A nivel está disponible para que pueda ajustar el cálculo.

Use este ajuste para establecer un salto (es decir, reiniciar el cálculo) en la vista, en función de una dimensión concreta. ¿En qué se diferencia esto de usar simplemente la dimensión para la división? De hecho, esto es una división, pero se realiza por posición en lugar de por valor, que es la forma en la que se define la división con las opciones de Calcular usando.

Estas son las opciones disponibles de la lista desplegable A nivel en el ejemplo anterior:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Más profundo</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Especifica que el cálculo se debe realizar al nivel de la granularidad más fina. Esta es la opción predeterminada.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Trimestre de fecha de pedido</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Especifica que el cálculo se debe realizar al nivel de trimestre.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Mes de fecha de pedido</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Especifica que el cálculo se debe realizar al nivel de mes.</p><p>&nbsp;</p></td></tr></tbody></table>

## Crear un cálculo de tabla

Para aprender a crear un cálculo de tabla, siga los pasos del ejemplo que verá a continuación. Si desea aprender a crear cálculos de tablas rápidos, consulte [Cálculos de tablas rápidos](https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations_quick.htm).

### Paso 1: crear la visualización

1. Abra Tableau y conéctese a la fuente de datos guardada **Sample-Superstore**.
2. Vaya a una nueva hoja de trabajo.
3. Desde el panel **Datos**, arrastre Fecha de pedido hasta el estante Filas. La dimensión se actualizará a **YEAR(Order Date)**.
4. En el estante Filas, haga clic con el botón derecho en YEAR(Order Date) y seleccione Trimestre.
5. En el estante Filas, haga clic en el icono + en QUARTER(Order Date). Se añadirá **MONTH(Order Date)** al estante.
6. Desde el panel **Datos**, en Dimensiones, arrastre Fecha de pedido al estante Columnas. La dimensión se actualizará a **YEAR(Order Date)** de nuevo.
7. En el panel **Datos**, arrastre Ventas hasta Texto en la tarjeta Marcas.

![](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations10.png)

### Paso 2: añadir el cálculo de tabla

1. En la tarjeta Marcas, haga clic con el botón derecho en SUM(Sales) y seleccione Añadir cálculo de tabla.
2. En el cuadro de diálogo Cálculo de tabla que se abre, siga estos pasos:

- Para **Tipo de cálculo**, seleccione Diferencia desde.  
    Para obtener más información sobre los tipos de cálculo de tabla que puede usar en Tableau y cómo puede configurarlos, consulte [Tipos de cálculo de tabla](https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations_definebasic_runningtotal.htm).
- Para **Calcular usando**, seleccione Tabla (a lo largo). Tenga en cuenta que, a medida que selecciona cómo efectuar el cálculo, la visualización se actualiza con indicadores visuales que le servirán de guía.  
    Para obtener más información acerca de estas opciones, consulte la sección [Conceptos básicos: direccionamiento y creación de divisiones](#Basics).
- Cuando haya terminado, haga clic en la X de la esquina superior del cuadro de diálogo Cálculo de tabla para salir de él.

El cálculo se aplica a los valores de la visualización.

#### Compruebe su trabajo.

![](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations9.gif)

## Editar un cálculo de tabla

Para editar un cálculo de tabla:

1. Haga clic con el botón derecho en la medida de la vista que tenga aplicada el cálculo de tabla y seleccione Editar cálculo de tabla.
2. En el cuadro de diálogo Cálculo de tabla que se abre, realice los cambios.
3. Cuando haya terminado, haga clic en la X de la esquina superior del cuadro de diálogo Cálculo de tabla para salir de él.

## Eliminar un cálculo de tabla

Para eliminar un cálculo de tabla:

- Haga clic con el botón derecho en la medida de la vista que tenga aplicada el cálculo de tabla y seleccione Borrar cálculo de tabla. Se eliminará el cálculo de tabla de la medida y la visualización se actualizará con los valores originales.

## Consulte también

[Cálculos de tablas](https://help.tableau.com/current/public/desktop/es-es/calculations_calculatedfields_understand_types.htm#Table)

[Cálculos de tablas rápidos](https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations_quick.htm)

[Tipos de cálculo de tabla](https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations_definebasic_runningtotal.htm)

## Otros artículos de esta sección