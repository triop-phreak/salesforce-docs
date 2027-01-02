---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42063a0ea43bcc6aaa639d88fc652be6e587051bb556339bd293a05fa8b3597d
title: Ordenar datos en una visualización
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/sortgroup_sorting_computed_howto.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/sortgroup_sorting_computed_howto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: edc809ee5ebfb4ac4614b7948c32b1f7b914476d1242b976652a9bc04dce0e15
description: Sort data in a Tableau visualization using axis, header, or toolbar options.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Ordenar datos en una visualización

Hay muchas maneras de ordenar datos en Tableau.En una visualización, los datos se pueden ordenar mediante opciones de un solo clic desde un eje, encabezado o etiqueta de campo.En el entorno de creación, otras opciones son la ordenación manual en cabeceras y leyendas, el uso de los iconos de ordenación de la barra de herramientas o la ordenación desde el menú Ordenar.

> [!TIP]
> 
> **Consejo**: Para explorar por su cuenta, descargue el [libro de trabajo](https:\\mkt.tableau.com\Help\Sorting.twbx) utilizado en estos ejemplos (requiere Tableau Desktop).

## Ordenar rápidamente desde un eje, encabezado o etiqueta de campo

Hay varias maneras de ordenar una visualización con los botones de ordenación de un solo clic.

En todos los casos, **un** clic ordena de forma descendente, **dos** clics ordenan de forma ascendente y **tres** clics anulan la ordenación.

![Ordenar las ubicaciones de los iconos en una visualización.](/tableau/current/es-es/public/desktop/es-es/Img/sort_quicksorticons.png)

Ordenar los iconos que aparecen en una etiqueta de campo (tonalidad), un encabezado (verde claro) o un eje (métrica A)

La ordenación se actualizará si los datos subyacentes varían.

### Ordenar desde un eje

1. Sitúe el cursor sobre un eje numérico para que aparezca el icono de ordenación.
2. Haga clic en el icono para ordenar.

![Ordenar desde un eje.](/tableau/current/es-es/public/desktop/es-es/Img/sort_fromaxis.png)

Ordenar: el color se ordena dentro de cada tonalidad en orden decreciente de la Métrica A

En este ejemplo, la ordenación se aplica a **Color** (ordenando las filas) en función de los valores de la **Métrica A**. Si hay dimensiones jerárquicas como Tonalidad > Color, la ordenación se aplica a la dimensión más interna.En este ejemplo, **Color** ordenará dentro de **Hue**.El magenta oscuro no puede ordenarse en la parte superior de la visualización porque debe permanecer dentro del panel de la tonalidad Morada.

### Ordenar desde un encabezado

1. Sitúe el cursor sobre un encabezado para que aparezca el icono de ordenación.También puede hacer clic en un encabezado para que aparezca su descripción emergente, que incluye opciones de ordenación.
2. Haga clic en el icono para ordenar.

![Ordenar desde un encabezado.](/tableau/current/es-es/public/desktop/es-es/Img/sort_fromheader.png)

Ordenar: los materiales están dispuestos en orden decreciente de la Métrica B para Verde.

En este ejemplo, el orden se aplica a **Material** (ordenando las columnas Pintura, Tela y Papel) en función de los valores de Métrica B para Verde, ya que ese encabezado se utilizó para el orden.

### Ordenar desde una etiqueta de campo

1. Sitúe el cursor sobre una etiqueta de campo para que aparezca el icono de ordenación.
    
    El icono de ordenación para una etiqueta de campo es ligeramente distinto del de un encabezado o un eje.La opción predeterminada es la ordenación alfabética, pero también hay un menú que permite ordenar según un campo de la vista.
    
    ![Menú Ordenar desde una etiqueta de campo.](/tableau/current/es-es/public/desktop/es-es/Img/sort_fieldlabelmenu.png)
2. Haga clic en el icono A-Z ![Un icono que muestra una A apilada sobre una Z con una flecha hacia abajo junto a las letras](/tableau/current/es-es/public/desktop/es-es/Img/icon_sort_az.png) para ordenar alfabéticamente.O bien, haga clic en el menú para seleccionar un campo por el que ordenar.El icono cambia al icono de la barra y puede hacer clic en él para ordenar.

![Ordenar desde una etiqueta de campo.](/tableau/current/es-es/public/desktop/es-es/Img/sort_fromfieldlabel.png)

Orden: las tonalidades se ordenan de forma descendente en función de la Métrica B.

