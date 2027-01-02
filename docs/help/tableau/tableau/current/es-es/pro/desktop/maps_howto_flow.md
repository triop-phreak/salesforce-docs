---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 551f9d62c5db0ad3f18027b491147f1f15701c211dea16c0461d18bd5a4d04bc
title: Crear mapas que muestren una ruta a lo largo del tiempo en Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/maps_howto_flow.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/maps_howto_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08a3a965ec238c8af88ae96c0f941184c58d44a06af05564f8a96ad500a5eb37
description: Create flow (path) maps that show movement over time, such as a storm path.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear mapas que muestren una ruta a lo largo del tiempo en Tableau

En Tableau Desktop puede crear mapas que muestren una ruta a lo largo del tiempo de forma similar al ejemplo siguiente. Estos tipos de mapas se llaman mapas de flujo o de ruta.

Los mapas de flujo son perfectos si se quiere mostrar a dónde ha ido un objeto de interés con el tiempo, por ejemplo, la ruta de una tormenta.

En este tema se muestra cómo crear un mapa de flujo mediante un ejemplo. Siga el ejemplo que se muestra a continuación para obtener información sobre cómo configurar la fuente de datos y crear la vista para un mapa de flujo.

![mapa de flujo Tableau](/tableau/current/es-es/pro/desktop/es-es/Img/flow_maps1.png)

## Su fuente de datos

