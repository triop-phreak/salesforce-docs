---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a1faf1edffb725e8eec831f7aa79ae31052ce06b9fd341166bcb852e1fed5e7
title: Crear una tabla de resaltado o un mapa de calor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/buildexamples_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/buildexamples_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10d3a618ecc97e27f22eef3a4a2c38be1c8fd80c3fe9cfd135e5090e2a939978
description: Build a highlight table or heat map to compare categorical data using color and cell size.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear una tabla de resaltado o un mapa de calor

Utilice las tablas de resaltado para comparar datos de categoría mediante colores.

Para crear una tabla de resaltado en Tableau, coloque una o varias dimensiones en el estante Columnas y una o varias dimensiones en el estante Filas. A continuación, seleccione Cuadrado como el tipo de marca y coloque una medida de interés en el estante Color.

Puede mejorar esta tabla de resaltado básica estableciendo el tamaño y la forma de las celdas de la tabla para crear un mapa de calor.

Para crear una tabla de resaltado para explorar cómo varían las ganancias según las regiones, subcategorías de productos y segmentos de clientes, siga estos pasos:

1. Conéctese a la fuente de datos Muestra - Supertienda (si es necesario, puede descargarla desde la [página de datos de muestra de Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arrastre la dimensión Segmento hasta Columnas.
    
    Tableau crea encabezados con las etiquetas derivadas de los nombres de los miembros de dimensión.
3. Arrastre las dimensiones Región y Subcategoría hasta Filas y suelte Subcategoría a la derecha de Región.
    
    Ahora tendrá una tabla anidada de datos de categoría (es decir, la dimensión Subcategoría está anidada en la dimensión Región).
4. Arrastre la medida Ganancias hasta Color en la tarjeta Marcas.
    
    Tableau agrega la medida como una suma. La leyenda de color refleja el rango de datos continuo.
    
    ![Un mapa de calor que muestra las ganancias por segmentos, regiones y subcategorías.](/tableau/current/es-es/public/desktop/es-es/Img/heat_6.png)
    
    En esta vista, solo se pueden ver los datos de la región Central. Desplácese hacia abajo para ver los datos de otras regiones.
    
    En la región Central, parece que la subcategoría de fotocopiadoras es la más rentable y la subcategoría (azul oscuro) de encuadernadoras y dispositivos la menos rentable (naranja oscuro).
5. Haga clic en Color, en la tarjeta Marcas, para mostrar las opciones de configuración. En la lista desplegable Borde, elija un color gris medio para los bordes de las celdas. Ahora es más fácil ver las celdas individuales en la vista:
    
    ![Mapa de calor actualizado con color gris medio para los bordes de sus celdas.](/tableau/current/es-es/public/desktop/es-es/Img/heat_8.png)
6. La paleta de colores predeterminada es Naranja-Azul divergente. Una paleta Rojo-negro divergente sería más apropiada para las ganancias. Para cambiar la paleta de colores y conseguir que los colores se distingan más, siga este procedimiento:
    
    - Sitúe el cursor sobre la leyenda de color de SUM(Ganancias) y, a continuación, haga clic en la flecha desplegable que aparezca y seleccione Editar colores.
    - En el cuadro de diálogo Editar colores, en el campo Paleta, seleccione Rojo-negro divergente de la lista desplegable.
    - Active la casilla de verificación Usar rango de colores completo, haga clic en Aplicar y, a continuación, en Aceptar.
        
        ![Una ventana de paleta de colores con una escala de colores rojo-negro divergente. La escala de colores varía desde -5300 dólares hasta -12 790 dólares. Está seleccionada la opción Utilizar gama de colores completa.](/tableau/current/es-es/public/desktop/es-es/Img/heat_10.png)
        
        Cuando selecciona esta opción, Tableau asigna intensidad total al número inicial y al número final. Si el rango va de -10 a 100, el color que representa números negativos cambia de sombreado mucho más rápido que el color que representa números positivos.
        
        Si no selecciona Usar rango de color completo, Tableau asigna la intensidad de color como si el rango fuera de -100 a 100 para que el cambio de sombreado sea el mismo en ambos lados de cero. El efecto es hacer que el contraste de los colores en su vista se distinga mucho más.
        
        Para obtener más información sobre las opciones de color, consulte [Paletas de colores y efectos](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_markproperties_color.htm).
    
    ![Vista actualizada con paleta de colores rojo-negro divergente.](/tableau/current/es-es/public/desktop/es-es/Img/heat_11.png)

## Modificar el tamaño para crear un mapa de calor

1. Arrastre la medida Ventas hasta Tamaño, en la tarjeta Marcas, para controlar el tamaño de los cuadros según la medida Ventas. Puede comparar los números absolutos de ventas (por el tamaño de los cuadros) y de ganancias (por color).
    
    Inicialmente, las marcas son como estas:
    
    ![Una vista que muestra los tamaños de cuadro iniciales.](/tableau/current/es-es/public/desktop/es-es/Img/heat_12.png)
2. Para aumentar el tamaño de las marcas, haga clic en **Tamaño** en la tarjeta Marcas para mostrar un control deslizante de tamaño:
    
    ![Un menú con opciones de color, tamaño, etiqueta, detalle y un control deslizante. Hay dos botones denominados "SUMA(Ganancias)" y "SUMA(Ventas)".](/tableau/current/es-es/public/desktop/es-es/Img/heat_13.png)
3. Arrastre el control deslizante hacia la derecha, hasta que los cuadros de la vista tengan el tamaño óptimo. Ahora su vista está completa:
    
    ![Una vista con cuadros redimensionados.](/tableau/current/es-es/public/desktop/es-es/Img/heat_14.png)