En este ejemplo, la ordenación se aplica a la dimensión exterior (Tonalidad) en función del total de la Métrica B. (La Métrica B se agrega para todos los colores dentro de cada tonalidad y ese valor combinado determina cómo se ordena Tonalidad.Por lo tanto, Morado es el primero, luego Verde y luego Azul).

### Iconos de ordenación que faltan

Si no aparecen los iconos de ordenación, es posible que esta funcionalidad esté apagada o que no sea posible ordenar la vista.Los iconos de ordenación no están disponibles en los ejes de los diagramas de dispersión o para los cálculos de tablas.Por ejemplo, los diagramas de dispersión no pueden ordenarse desde un eje numérico porque las posiciones de las marcas queda totalmente determinada por los datos.

## Opciones de ordenación durante la creación

En un entorno de creación, hay opciones adicionales disponibles.

### Ordenar desde la barra de herramientas

1. Seleccione la dimensión que desea ordenar.
    
    Si no selecciona un campo antes de ordenar, el comportamiento predeterminado es ordenar la dimensión más profunda.
2. Seleccione el botón de ordenación apropiado (ascendente o descendente) en la barra de herramientas.

![Ordenar filas desde la barra de herramientas.](/tableau/current/es-es/public/desktop/es-es/Img/sort_fromtoolbar.gif)

En este ejemplo, la ordenación se aplica a **Tonalidad**, a menos que se seleccione el campo **Material** antes de la ordenación.La ordenación de la barra de herramientas también se aplica a la medida más a la izquierda, en este caso Métrica B. Para ordenar por Métrica A, invierta el orden de Métrica en el estante Columnas o utilizar otro método de ordenación.Este ejemplo demuestra el efecto de ordenar por Material.El tono se elimina de la vista.

### Ordenar mediante arrastrar y soltar

Para ordenar manualmente, seleccione un encabezado en una visualización o en una leyenda y arrástrelo a la ubicación correcta; una línea negra gruesa indica dónde soltar el encabezado.

![Ordenar en una leyenda arrastrando y soltando.](/tableau/current/es-es/public/desktop/es-es/Img/sort_legend.png)

**Nota:** La ordenación en una leyenda también cambia el orden de las marcas, no solo la forma en que se muestra la leyenda.Lo que se encuentre más abajo en la leyenda se convierte en la marca inferior de la visualización. Esto puede significar más cerca del eje o del encabezado, o incluso por debajo, en los diagramas de dispersión y otros tipos de visualización que pueden tener marcas superpuestas.

### Ordenar campos específicos en la visualización

Tableau usa la biblioteca actual de componentes internacionales para Unicode (ICU) para determinar el orden de clasificación.Puede personalizar la ordenación mediante el menú Ordenar para campos específicos.El menú de ordenación no está disponible para medidas continuas.

1. Haga clic con el botón derecho (Windows) o haga clic con la tecla Ctrl presionada (Mac) en el campo que desea ordenar y seleccione Ordenar.
2. Seleccione una opción Ordenar por y configure el comportamiento:

- Orden de fuente de datos: ordena los datos en función de cómo están ordenados en la fuente de datos.Por lo general, para las fuentes de datos relacionales suele ser el orden natural.El orden natural es un orden alfabético en el que los números de varios dígitos se tratan como un solo carácter.Por ejemplo, la clasificación natural pone 2 antes que 19 porque 2 es menor que 19, mientras que la clasificación alfabética pone 19 antes que 2 porque 1 es menor que 2.
    
    Si usa una fuente de datos de cubo multidimensional, el orden de la fuente de datos es el orden jerárquico definido de los miembros de una dimensión.
