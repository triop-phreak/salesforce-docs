---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c89e4702d4e75ac5a39c71598a1233ac3d4dcae2ef09b7bccd54b1c81471ad8
title: Parámetros de área de visualización de mapa
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/Map_Viewport_Parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/Map_Viewport_Parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8370cc7c48969bd4716feac3a45325d6bbf748ad8917cc6d96f41a2160aeafd9
description: Use map viewport parameters to dynamically control the visible area of a map.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Parámetros de área de visualización de mapa

## ¿Qué es un área de visualización de mapa?

Un área de visualización de mapa en Tableau es el área del mapa que está visible en ese momento. Cada instancia de un mapa, ya sea en una hoja de trabajo o en un dashboard, tiene su propia ventana gráfica. Imagine un área de visualización como una ventana que puede variar en tamaño y forma, lo que le permite ver diferentes partes del mapa. Por ejemplo, puede ver un mapa ampliado en una región específica, o puede verlo ampliado para mostrar una mayor cantidad de geografía. Es el mismo mapa, pero el área que se puede ver es diferente.

Área de visualización de mapa ampliada en una región específica.  
  
![Área de visualización de mapa ampliada en el estado de Washington.](/tableau/current/es-es/public/desktop/es-es/Img/Map_Viewport_zoomed_in.png)

El área de visualización de mapa se alejó para mostrar una mayor cantidad de información geográfica.  
  
![El área de visualización de mapa se alejó para mostrar Estados Unidos, Canadá y parte de América del Sur.](/tableau/current/es-es/public/desktop/es-es/Img/map_viewport_zoomed_out.png)

Al comprender y utilizar los parámetros dinámicos del área de visualización del mapa, puede crear visualizaciones de mapa más atractivas e interactivas en Tableau.

## ¿Por qué usar parámetros dinámicos del área de visualización de mapa?

Puede usar parámetros dinámicos de área de visualización de mapa en Tableau para establecer un parámetro de valor de datos espaciales en el rectángulo que es el área de visualización de mapa. Este parámetro se actualiza automáticamente con cada acción de zoom y panorámica en el mapa, no solo cuando se abre el libro de trabajo. El área de visualización de mapa también funcionará cuando utilice la funcionalidad de búsqueda de mapas. Esta función le permite crear visualizaciones de mapa más interactivas y con mayor capacidad de respuesta.

A continuación se muestran algunos métodos para usar los parámetros dinámicos del área de visualización de mapa:

**Filtrar puntoss**: utilice el [cálculo Intersección](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_spatial.htm#intersects) para filtrar los puntos que se cruzan con el área de visualización de mapa actual.

**Ajustar el tamaño de las marcas**: use el [cálculo Área](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_spatial.htm#area) para ajustar el tamaño de las marcas en función del tamaño del área de visualización de mapa.

**Crear nuevos polígonos de mapa**: utilice [operadores espaciales](https://help.tableau.com/current/pro/desktop/es-es/spatial_parameters.htm#spatial-operators) para comparar diferentes polígonos de mapa y generar nuevos polígonos basados en el área de visualización de mapa actual.

**Visualizar el parámetro directamente**: puede visualizar el parámetro utilizándolo en un cálculo para ver el área de visualización de mapaactual.

**Sincronizar varios mapas**: seleccione un mapa como área de visualización de mapa y utilícela para filtrar los datos del otro mapa. De este modo, se garantiza que el segundo mapa se actualice en función de la superficie que se muestra en el primero.

En esta imagen, se utiliza un mapa como parámetro de área de visualización de mapa. Si amplía y desplaza el mapa del metro de Nueva York, los cambios se producen en el mapa de Escuelas de NY al mismo tiempo.  
  
![Dos mapas en un dashboard. Uno que muestra las escuelas de Nueva York y el otro que muestra el metro de Nueva York. Se amplían en el mismo nivel y, como el área de visualización de mapa ha sincronizado los mapas, cuando se utiliza el parámetro del área de visualización de mapa en uno, el otro también se desplaza y se acerca.](/tableau/current/es-es/public/desktop/es-es/Img/Map_Viewport_Parameter_sync_maps.png)

## ¿Cómo se crea un parámetro de área de visualización de mapa dinámico?

1. En el panel Datos, haga clic en la flecha desplegable en la esquina superior derecha y seleccione Crear parámetro.
2. En el cuadro de diálogo Crear parámetro, asigne un nombre al parámetro.
3. Ajuste el tipo de datos en Espacial.
4. Establezca los Valores permitidos como Todos.
    
    Nota: La lista no es compatible con los parámetros del área de visualización de mapa dinámico
5. En Valor dinámico, expanda el menú Vista del mapa y seleccione el mapa que desea utilizar como área de visualización de mapa.  
      
    ![Cree un cuadro de diálogo de parámetros con opciones para el tipo de datos establecidos en espacial y valores permitidos establecidos en todos. El menú Valor dinámico se expande para mostrar las áreas de visualización de mapa.](/tableau/current/es-es/public/desktop/es-es/Img/Map_Viewport_Parameter.png)

> [!TIP]
> 
> Consejo: Si no ve el mapa que desea usar, vaya a la hoja de trabajo para inicializar el área de visualización de mapa. A continuación, puede volver a abrir el cuadro de diálogo de parámetros y verá el área de visualización de mapa en la lista.

Evite establecer el valor del parámetro mediante un control o una acción. Los valores de los parámetros cambian con cada zoom y panorámica en el mapa. Cualquier valor establecido a través de controles o acciones se sobrescribirá con el valor del área de visualización de mapa.

Para obtener más información sobre la creación de parámetros y cómo mostrar un control de parámetro en una visualización, consulte [Crear parámetros](https://help.tableau.com/current/pro/desktop/es-es/parameters_create.htm).

Para obtener más información sobre los parámetros y operadores espaciales, consulte [Parámetros y operadores espaciales.](https://help.tableau.com/current/pro/desktop/es-es/spatial_parameters.htm)