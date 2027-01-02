---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4f0d73ec099a2bf512984d6681891a9423f4a13997e7cf1e8f99d35e8b56ed3
title: Crear un mapa simple
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_howto_simple.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_howto_simple.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd7d7eb87fc4748f483a2e193fdaa71723545757abdf7c795cf63e5641512ee2
description: Build a simple point, filled, or density map for geographic analysis.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear un mapa simple

Puede crear distintos tipos de mapas para efectuar su análisis geográfico en Tableau. Si no está familiarizado con los mapas o sencillamente desea aprovechar las funcionalidades de mapeo que ofrece Tableau, puede crear un mapa completo (de polígonos) o de puntos simples, similares a los de los ejemplos que aparecen a continuación.

**Requisitos previos**: para crear un mapa simple, su fuente de datos debe incluir datos de ubicación (como nombres de ubicación o coordenadas de latitud y longitud). Si la fuente de datos no contiene datos de este tipo, consulte la sección [Datos de mapas](https://help.tableau.com/current/public/desktop/es-es/maps_data.htm) para ver modos de conectarse a datos de ubicación.

<table><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/maps_simple6.png" alt="Un mapa de puntos de los Estados Unidos con datos de ventas por estado codificados en el tamaño de marca."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/maps_simple5.png" alt="Un mapa sencillo y completo de los Estados Unidos."></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>

En este tema se muestra cómo crear un mapa simple mediante un ejemplo. Para seguir el ejemplo que verá a continuación, abra Tableau Desktop y conéctese a la fuente de datos **Sample-Superstore**, que se incluye con Tableau.

## Crear un mapa de puntos simple

1. Vaya a una hoja de trabajo.
2. En el panel **Datos**, abra la carpeta Ubicación y haga doble clic en Estado.
    
    Se crea automáticamente una vista de mapa porque el campo Estado es un campo geográfico. Para obtener más información sobre los campos geográficos y cómo crearlos, consulte [Asignar una función geográfica a un campo](https://help.tableau.com/current/public/desktop/es-es/maps_geographicroles.htm#AssignRole).
    
    ![Un mapa de puntos simple.](/tableau/current/es-es/public/desktop/es-es/Img/maps_simple1.png)
3. Desde la tabla Pedidos del panel Datos, arrastre **Ventas** a **Tamaño** en la tarjeta Marcas.
    
    Los puntos de datos del mapa se actualizan para mostrar la cantidad de ventas proporcionalmente.
    
    ![Un mapa de puntos de los Estados Unidos con datos de ventas por estado codificados en el tamaño de marca.](/tableau/current/es-es/public/desktop/es-es/Img/maps_simple2.png)
4. Seleccione **Mapas** > **Capas de fondo**.
5. En el panel Fondo, haga clic en la lista desplegable Estilo y, después, seleccione Normal.
6. En Capas de mapas de fondo, desmarque Nombres de países/regiones. El mapa en segundo plano se actualiza con la nueva configuración.  
    ![Un mapa de puntos de los Estados Unidos con datos de ventas por estado codificados en el tamaño de marca y el panel Capa de fondo.](/tableau/current/es-es/public/desktop/es-es/Img/maps_simple7.png)

## Crear un mapa completo (de polígonos) simple

1. Vaya a una nueva hoja de trabajo.
2. En el panel **Datos**, abra la carpeta Ubicación y haga doble clic en **Estado**.
    
    Se crea una vista de mapa de forma automática.
    
    ![Un mapa de puntos simple.](/tableau/current/es-es/public/desktop/es-es/Img/maps_simple1.png)
3. En la tarjeta Marcas, haga clic en la lista desplegable Tipo de marca y seleccione **Mapa**.
    
    ![El menú desplegable de tipo de marcas.](/tableau/current/es-es/public/desktop/es-es/Img/maps_simple3.png)
    
    La vista de mapa se actualiza a un mapa completo (de polígonos).
    
    ![Un mapa de los Estados Unidos, que delimita los límites estatales.](/tableau/current/es-es/public/desktop/es-es/Img/maps_simple4.png)
4. Desde la tabla Pedidos del panel Datos, arrastre **Ventas** a **Color** en la tarjeta Marcas.
    
    Los polígonos del mapa se actualizan para mostrar la cantidad de ventas mediante colores.
    
    ![Un mapa sencillo y completo de los Estados Unidos.](/tableau/current/es-es/public/desktop/es-es/Img/maps_simple5.png)

## Construir un mapa de calor (mapa de densidad)

Los mapas de calor, también conocidos mapas de densidad, le permiten identificar ubicaciones con más o menos puntos de datos. Los mapas de calor son más efectivos cuando se trabaja con un conjunto de datos que contiene muchos puntos de datos donde existe una superposición sustancial entre las marcas en el mapa.

Para obtener más información sobre los mapas de calor y cómo crearlos y personalizarlos, consulte [Crear mapas de calor que muestran tendencias o densidades en Tableau](https://help.tableau.com/current/public/desktop/es-es/maps_howto_heatmap.htm).

Para continuar con este ejemplo, descargue el [libro de trabajo de ejemplo heatmap\_taxi\_howto.](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/es-es/maps_howto_heatmap.htm&sa=D&source=docs&ust=1657929968647155&usg=AOvVaw0qszl8KpilOoxnzWI1M3Ag) (Haga clic en Descargar en la esquina superior derecha) y ábralo en Tableau Desktop.

1. Vaya a una nueva hoja de trabajo.
2. Desde el panel Datos, arrastre Pickup Latitude y Pickup Longitude al lienzo.

Se crea una vista de mapa de forma automática.  
![Un mapa de la ciudad de Nueva York con un solo punto azul que representa un lugar de recogida de taxis.](/tableau/current/es-es/public/desktop/es-es/Img/maps_simple10.png)

Nota: Debido a que Tableau está promediando la latitud y la longitud de los datos, solo hay una marca en el lienzo. Esto se actualizará cuando agregue una medida.

1. Arrastre un campo de medida, como ID, a Detalle en la tarjeta Marcas.
2. En la tarjeta Marcas, haga clic en la lista desplegable Tipo de marca y seleccione Densidad.  
    ![El menú desplegable de tipo de marcas.](/tableau/current/es-es/public/desktop/es-es/Img/maps_simple3.png)

Las marcas se actualizan en el mapa para mostrar la concentración de recogidas de taxis por ubicación. El

Los colores más oscuros indican ubicaciones con más recolecciones y los colores más claros indican ubicaciones con menos recolecciones.  
![Un mapa de densidad de recogidas de taxis en la ciudad de Nueva York.](/tableau/current/es-es/public/desktop/es-es/Img/maps_simple9.png)

## Consulte también:

[Conceptos de la creación de mapas en Tableau](https://help.tableau.com/current/public/desktop/es-es/maps_build.htm)

[Crear mapas en Tableau](https://help.tableau.com/current/public/desktop/es-es/maps_build2.htm)

[Personalizar el aspecto del mapa](https://help.tableau.com/current/public/desktop/es-es/maps_options.htm)