**Nota:** A partir de la versión 10.4 de Tableau, puede conectarse a archivos espaciales que contengan geometrías lineales. Si dispone de datos espaciales con geometrías lineales, es posible que no tenga que llevar a cabo los siguientes pasos. Para obtener información acerca de cómo crear un mapa mediante datos espaciales con geometrías lineales, consulte [Crear mapas de Tableau a partir de archivos espaciales](https://help.tableau.com/current/pro/desktop/es-es/maps_shapefiles.htm)

Para crear un mapa de flujo, la fuente de datos debe incluir los siguientes tipos de información:

- Coordenadas de latitud y longitud para todos los puntos de datos de una ruta
- Una columna para definir el orden para conectar los puntos (puede ser información de fecha o números aplicados manualmente, como 1, 2, 3, 4, 5)
- Un identificador exclusivo para cada ruta
- Suficientes puntos de datos para conformar cada ruta en una línea

Por ejemplo, la tabla siguiente es un fragmento de la fuente de datos Storm incluida en el [Libro de trabajo de ejemplo Crear mapas de flujo en Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) de Tableau Public. Contiene datos sobre las rutas de tormentas y tiene columnas **Latitud** y **Longitud**, **Fecha** y **Nombre de tormenta**. En este ejemplo, la columna Fecha se usa como un orden para conectar los puntos de datos, mientras que la columna Nombre de tormenta se emplea como identificador exclusivo de cada ruta.

Aunque en este ejemplo solo se muestran algunos puntos de datos de la tormenta PAKHAR, la fuente de datos real tiene suficientes entradas para proporcionar una ruta detallada de cada tormenta registrada en 2012.

Observe que la tabla también incluye dos columnas opcionales: Cuenca y Velocidad del viento. Estos campos se pueden usar para filtrar rápidamente y para agregar detalle visual a la vista. Verá cómo en la sección [Crear la vista de mapa](#Build).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Nombre de tormenta</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Fecha</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitud</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Longitud</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Cuenca</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Velocidad del viento (kt)</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 0:00:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115.700</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacífico occidental</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 6:00:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115.400</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacífico occidental</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 12:00:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115.100</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacífico occidental</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 18:00:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114.800</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacífico occidental</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/27/12 0:00:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114.500</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pacífico occidental</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3/27/12 6:00:00 AM</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">9.4000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">114.300</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pacífico occidental</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">35</td></tr></tbody></table>

## Bloques de diseño de mapas básicos:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Estante Columnas</b>:</td><td><i>Longitud</i> (medida continua, rol geográfico de longitud asignado)</td></tr><tr><td><b>Estante Filas</b>:</td><td><i>Latitud</i> (medida continua, rol geográfico de latitud asignado)</td></tr><tr><td><b>Detalle</b>:</td><td><i>Dimensión</i> (identificador exclusivo para cada ruta)</td></tr><tr><td><b>Ruta</b>:</td><td><i>Campo de datos</i> o <i>campo de orden</i> para definir el orden para conectar los puntos de datos</td></tr><tr><td><b>Tipo de marca</b>:</td><td><i>Línea</i></td></tr></tbody></table>

## Crear la vista de mapa

Para poner en práctica este ejemplo, descargue el [Libro de trabajo de ejemplo Crear mapas de flujo en Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet) de Tableau Public y ábralo en Tableau Desktop.

1. Abra una nueva hoja de trabajo.
2. En el panel **Datos**, en Medidas, haga doble clic en **Latitud** y **Longitud**.
    
    Los campos Latitud y Longitud se añaden a los estantes Columnas y Filas y se crea una vista de mapa con un punto de datos.
3. Desde Dimensiones, arrastre **Nombre de tormenta** a Detalle en la tarjeta Marcas.
    
    La vista de mapa se actualiza con un punto de datos de cada tormenta de la fuente de datos. En los siguientes pasos, se limitarán las tormentas a aquellas ocurridas en el Océano Pacífico occidental en 2012.
4. Desde Dimensiones, arrastre **Fecha** al estante Filtros.
5. En el cuadro de diálogo Filtrar campo \[Fecha\] que aparece, seleccione Años y haga clic en Siguiente.
6. En el cuadro de diálogo Filtrar \[Año de Fecha\] que aparece, haga clic en 2012y luego en Aceptar.
    
    La vista de mapa se actualiza para mostrar solo las tormentas ocurridas en 2012.
7. Desde Dimensiones, arrastre Cuenca al estante Filtros.
8. En el cuadro de diálogo Filtrar campo \[Cuenca\] que aparece, seleccione **Pacífico occidental** y haga clic en Aceptar.
    
    La vista de mapa se actualiza para mostrar solo las tormentas ocurridas en la parte occidental del Océano Pacífico.
    
    ![Un mapa con círculos azules distribuidos a lo largo del Océano Pacífico occidental que representan la ubicación de las tormentas.](/tableau/current/es-es/pro/desktop/es-es/Img/flow_maps2.png)
9. En la tarjeta Marcas, haga clic en la lista desplegable de tipo de marca y seleccione Línea.
    
    ![Menú desplegable en la tarjeta Marcas ampliado para mostrar varias opciones de tipo de gráfico, con el gráfico de líneas seleccionado.](/tableau/current/es-es/pro/desktop/es-es/Img/flow_maps3.png)
    
    En la tarjeta Marcas aparece un botón Ruta y la vista de mapa se actualiza con una línea que conecta cada punto de datos.
    
    ![Un mapa de las trayectorias de las tormentas en el este de Asia en 2012.](/tableau/current/es-es/pro/desktop/es-es/Img/flow_maps4.png)
10. Desde Dimensiones, arrastre **Fecha** a Ruta en la tarjeta Marcas.
    
    La línea desaparece. Esto se debe a que el campo Fecha está establecido en años discretos. Puesto que el campo Fecha de la fuente de datos Storm incluye día, mes, año y hora, no es el nivel de detalle correcto para este campo.
11. En la tarjeta Marcas, haga clic con el botón derecho en el campo **YEAR(Fecha)** y seleccione Fecha exacta.
    
    Ahora la vista de mapa se actualiza con un punto de datos de cada fecha y hora registradas. Ahora puede ver las rutas individuales de cada tormenta.
    
    ![Un mapa de las trayectorias de las tormentas en el este de Asia en 2012.](/tableau/current/es-es/pro/desktop/es-es/Img/flow_maps5.png)
12. Desde Medidas, arrastre **Velocidad del viento** a Tamaño en la tarjeta Marcas.
    
    La vista de mapa se actualiza para mostrar las distintas velocidades del viento junto a cada ruta de tormenta.
13. En la tarjeta Marcas, haga clic con el botón derecho en el campo **SUM(Velocidad del viento)** y seleccione Medida \> Promedio.
14. Desde Dimensiones, arrastre **Nombre de tormenta** a Color en la tarjeta Marcas.
    
    Se asigna un color a cada ruta de tormenta y el mapa de flujo ya está completo.

Ahora puede ver las rutas de cada tormenta registrada ocurrida en la cuenca Pacífico occidental en 2012. Además puede ver en qué punto de su ruta el viento alcanzó su velocidad máxima.

![Un mapa de las trayectorias de las tormentas en el este de Asia en 2012.](/tableau/current/es-es/pro/desktop/es-es/Img/flow_maps6.png)

## Consulte también:

[Conceptos de la creación de mapas en Tableau](https://help.tableau.com/current/pro/desktop/es-es/maps_build.htm)

[Crear mapas que muestren rutas entre orígenes y destinos en Tableau](https://help.tableau.com/current/pro/desktop/es-es/maps_howto_origin_destination.htm)

Publicación de la comunidad de Tableau: [Mapas de origen-destino (o mapas de flujo)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)