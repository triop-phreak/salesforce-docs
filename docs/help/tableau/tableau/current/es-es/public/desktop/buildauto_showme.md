---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44fd5d8a76f909e755383f31d7fc3082ead437dde1f6d0e2052b12167c4288b5
title: Usar Mostrarme para iniciar una vista
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/buildauto_showme.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/buildauto_showme.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47518afb075aeb433109e45c5ddae7e30a8defbb63b07536fb936d6c8dd0a75b
description: Use Show Me to automatically create a chart type from the fields you select in the Data pane.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Usar Mostrarme para iniciar una vista

Mostrarme crea una vista basada en los campos ya usados en la vista y los campos seleccionados en el panel Datos. Para abrir Mostrarme, haga clic en Mostrarme en la barra de herramientas ![Botón Mostrarme en la barra de herramientas.](/tableau/current/es-es/public/desktop/es-es/Img/environ_showmebutton.png).

## Iniciar una vista basada en los campos que selecciona

Para usar Mostrarme, seleccione los campos que desee analizar en el panel Datos y, a continuación, seleccione el tipo de visualización que quiera crear en el panel Mostrarme. Tableau evaluará automáticamente los campos seleccionados y permitirá elegir entre diferentes tipos de vistas apropiadas para los campos.

1. En el panel Datos, seleccione los campos que desee analizar. Mantenga presionada la tecla Ctrl (tecla Comando en un Mac) para realizar selecciones múltiples.
    
    ![Un panel Datos con una lista de dimensiones y medidas.](/tableau/current/es-es/public/desktop/es-es/Img/showme1_10.0.png)
2. Haga clic en Mostrarme en la barra de herramientas y, a continuación, seleccione el tipo de vista que desee crear.
    
    ![El menú de vista previa Mostrarme con una variedad de tipos de gráficos.](/tableau/current/es-es/public/desktop/es-es/Img/showme3.png)
    
    Al pasar el cursor sobre cada tipo de visualización, verá una descripción con los requisitos mínimos para cada tipo de visualización. En este ejemplo, hemos seleccionado barras apiladas.
3. Tableau crea automáticamente una vista de los datos.
    
    ![Gráficos de barras apiladas que ilustran las ventas y las ganancias en las distintas regiones desde 2011 hasta 2014.](/tableau/current/es-es/public/desktop/es-es/Img/showme2.png)

## Iniciar una vista basada en los campos de su fuente de datos

A partir de la versión 25.2, Tableau puede ayudar a crear la visualización utilizando campos de la fuente de datos, incluso si tiene pocos o ningún dato en la hoja de trabajo. Solo tiene que asegurarse de que su fuente de datos está seleccionada en el panel Datos.

Seleccione el tipo de visualización que desea crear y, a continuación, seleccione Elegir para mí.  
  
![](/tableau/current/es-es/public/desktop/es-es/Img/showme_chooseforme.png)

Tableau crea automáticamente una visualización con los campos de su fuente de datos. Puede arrastrar los campos a la visualización para restringir aún más la vista.

## Crear un gráfico de líneas con Mostrarme

En este ejemplo, usará Mostrarme para crear un gráfico de líneas donde se muestren las ganancias como una función de tiempo.

1. En el panel Datos, seleccione **\[Fecha de pedido\]** y **Ganancias**. Mantenga presionada la tecla Ctrl (o la tecla Comando en un Mac) cuando seleccione los campos.
2. Haga clic en Mostrarme en la barra de herramientas para mostrar la tarjeta Mostrarme (si aún no se muestra).
3. En el panel Mostrarme, consulte el tipo de vista que sugiere Tableau con un borde naranja.
    
    ![Panel Mostrarme con un tipo de gráfico de líneas seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/example6c.png)
    
    Como ya se ha seleccionado una dimensión de fecha y una medida, Tableau le sugiere que cree una vista de líneas. Una línea suele ser la forma óptima de conocer cómo cambian los valores de medidas a lo largo del tiempo.

En la vista siguiente se muestra el gráfico resultante. Cada punto de la línea representa la suma de ganancias del año correspondiente.

![Un gráfico de líneas que representa el aumento de las ganancias a lo largo del tiempo.](/tableau/current/es-es/public/desktop/es-es/Img/example6d_10.0.png)

Puede ver los puntos con mayor facilidad si hace clic en el botón Mostrar etiquetas de marca de la barra de herramientas.

![Un gráfico de líneas que representa el crecimiento de las ganancias a lo largo del tiempo con puntos de datos etiquetados con ganancias en dólares.](/tableau/current/es-es/public/desktop/es-es/Img/example6e_10.0.png)

## Crear un diagrama de dispersión con Mostrarme

En este ejemplo se usa Mostrarme para crear un diagrama de dispersión para mostrar la comparación entre ventas y ganancias de cada producto y cliente.

1. En el panel Datos, seleccione los campos de dimensión **Nombre de cliente** y **Nombre del producto** y los campos medidas de **Beneficios** y **Ventas**. Para seleccionar varios campos, mantenga presionada la tecla Ctrl (o la tecla Comando en un Mac) cuando haga clic en los campos.
2. Haga clic en Mostrarme en la barra de herramientas.
3. Seleccione el tipo de gráfico de diagrama de dispersión en Mostrarme.
    
    ![Panel Mostrarme con un tipo de diagrama de dispersión seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/example7c.png)

Tableau crea un diagrama de dispersión con los campos que seleccionó. Puede arrastrar los campos a la visualización para restringir aún más la vista.

![Un diagrama de dispersión que ilustra la correlación entre ganancias y ventas.](/tableau/current/es-es/public/desktop/es-es/Img/example7d_10.0.png)