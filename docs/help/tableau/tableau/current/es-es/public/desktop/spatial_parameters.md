---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4339b306cbc163cf2ebca674262b868e7d31f46ccc7c7de40291155f8284bb4
title: Parámetros y operadores espaciales
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/spatial_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/spatial_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb43db0bd496ccceb936377fd95770d96c64ca7d32da7eb00068d4febe9a8c40
description: Create spatial parameters and use spatial operators in calculations.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Parámetros y operadores espaciales

## Parámetros espaciales

Puede crear un parámetro espacial para utilizar en cálculos a partir de datos espaciales. Puede cargar parámetros espaciales desde una fuente de datos o puede utilizar texto conocido (WKT) para crear parámetros espaciales en Tableau. Un parámetro espacial puede ser un punto, un polígono, un multipolígono, una línea o una colección homogénea de estos tipos. Use parámetros espaciales de la misma manera que utiliza otros parámetros en Tableau, como controles de parámetros, acciones de parámetros y valores dinámicos.

A partir de Tableau 25.2, puede usar un parámetro de área de visualización de mapa dinámico para establecer un parámetro de valor de datos espaciales en el rectángulo que es la ventana gráfica del mapa. Esta función le permite crear visualizaciones de mapa más interactivas y con mayor capacidad de respuesta. Para obtener más información, consulte [Parámetros de área de visualización de mapa.](https://help.tableau.com/current/pro/desktop/es-es/Map_Viewport_Parameters.htm)

**Nota:** Los parámetros espaciales solo se pueden crear con campos de datos espaciales, como coordenadas de latitud y longitud. No se pueden crear con campos de cadena de texto. Por ejemplo, un campo de país es una cadena de texto que tiene una función geográfica aplicada, pero sigue siendo una cadena de texto.

### Crear un parámetro espacial

Para crear un parámetro desde el panel Datos:

1. Haga clic en la flecha desplegable en la esquina superior derecha y seleccione Crear parámetro.
    
    Alternativamente, puede hacer - clic derecho en un campo y seleccionar Crear parámetro.  
      
    ![Cuadro de diálogo para crear un parámetro.](/tableau/current/es-es/public/desktop/es-es/Img/parameter_create.png)
2. En el cuadro de diálogo Crear parámetro, asigne un nombre al parámetro espacial.
3. Abra el menú desplegable Tipo de datos y seleccione Espacial.  
      
    ![Menú desplegable de tipo de datos en el cuadro de diálogo para crear un parámetro con el tipo espacial resaltado.](/tableau/current/es-es/public/desktop/es-es/Img/spatialtype_parameter.png)
4. En Valores permitidos, seleccione Todo o Lista.  
    Seleccione Lista para completar los valores mediante WKT o desde un campo. Para los parámetros de dominio de lista, recomendamos utilizar un alias al nombrar su parámetro. Por ejemplo, en lugar de nombrar su parámetro espacial POINT(-73.9856 40.7484079), llámelo Empire State Building. El uso de un alias solo está disponible para los parámetros del dominio de lista.
5. Abra el menú desplegable junto a Agregar valores desde y seleccione un campo. También puede escribir los valores WKT directamente en la cuadrícula.
6. Seleccione Aceptar.

El parámetro espacial aparece en la parte inferior del panel Datos, en la sección Parámetros.

### Visualizar sus parámetros espaciales

Para visualizar el parámetro espacial, utilice el parámetro en un cálculo.

1. Seleccione Análisis > Crear campo calculado.
2. En el editor de cálculo que se abre, póngale un nombre al campo calculado.
3. En el Editor de cálculos, arrastre el parámetro y suéltelo en la fórmula.
4. Seleccione Aceptar.

El nuevo campo calculado se añade al panel Datos. Tiene un = delante del icono del tipo de datos para mostrar que es un campo calculado. Ahora puede visualizar su parámetro colocándolo en una capa de mapa o haciendo doble clic en el óvalo.

Puede cambiar los valores de los parámetros mediante un control de parámetro, una acción de parámetro o un parámetro dinámico.

### Mostrar un control de parámetro espacial en la visualización

Un control de parámetros es una tarjeta de hoja de trabajo que modifica el valor del parámetro. Los controles de parámetros se parecen a las tarjetas de filtro en que contienen controles que modifican la vista.

Para abrir el control de parámetro espacial, haga clic con el botón secundario (Control + clic en Mac) en el parámetro en el panel Datos y seleccione Mostrar parámetro.  
  
![Menú contextual de parámetros con opción para mostrar parámetros resaltados.](/tableau/current/es-es/public/desktop/es-es/Img/parameter_save.png)  

El control de parámetros espaciales se puede utilizar de varias maneras diferentes. Como control de escritura, puede escribir WKT para establecer el valor de su parámetro o puede escribir el alias del parámetro. También puede utilizar controles de lista o desplegables para ver sus parámetros espaciales.

Para obtener más información sobre los parámetros y cómo utilizarlos, consulte [Crear parámetros](https://help.tableau.com/current/pro/desktop/es-es/parameters_create.htm).

## Operadores espaciales

A partir de la versión 24.3 de Tableau, puede utilizar operadores espaciales en un cálculo.

Para obtener más información sobre los campos calculados y cómo usarlos, consulte [Crear un campo calculado simple en Tableau](https://help.tableau.com/current/pro/desktop/es-es/calculations_calculatedfields_formulas.htm).

### Crear un campo calculado utilizando un operador espacial

1. En una hoja de trabajo de Tableau, seleccione Análisis > Crear campo calculado.
2. En el editor de cálculo que se abre, póngale un nombre al campo calculado.
3. En el Editor de cálculos, utilice un operador espacial en la fórmula.
    
    Por ejemplo: UNION(\[Geometría\])
4. Seleccione Aceptar.

El nuevo campo calculado se añade al panel Datos con un icono ![Signo igual e icono de globo terráqueo para indicar un campo calculado espacialmente.](/tableau/current/es-es/public/desktop/es-es/Img/spatialcalculatedfieldlogo_28x15.png) delante del icono del tipo de datos para indicar que es un campo calculado usado con un operador espacial.

### Operadores espaciales disponibles en Tableau

#### DIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operador</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>DIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definición</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcula las porciones de regiones restantes cuando todas las regiones en el segundo argumento se eliminan del primer argumento en áreas que se superponen. Descarta regiones del segundo argumento en áreas que no se superponen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ejemplo</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/spatialoperator_difference.png" alt="Diagrama de Venn con solo el lado izquierdo lleno y no el medio, junto a dos áreas geográficas que muestran solo la diferencia entre ambas."></p></td></tr></tbody></table>

#### INTERSECTION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operador</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>INTERSECTION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definición</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcula y devuelve las porciones de regiones en el segundo argumento que se superponen a las regiones en el primer argumento.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ejemplo</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/spatialoperator_intersection.png" alt=""></p></td></tr></tbody></table>

#### SYMDIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operador</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>SYMDIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definición</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcula cualquier parte de las regiones del segundo argumento que se superpongan con las regiones del primer argumento y descarta ambas. Devuelve las porciones restantes de las regiones de ambos argumentos.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ejemplo</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/spatialoperator_symdifference.png" alt="Diagrama de Venn con la porción central descartada junto a un mapa de dos conjuntos de datos espaciales con el área superpuesta descartada."></p></td></tr></tbody></table>

#### UNION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Operador</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>UNION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Definición</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><strong>Unión monádica (un parámetro) </strong></p><p>Sintáxis: <code>Union (Spatial)</code></p><ul><li><p>Puntos y cadenas de línea: Devuelve la entrada original.</p></li><li><p>Polígonos: Calcula la unión espacial, disolviendo todos los polígonos distintos de un multipolígono en polígonos más grandes dondequiera que se superpongan. Devuelve un multipolígono (que puede constar de un polígono).</p></li></ul><p><strong>Unión diádica (dos parámetros) </strong></p><p>Sintáxis: <code>Union (Spatial, Spatial)
</code></p><ul><li><p>Puntos y cadenas de línea: Combina todos los elementos de cada tipo de ambos parámetros.</p></li><li><p>Polígonos: Realiza la unión espacial, disolviendo todos los polígonos de ambos parámetros en polígonos más grandes allí donde se superponen. Devuelve un multipolígono (que puede constar de un polígono).</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ejemplo</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/es-es/Img/spatialoperator_union.png" alt="Un mapa del estado de Washington con todas las ciudades indicadas por su propio polígono junto a un contorno del estado de Washington después de utilizar el operador espacial de unión en un campo calculado."></p></td></tr></tbody></table>