---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f9cec47d1c3080ab21cd659189610a6431bdf339c023408987d951f1750c5d7
title: Crear gráficos con marcas de densidad (mapa de calor)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/buildexamples_density.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/buildexamples_density.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80d8bcb8d6aa6193db31fbdc0afdacc842897e5202ce68901574fa09bc2b86db
description: Build a density mark heatmap to reveal patterns in dense, overlapping data points.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Crear gráficos con marcas de densidad (mapa de calor)

Use el gráfico de densidad para visualizar patrones o tendencias en datos densos que presentan muchas marcas superpuestas. Tableau lleva a cabo esta acción agrupando marcas superpuestas y codificándolas por colores en función del número de marcas que hay en el grupo.

Los mapas de densidad le permiten identificar ubicaciones con más o menos puntos de datos.

En Tableau, puede crear un gráfico utilizando la marca de densidad; para ello, debe colocar al menos una medida continua en el estante Columnas y al menos una dimensión o medida en el estante Filas (o viceversa) y, a continuación, debe añadir un campo a la tarjeta Marcas.

**Nota:** Los gráficos de densidad funcionan mejor si se utilizan con fuentes de datos que contienen un gran número de puntos de datos.

Los bloques de diseño básicos de un gráfico de densidad son los siguientes:

- **Tipo de marca**: Densidad
- **Estantes Filas y Columnas**: Al menos una medida continua y al menos una medida o dimensión
- **Tarjeta Marcas**: Al menos una medida continua

Los gráficos de densidad utilizan el tipo de marca Densidad. De forma predeterminada, Tableau utilizará el tipo de marca automático.

Para mostrar cómo pueden contribuir los gráficos de densidad a que las marcas superpuestas tengan sentido en Tableau, empezaremos con un diagrama de dispersión con una gran cantidad de marcas y lo volveremos a crear como gráfico de densidad.

Siga estos pasos para utilizar un gráfico de densidad para ver pedidos por fecha:

1. Abra la fuente de datos **Indicadores Mundiales** de la sección **Fuentes de datos guardadas** de la pantalla de inicio.
    
    ![Una lista de fuentes de datos guardadas con "Indicadores mundiales" seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/density_world.png)
2. En la carpeta Salud, arrastre **Tasa de mortalidad infantil** al estante Columnas. Tableau agrega la medida como una suma y crea un eje horizontal.
3. Arrastre **Esperanza de vida de mujeres** al estante **Filas**. Ahora tiene un diagrama de dispersión de una marca.
    
    ![un diagrama de dispersión con una marca](/tableau/current/es-es/public/desktop/es-es/Img/density_onepoint.png)
4. Mortalidad infantil y Esperanza de vida figuran como **suma**, y no como promedio. Haga clic con el botón derecho en ambas medidas y cambie Medida (Suma) por **Promedio**.
    
    ![El menú Medida (Suma)](/tableau/current/es-es/public/desktop/es-es/Img/density_average.png)
5. Arrastre la dimensión **País/región** a **Detalles** en la tarjeta Marcas.
    
    Ahora, hay muchas más marcas en la vista. El número de marcas en la vista ahora es igual al número de países de este conjunto de datos. Si sitúa el cursor sobre una marca, podrá ver el nombre del país, la esperanza de vida de las mujeres y la tasa de mortalidad infantil.
    
    ![un diagrama de dispersión con una descripción emergente](/tableau/current/es-es/public/desktop/es-es/Img/density_circlemarks.png)
    
    Hemos creado un diagrama de dispersión básico, pero en la vista hay una gran variedad de marcas superpuestas y cuesta ver dónde son más densas las marcas.
6. En la tarjeta **Marcas**, seleccione **Densidad** en el menú para convertir este diagrama de dispersión en un gráfico de densidad.
    
    Tableau ha creado un gráfico de densidad superponiendo marcas, denominadas kernels, y aplicando una codificación por colores donde se solapan estos kernels. Cuantos más puntos de datos superpuestos haya, más intenso será el color.
    
    ![Un diagrama de dispersión que muestra la correlación entre la tasa de mortalidad infantil promedio y la esperanza de vida promedio de las mujeres.](/tableau/current/es-es/public/desktop/es-es/Img/density_bluedensity.png)
    
    Tableau ha seleccionado de forma predeterminada una paleta de colores azul, pero puede elegir entre diez paletas de colores de densidad o cualquiera de las paletas existentes.
7. Seleccione **Color** en la tarjeta **Marcas** y, en el menú, seleccione **Densidad multicolor claro**.
    
    ![Las opciones de color para el tipo de marca de densidad](/tableau/current/es-es/public/desktop/es-es/Img/density_colorpalette.png)
    
    Los nombres de las paletas de colores indican si están pensadas para utilizarse en gráficos con fondos oscuros o claros. Como este gráfico tiene un fondo claro, hemos elegido una paleta clara. Esta acción cambiará la paleta de colores del gráfico. Las áreas más concentradas se mostrarán de color rojo, mientras que las áreas que no tengan marcas superpuestas se mostrarán de color verde.
    
    **Nota:** Las leyendas de color no están disponibles para las marcas de densidad.
8. En el menú Color, utilice el control deslizante de intensidad para aumentar o reducir la intensidad de las marcas de densidad. Por ejemplo, si aumenta la intensidad, se reducirán los puntos de “calor máximo” de sus datos, de manera que aparecerán más.
    
    ![Una paleta de colores de densidad aplicada a una visualización.](/tableau/current/es-es/public/desktop/es-es/Img/density_colors.gif)
9. Seleccione **Tamaño** en la tarjeta Marcas para ajustar el tamaño del kernel de la densidad.
    
    ![Aumente el tamaño de marca.](/tableau/current/es-es/public/desktop/es-es/Img/kernel.gif)

Para obtener más información, consulte [Cambiar el tipo de marca en la vista](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_marktypes.htm) y [Crear mapas de calor que muestran tendencias o densidades en Tableau](https://help.tableau.com/current/public/desktop/es-es/maps_howto_heatmap.htm).