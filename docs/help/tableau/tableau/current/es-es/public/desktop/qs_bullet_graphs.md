---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11c8600f85714faf447c25b6c92db2300a37a90e2c6a9185672254856d85317b
title: "Inicio rápido: Gráficos de bala"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/qs_bullet_graphs.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/qs_bullet_graphs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0d38b3c1bce4ddd2018f94dbc254e874144b5c4d7cad196fc8c082ed505bb09
description: "Quick start: build a bullet graph to compare a measure against reference lines."
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear un gráfico de bala

Un gráfico de bala es una variación de un gráfico de barras desarrollado para reemplazar los indicadores y medidores de un dashboard. Este gráfico resulta útil para comparar el rendimiento de una medida primaria con una o varias medidas más. Consiste en una medida que forman las barras y una segunda medida representada como una línea de referencia con bandas de distribución. Para obtener más información sobre cómo crear o leer un gráfico de bala, consulte [Gráficos de balas](https://www.tableau.com/es-es/chart/what-is-bullet-graph) en el sitio web de Tableau. Más abajo tiene un gráfico con una sola bala que muestra la comparación entre el turismo saliente y el turismo entrante.

Los bloques de diseño básicos de un gráfico de bala son los siguientes:

- **Tipo de marca**: Barra (o automática)
- **Estante Columnas**: Primera medida
- **Estante Filas**: Dimensión
- **Detalle** y **línea de referencia con bandas de distribución**: Segunda medida

Siga estos pasos para crear un gráfico de bala:

1. Conéctese a fuente de datos Indicadores Mundiales.
2. Vaya a una nueva hoja de trabajo.
3. En el panel **Datos**, en la carpeta **Desarrollo**, seleccione varios campos Turismo entrante y Turismo saliente (mantenga presionada la tecla Mayús para seleccionar varios campos).
4. En la parte superior derecha de la barra de herramientas, seleccione Mostrarme.
5. En Mostrarme, seleccione **Gráfico de bala**.
6. Haga clic en Mostrarme de nuevo para cerrarlo.
7. Desde el panel **Datos**, arrastre Región al estante Filas.
    
    El gráfico se actualiza y se parece al siguiente:
    
    ![Una visualización con un gráfico de bala que representa el turismo entrante por región.](/tableau/current/es-es/public/desktop/es-es/Img/bullet_graph2.png)

### Compruebe su trabajo. Consulte los pasos del 3 al 7 descritos a continuación:

![Crear un gráfico de bala en Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/bullet_graph1.gif)

Nota: En Tableau 2020.2 y versiones posteriores, el panel Datos ya no muestra Dimensiones y Medidas como etiquetas. Los campos se enumeran por tabla o carpeta.

### Intercambiar campos de línea de referencia

A veces, es conveniente intercambiar los campos de líneas de referencia. Por ejemplo, el turismo entrante se muestra como una distribución de referencia en lugar de una barra.

Para intercambiar las dos medidas, haga clic con el botón derecho (haga clic y mantenga pulsada la tecla Control en el Mac) en el eje y seleccione Intercambiar campos de línea de referencia.

![Menú contextual del gráfico de bala con la opción Intercambiar campos de línea de referencia resaltada](/tableau/current/es-es/public/desktop/es-es/Img/bulletgraph3_qs.png)

### Editar la distribución

Haga clic con el botón derecho (haga clic y mantenga pulsada la tecla Control en el Mac) en el eje en la vista, seleccione Editar línea de referencia y luego seleccione una de las líneas de referencia que se deben modificar.

![Cuadro de diálogo Editar línea de referencia, banda o cuadro con la opción de valor de cálculo seleccionada para mostrar que se establecen porcentajes del 60 y el 80 % del presupuesto de ventas promedio.](/tableau/current/es-es/public/desktop/es-es/Img/bulletgraph4_qs.png)