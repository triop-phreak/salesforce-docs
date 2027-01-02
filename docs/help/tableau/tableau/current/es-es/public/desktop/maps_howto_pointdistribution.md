---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d25386cc2c1e53f1470b9fa9d9b2b04399f78850c776e8bb32b2569203360c99
title: Crear mapas que resalten clústeres visuales de datos en Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_howto_pointdistribution.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_howto_pointdistribution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a08b84266d8c38afe9a00277b0954883732f0cfeea18e4e5c62dcab5299f7198
description: Create point distribution maps that highlight visual clusters of data points.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear mapas que resalten clústeres visuales de datos en Tableau

En Tableau Desktop puede crear mapas que ayuden a detectar clústeres visuales de forma similar al ejemplo siguiente. Estos tipos de mapas se llaman mapas de distribución de puntos.

Los mapas de distribución de puntos son perfectos para mostrar cómo se distribuyen las ubicaciones de los puntos de datos.

En este tema se muestra cómo crear un mapa de distribución de puntos mediante un ejemplo. Siga el ejemplo de este tema para obtener información sobre cómo configurar la fuente de datos y crear la vista para un mapa de distribución de puntos.

![Un mapa con puntos de datos agrupados en el este de Estados Unidos.](/tableau/current/es-es/public/desktop/es-es/Img/pointdistribution_maps1.png)

## Su fuente de datos

Para crear un mapa de distribución de puntos, la fuente de datos debe incluir los siguientes tipos de información:

- Coordenadas de latitud y longitud para todas las ubicaciones

Por ejemplo, la tabla siguiente es un fragmento de la fuente de datos Hail incluida en el [Libro de trabajo de ejemplo Crear mapas de distribución de puntos en Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) de Tableau Public. Contiene columnas para las coordenadas de latitud y longitud de las tormentas de granizo ocurridas en los Estados Unidos desde 1955 a 2013.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitud</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitud</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">32,2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-101,5000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">38,5800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-92,5800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-89,6800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">39,2800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87,4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41,7800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87,7800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">39,5000</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-90,0800</td></tr></tbody></table>

## Bloques de diseño de mapas básicos

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Estante Columnas</b>:</td><td><i>Longitud</i> (dimensión continua, rol geográfico de longitud asignado)</td></tr><tr><td><b>Estante Filas</b>:</td><td><i>Latitud</i> (dimensión continua, rol geográfico de latitud asignado)</td></tr><tr><td><b>Tipo de marca</b>:</td><td><i>Automático</i></td></tr></tbody></table>

## Crear la vista de mapa

Para poner en práctica este ejemplo, descargue el [Libro de trabajo de ejemplo Crear mapas de distribución de puntos en Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap) de Tableau Public y ábralo en Tableau Desktop.

1. Abra una nueva hoja de trabajo.
2. Asegúrese de asignar la función geográfica **Latitud** al campo de latitud y la función geográfica **Longitud** al campo de longitud.
    
    Para obtener más información, consulte [Asignar una función geográfica a un campo](https://help.tableau.com/current/public/desktop/es-es/maps_geographicroles.htm#AssignRole).
3. En el panel Datos, haga doble clic en **Latitud** y **Longitud** para agregarlos a la vista.
    
    Los campos Latitud y Longitud se añaden a los estantes Columnas y Filas y se crea una vista de mapa con un punto de datos.
    
    ![Un mapa de los Estados Unidos con un punto azul que marca Missouri.](/tableau/current/es-es/public/desktop/es-es/Img/pointdistribution_maps2.png)
4. En el estante Columnas, haga clic con el botón derecho en **Longitud** y seleccione Dimensión.
    
    ![Un menú desplegable con opciones para filtrar, formatear y cambiar la dimensión de la longitud promedio.](/tableau/current/es-es/public/desktop/es-es/Img/pointdistribution_maps3.png)
5. En el estante Filas, haga clic con el botón derecho en **Latitud** y seleccione Dimensión.
    
    La vista de mapa se actualiza con cada ubicación de la fuente de datos.
    
    **Nota**: Es posible que necesite filtrar algunos puntos de datos de la vista.
6. En la tarjeta Marcas, haga clic en Tamaño y mueva la barra deslizante a la izquierda.
    
    ![Barra deslizante del tamaño de la tarjeta Marcas.](/tableau/current/es-es/public/desktop/es-es/Img/pointdistribution_maps4.png)

El mapa de distribución de puntos ya está completo. Ya se ha trazado un punto de datos para cada ubicación de la fuente de datos en el mapa (menos los filtrados de la vista). Ahora puede ver que la mayoría de las tormentas de granizo se produce en la mitad oriental de los Estados Unidos.

![Un mapa de los Estados Unidos con marcadores azules que indican puntos de datos.](/tableau/current/es-es/public/desktop/es-es/Img/pointdistribution_maps5.png)

## Consulte también:

[Conceptos de la creación de mapas en Tableau](https://help.tableau.com/current/public/desktop/es-es/maps_build.htm)

[Crear mapas que muestren valores cuantitativos en Tableau](https://help.tableau.com/current/public/desktop/es-es/maps_howto_symbol.htm)