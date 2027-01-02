---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8091c08f77e4837bd97fe28600c8e0d1608082352f4198460de63e3da8ce39ce
title: Crear mapas que muestren valores cuantitativos en Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_howto_symbol.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_howto_symbol.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 654da4d40187f985b43a3266cd3044db1361c879c5b36cee39ba6edd688ca07e
description: Create proportional symbol maps that show quantitative values for locations.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear mapas que muestren valores cuantitativos en Tableau

En Tableau Desktop puede crear mapas que muestren valores cuantitativos. Estos tipos de mapas se llaman mapas de símbolos proporcionales.

Los mapas de símbolos proporcionales son perfectos para mostrar valores cuantitativos de ubicaciones individuales. Pueden mostrar uno o dos valores cuantitativos por ubicación (un valor codificado con tamaño y, en caso necesario, otro codificado con color). Por ejemplo, puede representar los terremotos registrados entre 1981 y 2014 en todo el mundo y asignarles un tamaño en función de su magnitud. También se puede aplicar color a los puntos de datos por magnitud para un mayor detalle visual.

![Un mapa que muestra los epicentros de los terremotos y los límites de las placas.](/tableau/current/es-es/public/desktop/es-es/Img/maps_symbol6.png)

En este tema se muestra un ejemplo de cómo crear un mapa de símbolos proporcionales. Siga el ejemplo para obtener información sobre cómo configurar la fuente de datos y crear la vista para un mapa de símbolos proporcionales.

## Su fuente de datos

Para crear un mapa de símbolos proporcionales, la fuente de datos debe incluir los siguientes tipos de información:

- Valores cuantitativos
- Coordenadas de latitud y longitud o nombres de ubicación (si Tableau los reconoce)

También se recomienda que los datos contengan valores muy distintos; en caso contrario; los símbolos tendrán prácticamente el mismo tamaño en la vista.

La tabla siguiente es un fragmento de la fuente de datos Earthquake incluida en el [Libro de trabajo de ejemplo Crear mapas de símbolos proporcionales en Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) de Tableau Public. Contiene columnas para la magnitud del terremoto y la magnitud elevada a diez, además de columnas para los valores de latitud y longitud. También contiene una columna para la fecha y otra para el identificador del terremoto para mayor claridad y organización.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Earthquake Date Time</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitud</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitude^10</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitud</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitud</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/1/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">centennial19730101114235</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6,00000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">17.488.747,04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-35,570</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-15,427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/2/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730102005320300_66</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5,50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">25.329.516,21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-9,854</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">117,427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/3/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730103022942800_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,80000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6.492.506,21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1,548</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">126,305</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/4/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730104003142000_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3.405.062,89</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,305</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-29,272</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/5/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730105003948200_36</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4,70000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5.259.913,22</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0,683</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-80,018</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">1/6/73</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">pde19730106061852300_83</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4,90000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7.979.226,63</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">-22,354</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-69,310</td></tr></tbody></table>

## Bloques de diseño de mapas básicos:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Estante Columnas</b>:</td><td><i>Longitud</i> (medida continua, rol geográfico de longitud asignado)</td></tr><tr><td><b>Estante Filas</b>:</td><td><i>Latitud</i> (medida continua, rol geográfico de latitud asignado)</td></tr><tr><td><b>Detalle</b>:</td><td>Uno o más campos de dimensión</td></tr><tr><td><b>Tamaño</b>:</td><td>Un campo de medida (agregado)</td></tr><tr><td><b>Tipo de marca</b>:</td><td><i>Automático</i></td></tr></tbody></table>

## Crear la vista de mapa

Para poner en práctica este ejemplo, descargue el [Libro de trabajo de ejemplo Crear mapas de símbolos proporcionales en Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map) de Tableau Public y ábralo en Tableau Desktop.

1. Abra una nueva hoja de trabajo.
2. En el panel Datos, haga doble clic en **Latitud** y, a continuación, en **Longitud**.
    
    El campo Latitude se añade al estante Filas y el campo Longitude, al estante Columnas. Se crea una vista de mapa con un punto de datos.
3. En el panel Datos, arrastre **ID** hasta Detalles en la tarjeta Marcas. Si se muestra un diálogo de advertencia, haga clic en Añadir todos los miembros.
    
    Se añade un nivel de detalle inferior a la vista.
    
    ![Un mapa global que muestra la ubicación de los terremotos.](/tableau/current/es-es/public/desktop/es-es/Img/maps_symbol1.png)
