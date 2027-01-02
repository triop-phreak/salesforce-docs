---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24bc0d682f2f73b6dedb2c4ac347e85d683bf70cc4cbd97fb3037d8afe951098
title: Crear un diagrama de árbol
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/buildexamples_treemap.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/buildexamples_treemap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdcf86d4ea72b9a4159467610ae7d95d0f8efbbd82db260d6963740fd7c582ce
description: Build a treemap to display data as nested rectangles sized and colored by measures.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear un diagrama de árbol

Utilice los diagramas de árbol para mostrar datos en rectángulos anidados. Las dimensiones se usan para definir la estructura del diagrama de árbol y las medidas se usan para definir el tamaño o el color de cada rectángulo. Los diagramas de árbol son una visualización de datos relativamente simple que muestra los datos en un formato visualmente atractivo.

Los bloques de diseño básicos para un diagrama de árbol son los siguientes:

- **Tipo de marca**: Automático o Cuadrado
- **Color**: Dimensión o medida
- **Tamaño**: Medida
- **Etiqueta** o Detalle: Dimensiones

Para crear un diagrama de árbol que muestre los totales de ventas agregados en un rango de categorías de productos, siga estos pasos.

1. Conéctese a la fuente de datos Muestra - Supertienda (si es necesario, puede descargarla desde la [página de datos de muestra de Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arrastre la dimensión Sub-Category a Columnas.
    
    Aparece un eje horizontal que muestra las categorías de productos.
3. Arrastre la medida Ventas hasta Filas.
    
    Tableau agrega la medida como una suma y crea un eje vertical, lo que genera un gráfico de barras, el tipo de gráfico predeterminado cuando hay una dimensión en el estante Columnas y una medida en el estante Filas.
4. Haga clic en Mostrarme en la barra de herramientas y luego seleccione el tipo de gráfico de diagrama de árbol.
    
    ![Una herramienta de selección de gráficos que resalta el tipo de gráfico de mapa de árbol.](/tableau/current/es-es/public/desktop/es-es/Img/tree_1.png)
    
    Tableau muestra el siguiente diagrama de árbol:
    
    ![Un diagrama de árbol ilustra las ventas en varias subcategorías de suministros de oficina, destacando los teléfonos y las sillas como los más vendidos.](/tableau/current/es-es/public/desktop/es-es/Img/tree_2_10.0.png)
    
    En este diagrama de árbol, tanto el tamaño de los rectángulos como su color están determinados por el valor de Ventas: cuanto mayor sea la suma de las ventas de cada categoría, mayor será el cuadro y más oscuro.
5. Arrastre la dimensión Modo de envío hasta Color, en la tarjeta Marcas. En la vista resultante, el Modo de envío determinará el color de los rectángulos y los ordenará en cuatro áreas distintas según corresponda. Ventas determinará el tamaño de los rectángulos:
    
    ![Un diagrama de árbol que muestra las ventas en varias subcategorías de productos.](/tableau/current/es-es/public/desktop/es-es/Img/tree_3_10.0.png)
6. Pruebe otra opción para modificar el diagrama de árbol: haga clic en el botón **Deshacer** para quitar el Modo de envío de la vista.
7. Arrastre la medida Ganancias hasta Color en la tarjeta Marcas. Ahora, Profit determina el color de los rectángulos y Sales el tamaño:
    
    ![Un diagrama de árbol que revela subcategorías de productos según su beneficio total.](/tableau/current/es-es/public/desktop/es-es/Img/tree_4_10.0.png)

Con los diagramas de árbol, los elementos Tamaño y Color son cruciales. Puede colocar medidas en Tamaño y Color, pero no sirve de nada colocarlas en otros sitios. Los diagramas de árbol no tienen límite de dimensiones, incluso se pueden colocar una o dos en Color. A partir de ahí, al agregar dimensiones lo único que se consigue es dividir el diagrama de árbol en un número aún mayor de rectángulos más pequeños. Para obtener información sobre cómo colocar dos dimensiones en Color en un diagrama de árbol, consulte [Ejemplo: varios campos sobre el color](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_markproperties_color_ex1.htm).