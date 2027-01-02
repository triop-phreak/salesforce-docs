---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1095790459f542062ad15219ab55f1709ec8c36ec63b8dafcbfaf023028b9c99
title: Añadir imágenes de Google Maps y OpenStreetMap como imágenes de fondo en Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/bkimages_maps.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/bkimages_maps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7eedbbcb68b1deac26748ac4f0d7b852e3eebdd77f71bbee93de86111fbaf83d
description: Add Google Maps or OpenStreetMap images as static backgrounds and plot data using coordinates.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Añadir imágenes de Google Maps y OpenStreetMap como imágenes de fondo en Tableau

Puede añadir imágenes de Google Maps u OpenStreetMap como imágenes de fondo estáticas en Tableau y, luego, trazar puntos de datos en ellas. Para trazar puntos de datos en una imagen de fondo de Google Maps o de OpenStreetMap, necesitará tener las coordenadas de longitud y latitud de sus datos.

En este tema se describe cómo obtener las coordenadas de longitud y latitud para Google Maps y OpenStreetMap, y cómo trazarlas en una imagen de fondo en Tableau.

## Paso 1: buscar las coordenadas del mapa

Siga los pasos que se describen a continuación para buscar coordenadas de mapas para Google Maps o para OpenStreetMaps.

### Opción 1: Mapear puntos de datos en Google Maps

1. Vaya a [http://www.gorissen.info/Pierre/maps/googleMapLocation.php](http://www.gorissen.info/Pierre/maps/googleMapLocation.php) y localice el área geográfica en la que desea trazar puntos de datos.
2. Cuando haya localizado el área deseada, sitúe el cursor encima de la zona más oriental del área y anote la coordenada de longitud (aparece en la esquina inferior derecha del mapa). Haga lo mismo para la zona más occidental del área.
3. Sitúe el cursor encima del extremo norte del área y anote la coordenada de latitud. Haga lo mismo para el extremo sur del área.
    
    Ahora debería tener dos coordenadas de latitud (una en la parte superior y otra en la parte inferior) y dos coordenadas de longitud (una a la izquierda y otra a la derecha).
    
    ![Cuatro cuadros muestran las coordenadas del mapa.](/tableau/current/es-es/public/desktop/es-es/Img/bkimages_maps1.png)
    
    Utilizará estas coordenadas para definir la escala de la imagen de fondo en Tableau y para asegurarse de que podrá trazar puntos de datos en la imagen aplicando coordenadas de latitud y longitud.
4. Haga una captura de pantalla del mapa y guárdela en el equipo.
5. Siga los pasos que se indican en la sección "[Paso 2: añadir la imagen del mapa como imagen de fondo](#Step2)" para añadir la imagen como imagen de fondo en Tableau.

### Opción 2: Mapear puntos de datos en una mapa en OpenStreetMap

1. Vaya a [http://www.openstreetmap.org](http://www.openstreetmap.org/#map=11/47.6076/-122.5484) y haga zoom en la zona geográfica en la que desea trazar puntos de datos.
2. En la barra del menú superior, haga clic en **Exportar**.
    
    En el panel Exportar se proporcionan las coordenadas de latitud y longitud del área de la vista. Puede editar estas coordenadas para seleccionar otra área.
3. Anote las coordenadas que aparecen en el cuadro.
4. En la parte derecha de la página, haga clic en el icono Compartir y, luego, haga clic en el botón **Descargar**.
5. Siga los pasos que se indican en "[Paso 2: añadir la imagen del mapa como imagen de fondo](#Step2)" para añadir la imagen como imagen de fondo en Tableau.

## Paso 2: añadir la imagen del mapa como imagen de fondo

1. Abra Tableau Desktop y conéctese a los datos que desea trazar en la imagen del mapa.
2. Seleccione Mapas\> Imágenes de fondo y seleccione la fuente de datos que desea utilizar para trazar los datos en la imagen de fondo.
3. En el cuadro de diálogo Imagen de fondo, haga clic en Agregar imagen.
4. En el cuadro de diálogo Añadir imagen de fondo, haga clic en Examinar y vaya a la ubicación de la imagen del mapa que ha creado en el paso 1: buscar las coordenadas del mapa.
5. En el cuadro de diálogo Añadir imagen de fondo, haga lo siguiente:
    
    - Para la lista desplegable **Campo X**, seleccione Longitud (generada).
    - En el cuadro **Izquierda**, escriba la longitud más oriental en la imagen del mapa.
    - En el cuadro **Derecha**, escriba la longitud más occidental en la imagen del mapa.
    - Para la lista desplegable Campo Y, seleccione Latitud (generada).
    - En el cuadro Inferior, escriba la latitud del extremo sur en la imagen del mapa.
    - En el cuadro Superior, escriba la latitud del extremo norte en la imagen del mapa.
6. Cuando haya terminado, haga clic en Aceptar en los cuadros de diálogo Añadir imagen de fondo e Imágenes de fondo.
7. Seleccione Mapas\>Mapas de fondo\>Ninguno.
    
    La imagen de fondo solo se muestra si no hay ningún mapa de fondo.
8. En el panel Medidas, arrastre **Latitud (generada)** al estante Filas y **Longitud (generada)** al estante Columnas.
    
    La imagen de fondo debería aparecer en la vista. Si no aparece, o si aparece en una escala incorrecta, siga estos pasos para corregir los ejes.
9. En la vista, haga doble clic en el eje Y.
10. En el cuadro de diálogo Editar eje, en Intervalo, seleccione **Fijo**.
11. En el cuadro de texto **Inicio fijo**, indique la longitud del extremo inferior en la imagen del mapa.
12. En el cuadro de texto **Finalización fija**, indique la longitud del extremo superior en la imagen del mapa.
13. Haga clic en **Aceptar**.
14. Repita los pasos comprendidos entre el 9 y el 13 para el otro eje.

Para aprender a trazar los datos en la imagen de fondo, consulte los pasos 1, 2 y 4 de [Buscar coordenadas de imágenes de fondo](https://help.tableau.com/current/public/desktop/es-es/bkimages_coordinates.htm).

## Consulte también:

[Utilizar imágenes de fondo en las vistas](https://help.tableau.com/current/public/desktop/es-es/bkimages.htm)

[Buscar coordenadas de imágenes de fondo](https://help.tableau.com/current/public/desktop/es-es/bkimages_coordinates.htm)

[Usar mapas de Mapbox](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources_mapbox.htm)

[Usar servidores Web Map Service (WMS)](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources_wms.htm)

[Seleccionar mapas de fondo](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources.htm)