4. En el panel Datos, arrastre un **Magnitude^10** a Tamaño en la tarjeta Marcas.
    
    Observe que para codificar el tamaño se usa el campo Magnitude^10 en lugar del campo Magnitude. Esto es así porque Magnitude^10 contiene un intervalo más amplio de valores, de modo que las diferencias entre los distintos valores pueden apreciarse visualmente.
    
    ![Un mapa de puntos de los Estados Unidos.](/tableau/current/es-es/public/desktop/es-es/Img/maps_symbol4.png)
    
    El mapa de símbolos proporcionales ya está terminado. Los puntos de datos más grandes representan terremotos de mayor magnitud, mientras que los más pequeños representan terremotos de menor magnitud.
    
    En muchos casos, esto es todo lo que se necesita para mostrar valores cuantitativos de ubicaciones individuales. Sin embargo, dado que en este caso hay demasiados puntos de datos en la vista, se necesita más detalle visual para poder diferenciar entre las distintas magnitudes de los terremotos y detectar tendencias.
5. En el panel Datos, arrastre **Magnitude** hasta Color en la tarjeta Marcas.
6. En la tarjeta marcas, haga clic en Color \> Editar colores.
7. En el cuadro de diálogo Editar colores, haga lo siguiente:

- Haga clic en la lista desplegable de colores y seleccione la paleta Naranja-azul divergente de la lista.
- Seleccione Color escalonado y escriba 8.
    
    De este modo se crean ocho colores: cuatro tonos de naranja y cuatro tonos de azul.
- Seleccione Invertido.
    
    De este modo se invierte la paleta, con lo que el naranja representa una magnitud mayor que el azul.
- Haga clic en Avanzado, seleccione Centro y escriba **7**.
    
    De este modo se cambia la paleta de colores y se garantiza que todos los terremotos con una magnitud superior a 7,0 se mostrarán en color naranja, mientras que los terremotos con una magnitud inferior a 7,0 se mostrarán en azul.
- Haga clic en Aceptar.

9. En la tarjeta Marcas, haga clic en Color de nuevo y haga lo siguiente:

- Para **Opacidad**, introduzca el valor **70 %**.
- En Efectos, haga clic en el menú desplegable **Borde** y seleccione un color de borde azul oscuro.

La vista de mapa se actualiza con los nuevos colores. Los puntos de color naranja oscuro representan terremotos con magnitudes mayores, mientras que los puntos de datos de color azul oscuro representan terremotos con magnitudes inferiores. La opacidad de las marcas es de un 70 %, por lo que puede ver dónde se superponen los puntos de datos.

![Un mapa del mundo con marcas codificadas con tamaño y color para mostrar las magnitudes de los terremotos.](/tableau/current/es-es/public/desktop/es-es/Img/maps_symbol2.png)

13. En la tarjeta Marcas, haga clic con el botón derecho en el campo **ID** y seleccione Ordenar.
14. En el cuadro de diálogo Ordenar, haga lo siguiente:

- Para Ordenar por, seleccione Campo, haga clic en el menú desplegable y seleccione **Magnitud**.
- En Orden de organización, seleccione Descendente.
- Haga clic en Aceptar.

Con esto se ordenan los puntos de datos en la vista, de modo que las magnitudes mayores se muestran en la parte superior.

Su mapa de símbolos proporcionales está ahora completo.

![Un mapa del mundo con marcas codificadas con tamaño y color para mostrar las magnitudes de los terremotos.](/tableau/current/es-es/public/desktop/es-es/Img/maps_symbol3.png)

## Ubicación de los puntos y significado de los atributos

Es importante señalar que, en ocasiones, los símbolos de un mapa se pueden malinterpretar y considerar que representan un área geográfica real. Por ejemplo, si tiene una vista de mapa que muestra los cráteres producidos por impactos contra la corteza terrestre en Norteamérica y dimensiona cada símbolo por el diámetro (en kilómetros) del área de impacto, puede obtener un mapa con un aspecto similar a este:

![Un mapa de puntos de los Estados Unidos con marcas codificadas por tamaño.](/tableau/current/es-es/public/desktop/es-es/Img/maps_symbol5.png)

En este caso en concreto, podría interpretarse muy fácilmente que el tamaño de estos puntos de datos representa el área de geográfica real de los cráteres. El público puede asumir que la mayoría del suroeste de Montana, un estado de EE. UU., quedó destruida por un cráter, algo que no es preciso. UU., se encuentra dentro de un cráter, lo que no es cierto.

Para evitar confusiones, puede ser útil incluir anotaciones o explicaciones sobre lo que representa el tamaño. En casos como este, para evitar malinterpretaciones puede ser útil incluir anotaciones o explicaciones sobre qué representa realmente el tamaño, aunque parezca obvio.

## Consulte también:

[Conceptos de la creación de mapas en Tableau](https://help.tableau.com/current/public/desktop/es-es/maps_build.htm)

[Asignar funciones geográficas](https://help.tableau.com/current/public/desktop/es-es/maps_geographicroles.htm)