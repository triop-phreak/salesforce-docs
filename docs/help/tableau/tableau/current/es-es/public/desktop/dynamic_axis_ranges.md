---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d1a76347cfd7a101905a71cc2375647d6f7f0d9c2db748de43f304d5ac4f287
title: Usar rangos de ejes dinámicos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/dynamic_axis_ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/dynamic_axis_ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cfd2b3925ba444d7564e5cb78b990e9e999f2352f5dae16a48c517ee8f0f099
description: Use dynamic axis ranges to update a view's axis based on a parameter or user selection.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Usar rangos de ejes dinámicos

Es importante que sus usuarios comprendan el rango representado en una visualización para que puedan analizar correctamente los datos. Especialmente cuando se analizan varias visualizaciones en un dashboard o varias hojas de trabajo al mismo tiempo, puede resultar fácil para los usuarios malinterpretar los datos cuando el rango de los ejes es diferente entre las visualizaciones. Por ejemplo, cuando aparecen dos gráficos de barras uno al lado del otro, es posible que las barras de ambos gráficos parezcan tener tamaños equivalentes. Sin embargo, los ejes pueden tener rangos muy diferentes, lo que hace que los gráficos sean engañosos.

Para ayudar a los usuarios a comprender los rangos de ejes dinámicos, en la versión 2023.3 y posteriores, los autores pueden usar rangos de ejes dinámicos para establecer los valores mínimo y máximo de un rango de ejes mediante parámetros numéricos o parámetros de fecha. Luego, a medida que los usuarios naveguen por las visualizaciones, los ejes se actualizarán sincrónicamente. Esto hace más fácil a los usuarios analizar datos en visualizaciones de manera precisa. Y al limitar el rango de datos, puede ver un subconjunto de datos sin filtrar los datos subyacentes ni afectar el promedio móvil de sus datos.

Los rangos de ejes dinámicos también se pueden utilizar para ampliar o acortar el rango de un eje sin filtrar los datos subyacentes. Esto es ideal para mostrar el progreso respecto de un objetivo o mostrar un promedio móvil.

## Tipos de campo compatibles

Los rangos de ejes dinámicos admiten cualquier parámetro que sea compatible con el eje continuo seleccionado, por ejemplo:

- Parámetros numéricos
- Parámetros temporales (date or dateTime)

## Configurar un rango de ejes dinámico basado en la selección

A partir de Tableau 25.3, puede actualizar automáticamente el rango de ejes en función de la selección de área, lo que elimina la necesidad de flujos de trabajo separados de parámetros y acciones de parámetros.

1. Desde una hoja de trabajo, haga clic con el botón derecho en el eje y seleccione Editar eje…
2. Para el rango, seleccionePersonalizar.
3. Expanda los menús desplegables, seleccione Actualizar en la interacción para los puntos de rango de inicio y fin.
4. Cierre el cuadro de diálogo.
5. Vuelva a la visualización y seleccione un área de la visualización para establecer el valor correspondiente para el punto de rango elegido.  
      
    ![Cuadro de diálogo Editar eje con opción para establecer un rango personalizado para que comience y finalice según la interacción.](/tableau/current/es-es/public/desktop/es-es/Img/dynamic_axis_selection.png)

## Configurar un rango de ejes dinámico con un parámetro existente

También puede configurar el rango de ejes dinámico vinculándolo a un parámetro existente.

1. Desde una hoja de trabajo, [cree un parámetro](https://help.tableau.com/current/pro/desktop/es-es/parameters_create.htm) para su eje.
2. Haga clic con el botón derecho en el eje y seleccione Editar eje.
3. Para el rango, seleccionePersonalizar. Luego, seleccione el parámetro que creó para la extensión del eje inicial o final.
4. Cierre el cuadro de diálogo.
5. Si está utilizando varias hojas en un dashboard, repita estos pasos para los ejes en las diferentes hojas.

![Una animación que muestra un parámetro utilizado para crear un rango de ejes dinámico y luego la animación muestra cómo el filtrado se ve afectado por los rangos dinámicos.](/tableau/current/es-es/public/desktop/es-es/Img/dynamic_axis_ranges.gif)

## Comprender las limitaciones y los casos extremos

Los rangos de ejes dinámicos no se actualizan dentro de [Historias](https://help.tableau.com/current/pro/desktop/es-es/stories.htm). Si se elimina el parámetro utilizado para el eje, el valor del parámetro más reciente permanecerá como extensión del eje. La próxima vez que edite el eje, un mensaje de error le pedirá que seleccione un nuevo parámetro para utilizar.