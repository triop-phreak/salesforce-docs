---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d08db9ae8e4a2a3967208f60920ed87498c9e2c32319ecb4d6d7ab01105a5bd5
title: Comprender la descripción emergente para modelos de datos de relaciones multifactor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/datasource_mfr_relatedness_messages.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/datasource_mfr_relatedness_messages.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 087ff8ceddbfdb52d6c76fc91304065a1082bfc8e2c5fd10b6e4719598b95e86
description: Interpret field relatedness tooltips in multi-fact relationship data models.
products:
  - Tableau Desktop
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Comprender la descripción emergente para modelos de datos de relaciones multifactor

**Nota**: Para fuentes de datos de tabla única o fuentes de datos de tabla de base única, todas las tablas están relacionadas. Todo lo que aparece en esta página hace referencia a múltiples fuentes de datos de la tabla base.

## Relación a nivel de campo

Los modelos de datos con múltiples tablas base tienen mucha flexibilidad en cuanto a cómo las tablas pueden relacionarse (o no) entre sí. La relación de la _tablas_ es una constante basada en el modelo de datos. Sin embargo, la relación de _campos_ en una visualización depende de qué campos están activos (es decir, qué campos se utilizan en los estantes de las hojas de cálculo como campos). En el nivel de una visualización única, Tableau evalúa los campos activos en pares para determinar [cómo se relacionan entre sí](https://help.tableau.com/current/pro/desktop/es-es/datasource_mfr_multiple_base_tables.htm#fieldlevel).

Un icono no relacionado ![icono no relacionado](/tableau/current/es-es/public/desktop/es-es/Img/mfr_icon_unrelated.png) en un campo significa que no está relacionado con al menos otro campo en la visualización. Este icono puede aparecer en un campo de un estante o en el panel Datos. (En algunos casos, puede haber un icono relacionado ![](/tableau/current/es-es/public/desktop/es-es/Img/MFR_icon_related.png "icono de parentesco").) Al pasar el cursor sobre el icono, se abre una descripción emergente con más información. Hay diferentes mensajes para diferentes tipos de relación de campos:

- Pares dimensión-dimensión no relacionados
- Pares dimensión-medida no relacionados
- Dimensión de anexo
- Pares de filtros no relacionados

> [!TIP]
> 
> **Consejo**: En Tableau, las dimensiones agregadas, como ATTR(dimensión) o MIN(dimensión), funcionan como medidas.

Los mensajes también varían ligeramente dependiendo de si el campo está en uso en un estante o en el panel Datos.

- **En un estante**: la descripción emergente sobre herramientas de los óvalos en los estantes proporciona información sobre cómo se relacionan entre sí los campos de la visualización y qué impacto tiene eso en la forma en que Tableau calcula los resultados.
- **En el panel Datos**: la descripción emergente de los campos en el panel Datos proporciona información sobre qué _sucedería_ si ese campo se agregara a la visualización. Los campos en el panel Datos también pueden dejar de resaltarse con texto gris claro si no están relacionados con ningún campo en la visualización.

Hay varias funcionalidades que pueden agregarse al comentario del campo, como cálculos de tablas y comentarios proporcionados por el usuario. Toda esta información se muestra en una descripción emergente unificada.

![](/tableau/current/es-es/public/desktop/es-es/Img/unified_tooltip.png "Descripción emergente de un campo con información sobre la relación, cálculos de tablas y un comentario de usuario")

### Conozca su modelo de datos

Siempre que trabaje con un modelo de datos que contenga relaciones multifactor, resulta útil consultar el modelo periódicamente. Utilice la opción [Ver modelo de datos](https://help.tableau.com/current/pro/desktop/es-es/viewdatamodel.htm) (Hoja de trabajo > Ver modelo de datos) para abrir un cuadro de diálogo con el modelo de datos al que puede hacer referencia mientras está en una pestaña de la hoja.

Los ejemplos de este tema se basan en un modelo de datos con dos tablas base, Clases y Clubes, y dos tablas compartidas, Estudiantes y Habitaciones.

![un modelo de datos con dos tablas base, Clases y Clubes, y una tabla compartida, Estudiantes](/tableau/current/es-es/public/desktop/es-es/Img/mfr_basic_4table_model.png)

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"></colgroup><tbody><tr><td><p><b>Clases</b></p></td><td><p><b>Clubes</b></p></td><td><p><b>Estudiantes</b></p></td><td><b>Habitaciones</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/mfr_ex_viewdata_classes_r.png" alt="Ver datos para la tabla Clases, que muestra tres campos y sus valores"></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/mfr_ex_viewdata_clubs_r.png" alt="Ver datos de la tabla Clubes, que muestra tres campos y sus valores"></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/mfr_ex_viewdata_students_r.png" alt="Ver datos de la tabla Estudiantes, que muestra tres campos y sus valores"></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/mfr_ex_viewdata_rooms_r.png" alt="Ver datos de la tabla Habitaciones, que muestra tres campos y sus valores"></td></tr><tr><td><p>Campos:</p><ul><li><b>Clase</b>, una dimensión con valores de Conceptos básicos de anidación, Canciones avanzadas, Vuelo para novatos y Llamadas de alarma 101</li><li><b>Habitación</b>, una dimensión utilizada para relacionarse con la tabla Habitaciones</li><li><b>Alumno</b>, una dimensión utilizada para relacionarse con la tabla Estudiantes</li><li><b>Longitud</b>, una medida</li></ul></td><td><p>Campos:</p><ul><li><b>Club</b>, una dimensión con valores de Fotografía, Viajes, Malabares, Arte y Primeros Auxilios</li><li><b>Habitación</b>, una dimensión utilizada para relacionarse con la tabla Habitaciones</li><li><b>Alumno</b>, una dimensión utilizada para relacionarse con la tabla Estudiantes</li><li><b>Deudas</b>, una medida</li></ul></td><td><p>Campos:</p><ul><li><b>En autobús</b>, una dimensión con valores de sí o no</li><li><b>Estudiante</b>, una dimensión con valores de Finch, Cardinal, Sparrow, Robin y Jay. Se utiliza para relacionarse con tablas base.</li><li><b>Edad</b>, una medida</li></ul></td><td><p>Campos:</p><ul><li><b>Habitación</b>, una dimensión con valores de cedro, aliso, arce, abeto y madroño.</li><li><b>Sucursales</b>, una medida</li></ul></td></tr></tbody></table>

## Par dimensión-dimensión no relacionado

Las dimensiones no relacionadas pueden estar unidas cruzadas, lo que puede dar como resultado combinaciones de miembros de dimensiones en los encabezados que no reflejan combinaciones reales de datos en las tablas subyacentes.

El mensaje para un par dimensión-dimensión no relacionado es:

- **En un estante**: Las dimensiones no relacionadas muestran todas las combinaciones posibles de valores. No relacionado con: _<list of dimensions>_
- **En el panel Datos**: Si se utiliza, esta dimensión mostrará todas las combinaciones posibles de valores con dimensiones no relacionadas: _<lista de dimensiones>_
- **Atenuado en el panel Datos**: Esta dimensión no está relacionada con ninguna dimensión de la visualización. Si se utiliza, mostrará todas las combinaciones posibles de valores con otras dimensiones no relacionadas.

Y para un filtro no relacionado, el mensaje es:

- **En la visualización**: Este campo no está filtrado por filtros no relacionados: _<filtros>_
- **En el panel Datos**: Si se utiliza, este campo será ignorado por filtros no relacionados: _<filtros>_

Las uniones cruzadas pueden ser operaciones costosas que impactan negativamente el rendimiento. Por este motivo, Tableau también muestra un [Cuadro de diálogo de advertencia de relación](https://help.tableau.com/current/public/desktop/es-es/datasource_mfr_multiple_base_tables.htm#Relatedn) si agrega una dimensión no relacionada a la visualización.

## Dimensión de anexo

Si bien existen razones analíticamente relevantes para visualizar únicamente dimensiones no relacionadas, un "camino de rosas" común para el análisis con múltiples tablas base es utilizar también una dimensión de anexo. En presencia de una dimensión de anexo, las dimensiones no relacionadas ya no están unidas de forma cruzada, sino que están unidas externamente. Las uniones externas aún pueden introducir valores nulos, pero los encabezados de los miembros de dimensión se reducen de cada combinación posible a combinaciones que son relevantes para al menos un lado de la unión externa. Tampoco tienen el mismo potencial de impacto en el rendimiento que las uniones cruzadas. Si no hay otros problemas de relación que requieran un icono no relacionado, una dimensión de anexo muestra un icono relacionado ![](/tableau/current/es-es/public/desktop/es-es/Img/MFR_icon_related.png "icono relacionado").

El mensaje para una dimensión de anexo es:

- **En un estante**: Esta dimensión anexa los siguientes campos: _<lista de campos>_
- **En el panel Datos**: Si se utiliza, esta dimensión anexará los siguientes campos: _<lista de campos>_
- **Atenuado en el panel Datos**: _no se aplica, el anexo solo ocurre en una visualización_

Comparación de dimensiones no relacionadas con dimensiones anexadas

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>No relacionado: unión cruzada</p></td><td><p>Anexado: unión externa de uniones internas intermedias.</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/mfr_tt_unrelateddims.png" alt="Una unión cruzada con una fila para cada combinación de Clase y Club"><p><span class="caption">Una visualización que muestra una unión cruzada de Clase y Club con filas para cada combinación de Canciones avanzadas/Llamadas de alarma 101/Vuelo para novatos/Conceptos básicos de anidación con arte/Primeros auxilios/Malabarismo/Fotografía. </span></p></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/mfr_tt_unrelateddimsstitched_252.png" alt="Una unión externa de los resultados de la estudiante-clase y estudiante-club."><p><span class="caption">Visualización que muestra los resultados de una unión externa de la unión interna Estudiante-Clase y la unión interna Estudiante-Club. No todas las combinaciones de clases y clubes están representadas, y hay filas para estudiantes y clubes sin clase.</span></p></td></tr></tbody></table>

## Par dimensión-medida no relacionado

Para obtener información sobre cómo se calculan los valores de medida y por qué es importante la relación de las dimensiones, consulte [Un aparte sobre cómo se calculan los valores de las medidas](#computemeasures).

El mensaje de la medida es:

- **En un estante**: Esta medida no se puede desglosar por dimensiones no relacionadas: _<lista de dimensiones>_.
- **En el panel Datos**: Si se utiliza, esta medida no se desglosará por dimensiones no relacionadas: _<lista de dimensiones>_
- **Atenuado en el panel Datos**: Esta medida no está relacionada con ninguna dimensión de la visualización. Si se utiliza, no se desglosará.

El mensaje para la dimensión es:

- **En un estante**: Esta dimensión no puede desglosar medidas no relacionadas: _<lista de medidas>_
- **En el panel Datos**: Si se utiliza, esta dimensión no desglosará las medidas no relacionadas: _<lista de medidas>_
- **Atenuado en el panel Datos**: Esta dimensión no está relacionada con ninguna medida de la visualización. Si se utiliza, no desglosará los valores de las medidas.

Y para un filtro no relacionado, el mensaje es:

- **En la visualización**: Este campo no está filtrado por filtros no relacionados: _<filtros>_
- **En el panel Datos**: Si se utiliza, este campo será ignorado por filtros no relacionados: _<filtros>_

El resultado en una visualización es un valor repetido para la medida en los valores de la dimensión no relacionada. Este comportamiento es similar a cuando se utiliza una expresión LOD para establecer el nivel de agregación de una medida en un nivel de detalle diferente de la granularidad nativa de la visualización. Una dimensión no relacionada está esencialmente EXCLUIDA del cálculo del valor agregado de la medida.

![](/tableau/current/es-es/public/desktop/es-es/Img/mfr_measures_repeated.png "Una visualización donde el valor de las cuotas está vinculado al club y los clubes se repiten en todas las clases.")

## Aún no relacionado

Los campos con relaciones potenciales se denominan [Aún no relacionado](https://help.tableau.com/current/pro/desktop/es-es/datasource_mfr_multiple_base_tables.htm#notyet) y se evalúan como no relacionados en la visualización. [Resolver](https://help.tableau.com/current/pro/desktop/es-es/datasource_mfr_multiple_base_tables.htm#resolve) campos que aún no están relacionados se realiza de manera diferente a la resolución de campos que realmente no están relacionados (que solo se pueden unir), por lo que la descripción emergente indica por qué se consideran no relacionados.

El mensaje de la dimensión depende de si aún no está relacionada con otra dimensión, medida o filtro.

- Para un par dimensión-dimensión, el mensaje para la dimensión es: 
    - **En un estante**: Las dimensiones no relacionadas muestran todas las combinaciones posibles de valores. Esta dimensión aún no está relacionada con lo siguiente y, por lo tanto, se trata como si no estuviera relacionada con él: _<lista de dimensiones>_
    - **En el panel Datos**: Si se utiliza, esta dimensión aún no estará relacionada con lo siguiente y, por lo tanto, se trata como si no estuviera relacionada con él: _<lista de dimensiones>_
- Para un par dimensión-medida, el mensaje para la dimensión es: 
    - **En un estante**: Esta dimensión aún no está relacionada con lo siguiente y, por lo tanto, no se puede desglosar: _<lista de medidas>_
    - **En el panel Datos**: Si se utiliza, esta dimensión aún no estará relacionada con lo siguiente y, por lo tanto, no lo desglosará: _<lista de medidas>_
- Para un par dimensión-filtro, el mensaje para la dimensión es: 
    - **En un estante**: Este campo aún no está relacionado con estos filtros y, por lo tanto, lo ignoran: _<lista de filtros>_
    - **En el panel Datos**: Si se utiliza, este campo aún no estará relacionado con y, por lo tanto, será ignorado por los filtros no relacionados: _<lista de filtros>_

El mensaje de la medida depende de si aún no está relacionada con una dimensión o un filtro.

- Para un par medida-dimensión, el mensaje para la medida es: 
    - **En un estante**: Esta medida aún no está relacionada con lo siguiente y, por lo tanto, no se puede desglosar por lo siguiente: _<lista de dimensiones>_
    - **En el panel Datos**: Si se utiliza, esta medida aún no estará relacionada con lo siguiente y, por lo tanto, no se desglosará por lo siguiente: _<lista de dimensiones>_
- Para un par de medida-filtro, el mensaje para la medida es: 
    - **En un estante**: Este campo aún no está relacionado con estos filtros y, por lo tanto, lo ignoran: _<lista de filtros>_
    - **En el panel Datos**: Si se utiliza, este campo aún no estará relacionado con y, por lo tanto, será ignorado por los filtros no relacionados: _<lista de filtros>_

Para obtener información sobre cómo se calculan los valores de medida y por qué es importante la relación de las dimensiones, consulte [Un aparte sobre cómo se calculan los valores de las medidas](#computemeasures).

## Relacionado ambiguamente

Los campos con más de una relación activa posible se denominan [Relacionados ambiguamente](https://help.tableau.com/current/pro/desktop/es-es/datasource_mfr_multiple_base_tables.htm#ambigufully) y se evalúan como no relacionados en la visualización. [Resolver](https://help.tableau.com/current/pro/desktop/es-es/datasource_mfr_multiple_base_tables.htm#resolve) campos relacionados ambiguamente se realiza de forma diferente a la resolución de campos verdaderamente no relacionados (que solo se pueden unir), por lo que la descripción emergente indica por qué se consideran no relacionados.

El mensaje para la dimensión es:

- **En un estante**: Esta dimensión está relacionada ambiguamente con lo siguiente y, por lo tanto, no se puede desglosar: _<lista de medidas>_
- **En el panel Datos**: Si se utiliza, esta dimensión estará relacionada ambiguamente con lo siguiente y, por lo tanto, no lo desglosará: _<lista de medidas>_

El mensaje de la medida depende de si la ambigüedad es con una dimensión o un filtro.

- Para un par medida-dimensión, el mensaje para la medida es: 
    - **En un estante**: Esta medida está relacionada ambiguamente con lo siguiente y, por lo tanto, no se puede desglosar por lo siguiente: _<lista de dimensiones>_
    - **En el panel Datos**: Si se utiliza, esta medida estará relacionada ambiguamente con lo siguiente y, por lo tanto, no se desglosará por lo siguiente: _<lista de dimensiones>_
- Para un par de medida-filtro, el mensaje para la medida es: 
    - **En un estante**: Esta medida está relacionada ambiguamente con estos filtros y, por lo tanto, lo ignoran: _<lista de filtros>_
    - **En el panel Datos**: Si se utiliza, esta medida estará relacionada de forma ambigua con los siguientes filtros y, por lo tanto, la ignoran: _<lista de filtros>_

Para obtener información sobre cómo se calculan los valores de medida y por qué es importante la relación de las dimensiones, consulte [Un aparte sobre cómo se calculan los valores de las medidas](#computemeasures).

## Medir desde una tabla compartida

Cuando se utiliza una dimensión de una tabla compartida (como Estudiantes), se anexan las dimensiones de tablas que de otro modo no estarían relacionadas (como Clases y Clubes). ¿Pero qué pasa si en lugar de una dimensión utilizamos una medida de la tabla Estudiantes? Las medidas no se pueden anexar.

![un modelo de datos con dos tablas base, Clases y Clubes, y una tabla compartida, Estudiantes](/tableau/current/es-es/public/desktop/es-es/Img/mfr_basic_3table_model.png)

En un caso donde hay dimensiones no relacionadas visualizadas juntas, la medida no se puede desglosar por esas dimensiones simultáneamente. (Para obtener información sobre cómo se calculan los valores de medida y por qué es importante la relación de las dimensiones, consulte [Un aparte sobre cómo se calculan los valores de las medidas](#computemeasures). En este caso, tratamos la medida como si no estuviera relacionada con la combinación de dimensiones, aunque estaría relacionada con cualquiera de las dimensiones individualmente.

Para resolver este tipo de ambigüedad y evitar que la medida tenga alcance de tabla, se podrían unir las dimensiones no relacionadas o se podrían eliminar una o más dimensiones hasta que haya una ruta de relación clara para agregar la medida.

### Ninguna dimensión está relacionada entre sí

El mensaje de una medida compartida entre dimensiones no relacionadas es:

- **En un estante**: Esta medida solo se puede desglosar por una de estas dimensiones a la vez: _<lista con viñetas de dimensiones>_
- **En el panel Datos**: Si se utiliza, esta medida solo se puede desglosar por una de estas dimensiones a la vez: _<lista con viñetas de dimensiones>_

El mensaje para cada dimensión es:

- **En un estante**: Esta dimensión no puede desglosar la medida _<medida>_ en combinación con los siguientes grupos de dimensiones: _<lista con viñetas de dimensiones>_
- **En el panel Datos**: Si se utiliza, esta dimensión no puede desglosar la medida _<medida>_ en combinación con los siguientes grupos de dimensiones: _<lista con viñetas de dimensiones>_

### Algunas dimensiones están relacionadas entre sí

Si algunas de las dimensiones están relacionadas entre sí, las dimensiones relacionadas podrían desglosar la medida sin la presencia de la dimensión no relacionada. Es útil saber si alguna de las dimensiones está relacionada entre sí. (Por ejemplo: Si se crea una visualización con dimensiones relacionadas Dim1 y Dim2 y una dimensión DimA que no está relacionada con ninguna de ellas, una medida de la tabla compartida no está relacionada con las tres dimensiones por igual. Dim1 y Dim2 no entran en conflicto entre sí, pero ambas entran en conflicto con DimA. Para resolver el problema eliminando campos, puede eliminar solo DimA o tanto Dim1 como Dim2).

En esta situación, las dimensiones se enumeran en grupos en el mensaje de la descripción emergente.

El mensaje de la medida compartida entre grupos de dimensiones no relacionadas es:

- **En un estante**: Esta medida solo se puede desglosar por uno de los siguientes grupos de dimensiones a la vez: _<lista con viñetas de dimensiones>_
- **En el panel Datos**: Si se utiliza, esta medida solo se puede desglosar por uno de los siguientes grupos de dimensiones a la vez: _<lista con viñetas de dimensiones>_

El mensaje para cada dimensión es:

- **En un estante**: Esta dimensión no puede desglosar la medida _<medida>_ en combinación con los siguientes grupos de dimensiones: _<lista con viñetas de dimensiones>_
- **En el panel Datos**: Si se utiliza, esta dimensión no puede desglosar la medida _<medida>_ en combinación con los siguientes grupos de dimensiones: _<lista con viñetas de dimensiones>_

## Medida relacionada

Cuando una medida está relacionada con algunas dimensiones de la visualización pero no con otras, la medida puede tener un mensaje adicional en la descripción emergente que explica con qué dimensiones está relacionada. Esto puede ayudar a explicar cómo se agrega la medida. Este mensaje solo aparece cuando la medida tampoco está relacionada con una dimensión de la visualización. De lo contrario, el comportamiento estándar es que la medida se agregue al nivel de detalle de sus medidas relacionadas.

El mensaje de la medida es:

- **En un estante**: Esta medida se agrega al nivel de detalle de las dimensiones relacionadas: _<dimensiones en la visualización relacionadas con la medida>_
- **En el panel Datos**: Si se utiliza, esta medida se agregará al nivel de detalle de las dimensiones relacionadas: _<dimensiones en la visualización relacionadas con la medida>_

Este mensaje tiene como objetivo ayudar a identificar qué dimensión o dimensiones se consideran cuando se calcula el valor de la medida. Para obtener información sobre cómo se calculan los valores de medida y por qué es importante la relación de las dimensiones, consulte [Un aparte sobre cómo se calculan los valores de las medidas](#computemeasures).

## Filtros

La relación también se evalúa para los campos en el estante Filtros en comparación con los campos que de otro modo estarían activos en la visualización.

Aparece un icono y una descripción emergente cuando un filtro no está relacionado con al menos un campo de la visualización. Tanto el campo de filtro como el campo de la visualización tienen descripción emergente.

El mensaje de un filtro es: 

- **Filtro no relacionado**: Este filtro no se aplica a campos no relacionados: _<campos>_
- **Filtro ambiguo**: Este filtro ignora las siguientes medidas porque está relacionado de forma ambigua con ellas: _<lista de medidas>_
- **Filtro aún no relacionado**: Este filtro ignora los siguientes campos porque aún no está relacionado con ellos: _<lista de campos>_

El comportamiento de los filtros también depende de su relación con otros campos de la visualización. Un filtro no afecta los valores de los campos con los que no está relacionado. A menos que el filtro esté configurado sin valores (excluyendo todo o no incluyendo nada), la visualización permanecerá sin cambios para cualquier campo que no esté relacionado con el filtro. Sin embargo, al anular la selección de todas las opciones del filtro se devolverá una visualización en blanco.

![Una visualización con un filtro no relacionado que muestra que anular la selección de opciones en el control de filtro interactivo no afecta a la visualización](/tableau/current/es-es/public/desktop/es-es/Img/mfr_tt_unrelatedfilter.png)

Dos capturas de pantalla de una visualización con un filtro no relacionado que muestran que anular la selección de opciones en el control de filtro interactivo no afecta a la visualización

Los campos relacionados se filtran como se esperaba. En una visualización más compleja con una combinación de campos relacionados y no relacionados (como en un contexto de anexo), el filtro solo afectará a los valores relacionados con el campo del filtro.

## Un aparte sobre cómo se calculan los valores de las medidas

Cuando una medida no está relacionada con una dimensión, no se puede desglosar por los miembros de esa dimensión (es decir, no se puede desglosar la duración promedio de una clase por club cuando los clubes no tienen una duración de clase). En cambio, la medida se agregará en un nivel diferente al de los encabezados de miembros de la dimensión en la vista.

Terminología para dimensiones y medidas

En Tableau, las _medidas_ son _agregaciones_: se agregan hasta la _granularidad_ establecida por las _dimensiones_ de la vista. Por tanto, el valor de una medida depende del contexto de las dimensiones. Por ejemplo, “cantidad de cajas de cereal” depende de si nos referimos al inventario total o al número de cajas por marca.

Las _dimensiones_ suelen ser campos categóricos, como país o marca. En Tableau, las dimensiones establecen la granularidad o el _nivel de detalle_ de la vista. Normalmente queremos agrupar nuestros datos en marcas según alguna combinación de categorías. Las dimensiones que utilizamos para construir la vista determinan cuántas marcas tenemos.

La _agregación_ se refiere a la forma de combinar los datos. La agregación predeterminada de Tableau es SUM. Puede cambiar la agregación a otras opciones, como Promedio, Mediana, Conteo distinto, Mínimo, etc. La _granularidad_ se refiere a qué tan detallada o desglosada está la medida, lo cual está controlado por las dimensiones relacionadas. A menos que la granularidad de la medida sea a nivel de fila (también conocida como desagregada), su valor debe agregarse.

#### Ejemplo

![una tabla de valores para el número de cajas de cereal, en cinco marcas y tres tamaños de cajas](/tableau/current/es-es/public/desktop/es-es/Img/mfr_ex_cereal_rawdata.png)

**¿Cuál es el valor del "número de cajas de cereal"?**

Bueno, depende del tipo de agregación y de la granularidad establecida por las dimensiones.

- Agregaciones:
    - Suma (o total)
    - Promedio
- Granularidad:
    - Alcance de tabla/totalmente agregado (las barras azules en el ejemplo)
    - Desglosado por la dimensión **Marca** (las barras de colores en el ejemplo)

![Un panel con cuatro visualizaciones, una para el número sumado de cajas con alcance de tabla (54), otra con el número promedio de cajas con alcance de tabla (6) y luego versiones de esas dos desglosadas por las cinco marcas.](/tableau/current/es-es/public/desktop/es-es/Img/mfr_ex_cereal.png)

### El valor de una medida sigue a los miembros de la dimensión

El valor de una medida está determinado por las dimensiones a las que está relacionada. Una medida sin una dimensión relacionada tiene ámbito de tabla. Una medida con una dimensión relacionada se desglosa por los miembros de la dimensión relacionada (es decir, el valor de la medida se calcula para cada miembro de la dimensión). Si los miembros de una dimensión relacionada se repiten debido a la presencia de una dimensión no relacionada, los valores de la medida se repiten en función de los miembros de su dimensión.

1. Una medida sin dimensión tiene como ámbito de tabla su valor general.
    
    ![](/tableau/current/es-es/public/desktop/es-es/Img/mfr_measures_tablescoped.png)
2. Una medida, en la presencia de una dimensión no relacionada exclusivamente, tiene un ámbito de tabla y se repite para los miembros de la dimensión no relacionada.
    
    ![](/tableau/current/es-es/public/desktop/es-es/Img/mfr_measures_tablescoped_unrelated.png)
3. Una medida en presencia de una dimensión relacionada se desglosa de forma más granular y su valor se calcula por miembro de la dimensión relacionada.
    
    ![](/tableau/current/es-es/public/desktop/es-es/Img/mfr_measures_broken_down.png)
4. Una medida, en presencia de una dimensión no relacionada y una dimensión relacionada, se descompone según la dimensión con la que está relacionada. Siempre que se repitan esos miembros de dimensión relacionados para dimensiones no relacionadas, el valor de la medida sigue junto con su miembro de dimensión relacionado.
    
    ![](/tableau/current/es-es/public/desktop/es-es/Img/mfr_measures_broken_down_and_repeated.png)
    
    Debido a que las cuotas son por club, el valor de las cuotas de cada club se repite cada vez que se repite ese club.