---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2dc18d542912bc3a9aafcfa55fab7b36df7127c03c669be02a20aa516a506b95
title: Crear mapas completos con gráficos circulares en Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_howto_filledpiechart.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_howto_filledpiechart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d4713a41f996cf22bfa844691b8287263ae055d974c3410c485547963458f74
description: Create filled maps with pie charts to show proportions by geographic location.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear mapas completos con gráficos circulares en Tableau

El tipo de marca circular puede ser útil para mostrar proporciones sencillas de un total relativo. Por ejemplo las marcas circulares pueden ser eficaces para mostrar el porcentaje de ganancias de un producto por ubicación geográfica.

En este ejemplo, el tipo de marca circular se usa con el tipo de marca de mapas rellenos para mostrar el porcentaje de ganancias de suministros de oficinas, mobiliario y tecnología en relación con el total de ganancias por estado. El ejemplo usa la fuente de datos Sample-Superstore que se suministra con Tableau Desktop.

## Construir la vista de mapa usando capas

1. En Tableau, abra un libro de trabajo y conéctelo a la fuente de datos Sample-Superstore.
2. En la página Fuente de datos, haga clic en Hoja 1 para ir a una hoja de trabajo nueva.
3. En el panel Datos, en la tabla Pedidos, abra la carpeta Ubicación y haga doble clic en Estado.
    
    Tableau crea un mapa de símbolos con un punto de datos para cada estado de la fuente de datos Sample-Superstore.
4. En la tarjeta Marcas, haga clic en la lista desplegable Tipo de marcas y seleccione **Mapa**.
    
    ![Menú desplegable en la tarjeta Marcas ampliado para mostrar varias opciones de tipo de gráfico, con el mapa seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/filled_pie1.png)
5. En el panel Datos, arrastre **Profit** hasta **Color** en la tarjeta Marcas.
6. En el panel Datos, en la tabla Pedidos, abra la carpeta Ubicación y arrastre Estado al mapa. Cuando el campo esté sobre el mapa, verá una opción para agregar una capa de marcas. Suelte Estado aquí para hacer una nueva capa.  
    ![El cuadro Agregar una capa de marcas que aparece al arrastrar un campo geográfico a un lienzo que ya contiene un mapa.](/tableau/current/es-es/public/desktop/es-es/Img/maps_marks_layer.png)  
    
    Ahora tiene un mapa con dos capas: polígonos de estado rellenos que muestran ubicaciones de puntos y ganancias en el medio de cada estado. Convertiremos estos puntos en gráficos circulares en los próximos pasos.
7. Si desea organizar y nombrar sus capas, haga clic en la flecha desplegable a la derecha del nombre de la capa, seleccione Cambiar nombre y cambie el nombre de la capa a un nombre que refleje su contenido, por ejemplo, "Gráfico circular".
8. En la capa Círculo, haga clic en la lista desplegable Tipo de marcas y seleccione el tipo de marca Círculo.  
    ![El menú desplegable de la tarjeta Marcas con el tipo de marca circular seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/maps_marks_pie_mark.png)
9. Desde la tabla Pedidos del panel Datos, arrastre Ventas a Tamaño en la tarjeta Marcas en la capa Círculo.
    
    La suma de ventas para cada estado se muestra como un círculo de tamaño proporcional.
10. En la tabla Pedidos del panel Datos, abra la carpeta Producto y arrastre Categoría a Color en la tarjeta Marcas.  
    Consejo: Si el tamaño de los gráficos circulares es demasiado pequeño, haga clic en Tamaño (en la tarjeta Marcas) para ajustarlo.  
    El mapa se actualiza para mostrar la suma de beneficios y de ventas de cada categoría y estado.

![Un mapa que muestra las ventas por categoría en todo Estados Unidos.](/tableau/current/es-es/public/desktop/es-es/Img/filled_pie4.png)

## Crear la vista de mapa usando un eje dual

1. En Tableau, abra un libro de trabajo y conéctelo a la fuente de datos Sample-Superstore.
2. En la página Fuente de datos, haga clic en Hoja 1 para ir a una hoja de trabajo nueva.
3. En el panel Datos, en la tabla Pedidos, abra la carpeta Ubicación y haga doble clic en Estado.
    
    Tableau crea un mapa de símbolos con un punto de datos para cada estado de la fuente de datos Sample-Superstore.
4. En la tarjeta Marcas, haga clic en la lista desplegable Tipo de marcas y seleccione **Mapa**.
    
    ![Menú desplegable en la tarjeta Marcas ampliado para mostrar varias opciones de tipo de gráfico, con el mapa seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/filled_pie1.png)
5. En el panel Datos, arrastre **Profit** hasta **Color** en la tarjeta Marcas.
6. En el panel Datos, arrastre **Latitud (generado)** al estante **Filas** y colóquelo a la derecha del otro campo Latitud.
    
    Ahora tiene dos vistas de mapa idénticas.
7. En el estante Filas, haga clic con el botón derecho en el segundo campo **Latitud** y seleccione **Eje doble**.  
    ![Un menú desplegable expandido desde un campo en el estante Filas con la opción Eje doble seleccionada.](/tableau/current/es-es/public/desktop/es-es/Img/filled_pie3.png)  
    
    De este modo, el segundo mapa se coloca a modo de capa adicional sobre el primero. En la tarjeta Marcas hay tres flechas desplegables: una para cada vista de mapa y otra para ambas vistas (Todos). Puede usar estas tres tarjetas Marcas independientes para controlar los detalles visuales de cada vista de mapa.
8. En la tarjeta Marcas, haga clic en una de las pestañas Latitud (generado) y después en la lista desplegable Tipo de marcas, y seleccione Circular .
9. Desde la tabla Pedidos del panel Datos, arrastre **Ventas** a **Tamaño** en la tarjeta Marcas Latitud (generada) que ha seleccionado.
    
    La suma de ventas para cada estado se muestra como un círculo de tamaño proporcional.
10. En la tabla Pedidos, abra la carpeta Producto y arrastre **Categoría** a **Color** en la misma tarjeta Marcas.

Consejo: Si los gráficos circulares son demasiado pequeños, haga clic en Tamaño (en la tarjeta Marcas) para ajustarlo.

Ahora la vista de mapa muestra la suma de ganancias (Profit) y la suma de ventas (Sales) para cada categoría y para cada estado.

![Un mapa que muestra las ventas por categoría en todo Estados Unidos.](/tableau/current/es-es/public/desktop/es-es/Img/filled_pie4.png)

## Consulte también:

[Conceptos de la creación de mapas en Tableau](https://help.tableau.com/current/public/desktop/es-es/maps_build.htm)

[Introducción a la creación de mapas con Tableau](https://help.tableau.com/current/public/desktop/es-es/buildexamples_maps.htm)