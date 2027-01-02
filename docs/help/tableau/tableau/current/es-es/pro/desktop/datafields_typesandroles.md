---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7390fdee0bb028f7959d2cf3c6e15272c294c9e3ad3ae6f86bf19c7c5b7b982e
title: Dimensiones y medidas, azul y verde
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/datafields_typesandroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 908588f51a679912743bc5b6dd60732a6d0ba559fdab1ce15ed5c38205bd7255
description: Understand dimensions and measures, and the blue (discrete) versus green (continuous) field roles.
---
[Saltar al contenido principal](#main-content)

# Dimensiones y medidas, azul y verde

Tableau identifica cada campo como una dimensión o medida en el panel Datos, según el tipo de datos que contiene el campo.Estos campos se utilizan para crear su análisis.

Para ver recursos y vídeos relacionados, consulte [Dimensiones y medidas frente a variables continuas y discretas](https://www.tableau.com/es-es/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables).

## Acerca de los roles y tipos de campos de datos

Los campos de datos se crean a partir de las columnas de la fuente de datos.A cada campo se le asigna automáticamente un tipo de datos (como un entero, cadena o fecha) y un rol (una dimensión discreta, medida continua o, con menos frecuencia, una dimensión continua o medida discreta).

- Las _dimensiones_ agrupan o segmentan los datos.Las dimensiones suelen contener valores cualitativos (por ejemplo, nombres, fechas o datos geográficos).Puede usar dimensiones para categorizar sus datos.Las dimensiones afectan al nivel de detalle de la vista.
- Las _medidas_ se agregan.Las medidas suelen contener valores numéricos cuantitativos que se pueden medir.Al arrastrar una medida a la vista, Tableau aplica una agregación en el campo.
    - Para obtener más información sobre la agregación, consulte [Lista de agregaciones predefinidas en Tableau](https://help.tableau.com/current/pro/desktop/es-es/calculations_aggregation.htm#AggFuncs) y [Funciones agregadas en Tableau](https://help.tableau.com/current/pro/desktop/es-es/calculations_calculatedfields_aggregate_create.htm).

### Campos azules y campos verdes

Tableau representa los datos de manera diferente en la vista en función de si el campo es discreto o continuo._Continuo_ y _discreto_ son términos matemáticos.

- _Continuo_ significa “formar un todo ininterrumpido, sin interrupción”.Estos campos están coloreados en verde.Cuando se coloca un campo continuo en el estante Filas o Columnas, se crea un eje en la vista.
- Un valor _Discreto_ es aquel "separado individualmente o distinto".Estos campos son de color azul.Cuando se coloca un campo discreto en el estante Filas o Columnas, se crea un encabezado en la vista.

### Tipos posibles de campos en Tableau

En esta tabla se muestran ejemplos del aspecto de cuatro tipos distintos de campos de la vista.Para obtener más información sobre la diferencia entre estos tipos de campo, consulte el vídeo de formación [Dimensiones y medidas frente a discretas y continuas](https://www.tableau.com/es-es/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables) (3 min).

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>Dimensiones discretas</td><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/discrete_dim.png" alt="Un botón azul con la etiqueta &quot;Nombre del producto&quot;"></td></tr><tr><td>Dimensiones continuas*</td><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/continuous_dim.png" alt="Un óvalo de dimensión continua de color verde."></td></tr><tr><td>Medidas discretas</td><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/discrete_meas.png" alt="Un botón azul etiquetado &quot;SUMA(Ganancias)&quot;"></td></tr><tr><td>Medidas continuas</td><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/continuous_meas.png" alt="Un óvalo de medida continua de color verde."></td></tr></tbody></table>

\* Las dimensiones que tienen el tipo de datos Cadena o Booleano no pueden ser continuas.Las fechas son la dimensión continua más común.

### Reconocer una medida

Una indicación visual cuando un campo es una medida es que la instancia del campo de la vista (conocido como "pill") se ha agregado con una función.La agregación se indica antes del nombre del campo, como por ejemplo `AVG([Age])`.

Pero hay excepciones:

- Las fechas suelen tener indicadores de granularidad, como "semana" en `WEEK([Order Date])` incluso cuando son dimensiones.
- A veces, las dimensiones se pueden agregar con agregaciones específicas como CNT o ATTR, lo que las convierte efectivamente en medidas.
- Los cálculos de tabla son medidas.Muestran un icono delta y pueden tener o no una agregación: ![](/tableau/current/es-es/pro/desktop/es-es/Img/field_tablecalc.png "Un indicador de campo verde con un icono de triángulo")
- Si toda la vista está desasociada, por definición los campos serán todos dimensiones.Para obtener más información, consulte [Cómo desasociar datos](https://help.tableau.com/current/pro/desktop/es-es/calculations_aggregation.htm#DisAggData).
- Si utiliza una fuente de datos multidimensional, los campos se agregarán a la fuente de datos y la agregación no se muestra en el óvalo.
    - Con una fuente de datos de cubo (multidimensional), las opciones para cambiar los roles de datos son limitadas.En Tableau Desktop, los cubos solo son compatibles con Windows.Aunque se pueden cambiar algunas medidas de continuas a discretas, por lo general no se pueden cambiar las funciones de los datos para los campos de fuentes de datos de cubo.Para obtener información relacionada, consulte [Fuentes de datos de cubo](https://help.tableau.com/current/pro/desktop/es-es/cubes.htm).

> [!TIP]
> 
> **Consejo:** Puede establecer la agregación predeterminada, así como otras propiedades y opciones para los campos.Para obtener información detallada sobre cómo personalizar los campos en el panel Datos, consulte [Organizar y personalizar campos en el panel Datos](https://help.tableau.com/current/pro/desktop/es-es/datafields_dwfeatures.htm), [Editar la configuración predeterminada de los campos](https://help.tableau.com/current/pro/desktop/es-es/datafields_fieldproperties.htm) y [Trabajar con campos de datos en el panel Datos](https://help.tableau.com/current/pro/desktop/es-es/datafields_understanddatawindow.htm).

## Ejemplos de campos continuos y discretos utilizados en una vista

Para obtener información detallada sobre cómo convertir campos a discretos o continuos, consulte [Convertir campos a discretos o continuos](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles_convertdisctocont.htm).

En el ejemplo de la izquierda, como el campo Cantidad está establecido en **Continuo**, crea un eje horizontal en la parte inferior de la vista.Gracias al campo verde y al eje puede ver que se trata de un campo continuo.

En el ejemplo de la derecha, el campo **Cantidad** es Discreto.Crea encabezados horizontales en lugar de un eje.Gracias al campo azul y a los encabezados horizontales puede ver que se trata de un campo discreto.

<table class="table--plain"><colgroup><col style="width: 417px;"><col style="width: 12px;"><col style="width: 420px;"></colgroup><tbody><tr><td style="text-align: center;">Campo de cantidad <b>continuo</b></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">Campo de cantidad <b>discreto</b></td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/cont_disct_1.png" alt="Un gráfico de líneas de ventas frente a la cantidad."></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/cont_disct_2.png" alt="Un gráfico de barras de ventas por volumen."></td></tr></tbody></table>

En ambos ejemplos, el campo **Ventas** está establecido en **Continuo**.Crea un eje vertical porque es continuo y se ha añadido al estante Filas.Si estuviera en el estante Columnas, se crearía un eje horizontal.La agregación SUM indica que es una medida.

La ausencia de una función de agregación en el nombre de campo **Cantidad** indica que se trata de una dimensión.

## Campos de dimensión en la vista

En muchos casos, los campos del área Dimensión son discretos al añadirlos a una vista, con el color de fondo azul.Las dimensiones de fecha y las numéricas pueden ser discretas o continuas; del mismo modo, todas las medidas pueden ser discretas o continuas.

Al arrastrar un campo de dimensiones discretas a Filas o Columnas, Tableau crea encabezados de columna o de fila.

![Dimensión Categoría con encabezados de columna para muebles, suministros de oficina y tecnología](/tableau/current/es-es/pro/desktop/es-es/Img/dim_meas1.png)

Después de arrastrar una dimensión a Filas o Columnas, puede convertir el campo en una medida.Haga clic en el campo, seleccione Medida y, a continuación, seleccione una agregación.Ahora, la vista tendrá un eje continuo en lugar de contener encabezados de columna o de fila y el campo será verde:

![Un gráfico de barras horizontales que muestra el eje continuo para un recuento de tres categorías](/tableau/current/es-es/pro/desktop/es-es/Img/dim_meas2.png)

Las dimensiones de fecha pueden ser discretas o continuas.Las dimensiones que contienen cadenas o valores booleanos no pueden ser continuas.

Tableau no agrega dimensiones.Para obtener información sobre los distintos tipos de agregación que puede llevar a cabo Tableau, consulte [Lista de agregaciones predefinidas en Tableau](https://help.tableau.com/current/pro/desktop/es-es/calculations_aggregation.htm#AggFuncs).

En las consultas de Tableau, las dimensiones de la vista se expresan en SQL como cláusulas "Agruparpor".

## Cómo afectan las dimensiones al nivel de detalle de la vista

El nivel de detalle de una vista hace referencia a la granularidad de los datos de las dimensiones y las medidas en la vista.

A medida que añade dimensiones a las Filas o Columnas, puede aumentar el número de marcas en la vista.

Para comprender por qué al añadir dimensiones aumenta el número de marcas en la vista, lleve a cabo lo siguiente:

1. Arrastre Segmento hasta Columnas.
    
    La barra de estado que se encuentra en la parte inferior de la ventana de Tableau indica que ahora hay tres marcas en la vista:
    
    ![La pestaña de fuente de datos muestra 3 marcas y una tabla de 1 fila por 3 columnas.](/tableau/current/es-es/pro/desktop/es-es/Img/add_dims1.png)
    
    Estas marcas contienen texto de marcador de posición, `Abc`, ya que ahora mismo solo está creando la estructura de la vista.
2. Arrastre Región hasta Columnas.
    
    Ahora hay 12 marcas.Tres valores en Segmento multiplicado por cuatro valores en Región da 12.
3. Arrastre \[Fecha de envío\] hasta Filas.
    
    El total es ahora de 57 marcas (tres segmentos por cuatro regiones en cinco años son 60, pero de tres posibles combinaciones no tenemos datos).
    
    Podríamos seguir añadiendo dimensiones a Filas y Columnas para ver que el número de marcas totales sigue aumentando.Codificar una dimensión mediante una propiedad en la tarjeta Marcas (como Color o Tamaño) aumenta el número de marcas sin agregar encabezados.El uso de dimensiones para determinar el desglose de marcas se conoce como establecer el _nivel de detalle_.
    
    Si se añade una dimensión a cualquiera de las siguientes ubicaciones en Tableau, se verá afectado el nivel de detalle:
    
    ![Los estantes y las secciones de visualización relacionadas con las expresiones LOD se resaltan en un dashboard de Tableau vacío.Las áreas resaltadas son páginas, columnas, filas, área de hoja y las siguientes marcas en la tarjeta Marcas: color, tamaño, etiqueta, detalle y ruta.](/tableau/current/es-es/pro/desktop/es-es/Img/calculations_lod_shelves.png)
4. Ahora la vista contiene 57 instancias independientes de `Abc`: la vista contiene una estructura, pero no tiene contenido.Arrastre Ventas a Texto para ver los valores.Ahora podemos decir que la vista está completa:
    
    ![Una hoja de cálculo de Tableau con una tabla de texto de la suma de ventas por segmento y región año tras año.](/tableau/current/es-es/pro/desktop/es-es/Img/add_dims2.png)

### Notas

- En algunos casos, al añadir una medida a la vista puede aumentar el número de marcas en la vista.Por ejemplo, con Ventas en Filas, el número de marcas es 57.Pero si Beneficio también se coloca en Filas, el número de marcas aumenta hasta 114.No obstante, esto no es lo mismo que cambiar el nivel de detalle de la vista.
- El número de marcas en la vista no siempre es lo mismo que multiplicar el número de miembros de cada dimensión.Existen varios motivos por los que el número de marcas podría ser inferior.Para forzar que se muestre una marca para cada combinación posible, puede Mostrar valores faltantes.Para obtener más información sobre cómo mostrar los valores faltantes, consulte [Mostrar u ocultar valores faltantes o filas y columnas vacías](https://help.tableau.com/current/pro/desktop/es-es/missing_values.htm).
    
    ![Menú contextual para un eje con opciones para conservar solo, excluir, ocultar, explorar en profundidad, formatear, rotar etiqueta, mostrar encabezado y mostrar valores faltantes.](/tableau/current/es-es/pro/desktop/es-es/Img/add_dims3.png)

## Campos de medida en la vista

Al arrastrar una medida a la vista, se agrega de forma predeterminada.El tipo de agregación varía en función del tipo de vista.Compruebe siempre la agregación y modifíquela si es necesario.Para obtener información detallada, consulte "Cambiar la agregación predeterminada" en [Editar la configuración predeterminada de los campos](https://help.tableau.com/current/pro/desktop/es-es/datafields_fieldproperties.htm).Para obtener más información detallada sobre la agregación, consulte [Agregación de datos en Tableau](https://help.tableau.com/current/pro/desktop/es-es/calculations_aggregation.htm).

Al arrastrar un campo continuo desde el Panel Datosa Filas o Columnas, Tableau crea un eje continuo para dicho campo.

![Un gráfico de barras horizontales que muestra las ventas por categorías de muebles, suministros de oficina y tecnología.](/tableau/current/es-es/pro/desktop/es-es/Img/dim_meas3.png)

Si hace clic en el campo y lo cambia a Discreto, los valores se convertirán en encabezados de columna.

![Tabla de datos de ventas discretas por categoría](/tableau/current/es-es/pro/desktop/es-es/Img/dim_meas4.png)

Tableau sigue agregando valores para el campo.Aunque ahora el campo es discreto, sigue siendo una medida y Tableau agrega medidas de forma predeterminada.

Si Tableau ha clasificado incorrectamente un campo como dimensión o medida puede convertirlo y modificar su rol.Si no es necesario agregar una medida (como ID numéricos), convierta el campo en una dimensión.

Para obtener información relacionada, consulte [Convertir una medida en una dimensión](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles_convertdimtomeas.htm).

Para obtener información detallada sobre cómo convertir campos a discretos o continuos, consulte [Convertir campos a discretos o continuos](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles_convertdisctocont.htm).

## Cómo cambian la vista los campos continuos y discretos

_Continuo_ y _discreto_ son términos matemáticos.Continuo significa "que constituye un todo íntegro, sin interrupción"; discreto significa "individualmente independiente y distinto".

Los campos pueden ser continuos o discretos.Al arrastrar un campo verde a Columnas o Filas, los valores son continuos y Tableau crea un eje.Al arrastrar un campo azul a Columnas o Filas, los valores son discretos y Tableau crea encabezados de columna o de fila.

### Los campos continuos generan ejes

Si un campo contiene valores que representan números que se pueden sumar, desglosar o promediar, se añade como campo de medición en el panel Datos la primera vez que se conecta a una fuente de datos.Tableau presupone que los valores son continuos.

Tableau muestra un eje al arrastrar un campo continuo a Filas o Columnas.Un eje es una línea de medida que muestra valores entre un mínimo y un máximo.Las reglas y los termómetros analógicos son ejemplos de objetos físicos que tienen un eje en este sentido.

Aunque haya etiquetas de valor en un eje continuo (0, 0,5, ...3.0 en la siguiente imagen), no es necesario que las marcas de datos se alineen con estas marcas de verificación.Por ejemplo, en esta imagen, la barra azul llega a 6,940 en el eje horizontal, y no a 7.

![Un gráfico de barras que representa las calificaciones promedio de IMDb](/tableau/current/es-es/pro/desktop/es-es/Img/dim_meas5.png)

El número de valores potenciales para los campos continuos no se puede prever.Por ejemplo, si tiene un campo denominado Puntuaciones y los valores iniciales son 1, 3, 3,5, 3,6 y 4, eso son cinco valores distintos.Pero si trae Calificaciones a Filas, el valor agregado es un valor sexto (3.02) que no existía hasta que agregó el campo a la vista.Y si después aplicara un filtro que eliminara dos de los valores iniciales, la media cambiaría a un valor diferente.Y si después cambiara la agregación...Ya capta la idea.El número de valores potenciales, si no infinito, es inmenso.

El hecho de que un campo contenga números no quiere decir que dichos valores sean continuos.Los códigos postales representan el paradigma clásico: aunque normalmente están formados totalmente por números, son valores de cadenas que no se deben sumar ni tampoco se debe calcular su media.Si Tableau asigna un campo de este tipo como medida al panel Datos, arrástrelo a un área Dimensiones para cambiarlo a una dimensión.

### Los campos discretos crean encabezados

Si un campo contiene valores que no son números, se identifica como una dimensión en el panel Datos.Tableau trata los valores como discretos.

Tableau crea encabezados al arrastrar un campo discreto a Columnas o Filas.Los valores individuales de un campo discreto se convierten en los encabezados de fila o de columna.

### Campos discretos y campos continuos en los filtros

- Al soltar un campo de dimensión discreta en el estante Filtros, Tableau le solicita que seleccione qué miembros del campo discreto se van a incluir en la vista.
    
    ![La pestaña General en el cuadro de diálogo Configuración de filtro.](/tableau/current/es-es/pro/desktop/es-es/Img/cont_disct4.png)
- Al soltar un campo de fecha en Filtros, el resultado puede ser un filtro discreto o un filtro continuo.Para obtener más información, consulte [Filtrar fechas](https://help.tableau.com/current/pro/desktop/es-es/filtering.htm#FilterDates).
- Cuando coloca una medida continua en Filtros, Tableau primero le solicita que elija una agregación para el filtro.
- Al soltar una dimensión continua en Filtros (que no sea una fecha), Tableau le solicita que especifique cómo filtrar la serie continua de valores.

Para obtener más información sobre cómo filtrar distintos tipos de campos, consulte [Arrastrar dimensiones, medidas y campos de fecha al estante Filtros](https://help.tableau.com/current/pro/desktop/es-es/filtering.htm#Drag).

### Campos discretos y campos continuos en Color

Al soltar un campo discreto en Color, en la tarjeta Marcas, Tableau usa una paleta categórica con un color asignado a cada valor del campo.

Al soltar un campo continuo en Color, Tableau usa una leyenda cuantitativa con una serie continua de colores.

Para obtener más información sobre las paletas de colores, consulte [Paletas de colores y efectos](https://help.tableau.com/current/pro/desktop/es-es/viewparts_marks_markproperties_color.htm).