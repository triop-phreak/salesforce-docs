---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce5f5e909034c46c38cb69fc0d79bc0258cd7a9e135dc594e215289322ce299e
title: Crear un gráfico de burbujas empaquetadas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/buildexamples_bubbles.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/buildexamples_bubbles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3a8822d87832977f8dbfb3f2dc5908355f9e46dcc70719b64ba6be37fbd74d0
description: Build a packed bubble chart to show dimensions as circles sized and colored by measures.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear un gráfico de burbujas empaquetadas

Utilice los gráficos de burbujas empaquetadas para mostrar datos en un clúster de círculos. Las dimensiones se usan para definir las burbujas individuales, y las medidas para definir el tamaño y el color de los círculos individuales.

Los bloques de diseño básicos para un gráfico de burbujas empaquetadas son los siguientes:

- **Tipo de marca**: Círculo
- **Detalle**: Dimensión
- **Tamaño**: Medida
- **Color**: Dimensión o medida
- **Etiqueta (opcional)**: Dimensión o medida

Para crear un gráfico de burbujas empaquetadas básico combinado donde se muestre información de ventas y de ganancias sobre diferentes categorías de productos, siga estos pasos:

1. Conéctese a la fuente de datos Muestra - Supertienda (si es necesario, puede descargarla desde la [página de datos de muestra de Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arrastre la dimensión Categoría hasta Columnas. Un eje horizontal muestra las categorías de productos.
3. Arrastre la medida Ventas hasta Filas. La medida se agrega como una suma y aparece un eje vertical. Tableau genera un gráfico de barras, el tipo de gráfico predeterminado cuando hay una dimensión en el estante Columnas y una medida en el estante Filas.
4. Haga clic en Mostrarme en la barra de herramientas y luego seleccione el tipo de gráfico de burbujas empaquetadas.
    
    ![Panel Mostrarme con varias opciones de tipo de visualización. Se selecciona Burbujas empaquetadas y el texto dice "Para burbujas empaquetadas, pruebe 1 o más dimensiones, 1 o 2 medidas".](/tableau/current/es-es/public/desktop/es-es/Img/bubbles_1.png)
    
    Tableau crea este completo gráfico de burbujas:
    
    ![Gráfico de burbujas con tres círculos separados etiquetados con las siguientes categorías: Muebles, Suministros de oficina y Tecnología.](/tableau/current/es-es/public/desktop/es-es/Img/bubbles_2_10.0.png)
5. ArrastreRegión a Detalle en la tarjeta Marcas para incluir más burbujas en la vista.
    
    ![Gráfico de burbujas con cuatro círculos separados para cada una de las siguientes categorías: Muebles, Suministros de oficina y Tecnología.](/tableau/current/es-es/public/desktop/es-es/Img/bubbles_3_10.0.png)

Después añadiremos otra capa de información a la vista.

1. Arrastre Ganancias a Color en la tarjeta Marcas:
    
    ![Gráfico de burbujas con círculos separados ordenados en regiones Este, Central, Sur y Oeste para cada una de las siguientes categorías: Muebles, Suministros de oficina y Tecnología. Los colores de las burbujas varían para reflejar la medida de Suma (Ganancias).](/tableau/current/es-es/public/desktop/es-es/Img/bubbles_4_10.0.png)
2. Arrastre Región a **Etiqueta** en la tarjeta Marcas para aclarar qué representa cada burbuja.
    
    ![Gráfico de burbujas con cuatro círculos separados para cada una de las siguientes categorías: Muebles, Suministros de oficina y Tecnología. Los colores de las burbujas varían para reflejar la medida de Suma (Ganancias).](/tableau/current/es-es/public/desktop/es-es/Img/bubbles_5_10.0.png)
    
    El tamaño de las burbujas indica las ventas de distintas combinaciones de regiones y categorías. El color de las burbujas muestra el beneficio (cuanto más oscuro sea el verde, mayor será la ganancia).
    
    Para obtener información acerca del formato de las etiquetas de marca, consulte [Mostrar, ocultar y dar formato a etiquetas de marca](https://help.tableau.com/current/public/desktop/es-es/annotations_marklabels_showhideworksheet.htm).

Para desarrollar aún más esta vista, puede editar los colores de Ganancias para mostrar las ganancias negativas en un color diferente. Otra opción es crear un campo calculado para mostrar las ganancias divididas por las ventas (es decir, el margen de ganancias) y luego soltarlo en Color en vez de en Ganancias absolutas. Para obtener más información, consulte [Paletas de colores y efectos](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_markproperties_color.htm).