- Alfabético: ordena los datos alfabéticamente.Esta ordenación distingue entre mayúsculas y minúsculas, pone \[A-Z\] antes que \[a-z\] y trata los dígitos individualmente (es decir, 19 viene antes de 2).
    
    Para crear una clasificación que no distingue entre mayúsculas y minúsculas, cree un campo calculado utilizando las funciones UPPER() o LOWER() para eliminar la variación en la capitalización.Para obtener más información, consulte [Funciones de cadena](https://help.tableau.com/current/public/desktop/es-es/functions_functions_string.htm).
- Campo le permite especificar el valor de campo usado para determinar el orden de clasificación.El campo no tiene por qué usarse en la visualización.También puede seleccioanar una agregación para el campo de ordenación.Las opciones de agregación disponibles dependen del tipo de campo.
- Manual le permite seleccionar un valor y desplazarlo a la posición deseada, ya sea arrastrándolo por la lista o utilizando las flechas de la derecha.
- Anidado le permite seleccionar el valor de campo que utilizado para determinar el orden de clasificación.El campo no tiene por qué usarse en la visualización.También puede seleccioanar una agregación para el campo de ordenación.Las opciones de agregación disponibles dependen del tipo de campo.

## Ordenaciones anidadas

Cuando los valores a ordenar se encuentran en varios paneles, hay dos maneras de ordenar: anidada y no anidada (o comparativa).En la siguiente imagen, los tres valores de **Tonalidad** se dan para los tres **Materiales**.La ordenación anidada considera los valores de forma independiente por panel, y no como una agregación entre paneles.

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>Anidada</td><td>No anidada</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/sort_nested.png" alt="Una ordenación anidada."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/sort_nonested.png" alt="Una ordenación no anidada."></td></tr><tr><td><p>Una ordenación anidada considera cada panel de forma independiente y ordena las filas por panel.</p><p>Morado se ordena encima de Verde para Tela y Papel, pero por debajo de Verde para Pintura.</p></td><td><p>Una ordenación no anidada considera el valor entre paneles y tendrá el mismo orden de valores en todos los paneles.</p><p>Morado queda encima de Verde en todos los materiales porque, en la agregación, Morado es más alto que Verde.</p></td></tr><tr><td>Las ordenaciones anidadas parecen correctas dentro del contexto del panel, pero no transmiten información agregada sobre la comparación global de los valores.</td><td>Las ordenaciones no anidadas pueden parecer incorrectas en un solo panel, pero transmiten de forma consistente la comparación global de los valores agregados.</td></tr><tr><td>Ordenar desde un eje produce una ordenación anidada de manera predeterminada.</td><td>La ordenación a partir de una etiqueta de campo produce una clasificación no anidada de manera predeterminada.</td></tr></tbody></table>

**Nota:** Al crear una ordenación anidada, la ordenación se heredará al profundizar en las dimensiones.Por ejemplo, una ordenación anidada en Tonalidad se aplicará a Color.

Si una dimensión se ha colocado en el mismo estante que una medida, esta tendrá un eje en la vista para cada valor de la dimensión.Usar el icono de ordenación de ejes generará una clasificación anidada específicamente para ese valor.

![Una ordenación de ejes anidados.](/tableau/current/es-es/public/desktop/es-es/Img/sort_nestedaxes.png)

En esta situación, se añade un campo adicional al cuadro diálogo del menú de ordenación para la dimensión ordenada.Para dejar de desglosar la ordenación según este valor, desmarque la casilla Filtrar por.

![Un filtro de ordenación anidado.](/tableau/current/es-es/public/desktop/es-es/Img/sort_nestedfilterby.png)

## Explicación de las ordenaciones «incorrectas»

Es fácil pensar que una vista está mal ordenada cuando, en realidad, lo que sucede es que la lógica de ordenación no está clara.Una vista con una ordenación anidada, cuando se espera una ordenación no anidada (o viceversa), puede percibirse como incorrecta.La ordenación cuando hay varios paneles también puede producir resultados que parecen desordenados.

Por ejemplo, esta vista puede parecer que no está ordenada, cuando en realidad está ordenada por la Métrica A en Tonalidad.

![Una vista ordenada por tono.](/tableau/current/es-es/public/desktop/es-es/Img/sort_incorrect1.png)

Simplificar la vista hace que la clasificación resulte más obvia.

![Una vista simplificada ordenada por tono.](/tableau/current/es-es/public/desktop/es-es/Img/sort_incorrect2.png)

Situar el cursor sobre los iconos de ordenación para ver esta, o simplificar temporalmente la vista, puede ayudar a clarificar lo que sucede.

## Borrar ordenaciones

Puede ordenar datos de muchas áreas de una vista.A veces puede ser útil borrar todos los tipos a la vez.

Para eliminar la ordenación según un campo específico, haga clic con el botón derecho del ratón para abrir el menú y seleccione Borrar ordenación.

Para eliminar todas las ordenaciones de la vista, abra el menú junto al icono Borrar hoja de la barra de herramientas y seleccione Borrar ordenaciones.O, desde el menú Hoja de trabajo, haga clic en Borrar > Ordenaciones.

## Eliminar la capacidad de ordenar

Como autor, puede desactivar los iconos de ordenación en el contenido publicado.Puede ser útil para preservar la ordenación actual tal y como la diseñó.Vaya al menú Hoja de trabajo y desactive la opción Mostrar controles de ordenación.Los iconos de ordenación no aparecerán cuando un consumidor de la vista sitúe el cursor sobre un eje, encabezado o etiqueta de campo.

Ocultar las etiquetas de campo, los encabezados o el eje también eliminará los iconos de ordenación.