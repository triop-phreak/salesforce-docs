---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ea1685e3e59931d1c7f40bb08300024db7d11e36044d12a0ca947d8f8216c36
title: Explorar e inspeccionar datos en una vista
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/data_explore_analyze_interact.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/data_explore_analyze_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83b33bcb050695145b3d2dd4c47eb199c0932c7fcc267ecf57ec1016af2d70a5
description: Explore and inspect data in a view using mark selection, tooltips, and analytics objects.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Explorar e inspeccionar datos en una vista

Cuando vaya a explorar y analizar la vista, Tableau ofrece una selección de herramientas de inspección de datos dinámicos que sirven para aislar los datos que le interesan. Por ejemplo, si tiene una vista de datos densa, se puede centrar en una región determinada, seleccionar un grupo de valores atípicos y ver las filas de la fuente de datos subyacentes de cada marca.

## Seleccionar marcas para resaltar puntos de datos en la vista

La manera más sencilla de resaltar en una vista es seleccionar las marcas que desee resaltar. Al seleccionar manualmente una marca en la vista, el resto de las marcas se atenúan para centrar la atención en la selección. La selección se guarda con el libro de trabajo.

Para obtener más información sobre cómo usar las herramientas de selección, consulte [Seleccionar marcas](https://help.tableau.com/current/pro/desktop/es-es/inspectdata_pan_zoom.htm#Select). Consulte también [Resalto de leyendas](https://help.tableau.com/current/pro/desktop/es-es/actions_highlight_colorlegend.htm), [Resaltar puntos de datos en su contexto](https://help.tableau.com/current/pro/desktop/es-es/actions_highlight_highlighter.htm), [Botón Resaltar de la barra de herramientas](https://help.tableau.com/current/pro/desktop/es-es/actions_highlight_toolbar.htm) y [Acciones de resaltado](https://help.tableau.com/current/pro/desktop/es-es/actions_highlight.htm).

Para seleccionar varias marcas, mantenga presionada la tecla Control en el teclado (tecla Comando en un Mac) mientras selecciona todas las marcas. También puede usar una de las herramientas de selección avanzadas para seleccionar marcas dentro de una forma específica.

![Ejemplo de selección de varias marcas en una vista](/tableau/current/es-es/pro/desktop/es-es/Img/select_marks_highlight.gif)

También puede seleccionar marcas y encabezados para filtrar lo que se va a mostrar en la vista. Para obtener más información, consulte [Seleccionar mantener o excluir puntos de datos en la vista](https://help.tableau.com/current/pro/desktop/es-es/filtering.htm#SelectData) y [Seleccionar encabezados para filtrar datos](https://help.tableau.com/current/pro/desktop/es-es/filtering.htm#SelectHeaders).

## Analizar marcas seleccionadas utilizando descripciones emergentes

Si selecciona una o varias marcas en una vista y sigue situado en el mismo punto, en la descripción emergente aparecerán varias opciones para inspeccionar los datos.

<table><tbody><tr><td><b>Versión de <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></b></td><td><b>Versión web</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/inspectdata_select_marks1.png" alt="Ejemplo de descripción emergente de Tableau Desktop"></p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/inspectdata_select_marks_web.png" alt="Ejemplo de descripción emergente de la creación web"></p></td></tr></tbody></table>

Las descripciones emergentes proporcionan información adicional sobre las marcas de la vista, así como las siguientes opciones de análisis de datos:

- Mantener solamente las marcas seleccionadas en la vista. ![Solo conservar](/tableau/current/es-es/pro/desktop/es-es/Img/inspectdata_select_marks5.png)
    
    Para obtener más información, consulte [Seleccionar mantener o excluir puntos de datos en la vista](https://help.tableau.com/current/pro/desktop/es-es/filtering.htm#SelectData).
- Excluir las marcas seleccionadas de la vista. ![Excluir](/tableau/current/es-es/pro/desktop/es-es/Img/inspectdata_select_marks6.png)
    
    Para obtener más información, consulte [Seleccionar mantener o excluir puntos de datos en la vista](https://help.tableau.com/current/pro/desktop/es-es/filtering.htm#SelectData).
- Crear un grupo basado en las marcas seleccionadas. ![Icono de clip de papel](/tableau/current/es-es/pro/desktop/es-es/Img/inspectdata_select_marks7.png) Para obtener más información, consulte [Corregir errores de datos o combinar miembros de dimensión mediante la agrupación de datos](https://help.tableau.com/current/pro/desktop/es-es/sortgroup_groups.htm).
- Crear un conjunto que contenga las marcas seleccionadas (solo Tableau Desktop). ![Icono de conjuntos](/tableau/current/es-es/pro/desktop/es-es/Img/inspectdata_select_marks8.png) Para obtener más información, consulte [Crear conjuntos](https://help.tableau.com/current/pro/desktop/es-es/sortgroup_sets_create.htm).
- Ver los datos subyacentes de las marcas seleccionadas.![Icono de Ver datos subyacentes](/tableau/current/es-es/pro/desktop/es-es/Img/inspectdata_select_marks9.png) Para obtener más información, consulte [Ver datos subyacentes](https://help.tableau.com/current/pro/desktop/es-es/inspectdata_viewdata.htm).

Para obtener información relacionada sobre las descripciones emergentes, consulte [Descripciones emergentes](https://help.tableau.com/current/pro/desktop/es-es/view_parts.htm#Tooltips).

Para obtener información detallada sobre herramientas de análisis relacionadas, consulte [Zoom, vistas panorámicas y selección de marcas](https://help.tableau.com/current/pro/desktop/es-es/inspectdata_pan_zoom.htm), [Deshacer y rehacer](https://help.tableau.com/current/pro/desktop/es-es/inspectdata_undo.htm), y [Líneas de caída](https://help.tableau.com/current/pro/desktop/es-es/inspectdata_droplines.htm).

## Resaltar datos por categoría en las descripciones emergentes

Si incluye dimensiones o medidas discretas (categóricas) en la descripción emergente, puede usarlas para seleccionar marcas en la vista que tienen los mismos valores. Si la selección de descripción emergente está activada en la hoja de trabajo, estos campos aparecen como texto subrayado al situar el ratón sobre ellos. Al hacer clic en la descripción emergente, se seleccionan todas las marcas de la vista que tienen el mismo valor.

En el ejemplo siguiente, al hacer clic en Bill Shonely (el valor de Customer Name) en la descripción emergente, se seleccionan las marcas de la vista que también incluyen a Bill Shonely como cliente y todas las demás se atenúan.

![Ejemplo de filtro de descripción emergente](/tableau/current/es-es/pro/desktop/es-es/Img/tooltipselection2.png)

Para activar o desactivar esta funcionalidad, seleccione la casilla de verificación Permitir selección por categoría en el cuadro de diálogo Editar descripciones emergentes. Para obtener más información sobre cómo establecer las propiedades de las descripciones emergentes, consulte [Añadir descripciones emergentes a las marcas](https://help.tableau.com/current/pro/desktop/es-es/viewparts_marks_markproperties.htm#TooltipProp).

## Explorar datos en mapas

Los mapas de Tableau pueden ayudarlo a encontrar ubicaciones y analizar datos de todo el mundo rápidamente. Existen muchas formas de explorar e interactuar con las vistas de mapa. Puede ampliar y reducir, panoramizar, seleccionar marcas con la barra de herramientas de la vista e incluso buscar ubicaciones en todo el mundo con la búsqueda de mapa.

![Ejemplo de mapas de Tableau](/tableau/current/es-es/pro/desktop/es-es/Img/zoom_pan_maps_srvr.png)

Para obtener más información detallada, consulte [Explorar datos en mapas](https://help.tableau.com/current/pro/desktop/es-es/maps_explore.htm), [Buscar ubicaciones en el mapa](https://help.tableau.com/current/pro/desktop/es-es/maps_mapsearch.htm) y [Medir distancias entre puntos de datos y ubicaciones en un mapa](https://help.tableau.com/current/pro/desktop/es-es/maps_measure_distance.htm).

## Añadir objetos de análisis a la vista (líneas de tendencia, pronósticos, bandas y líneas de referencia)

Arrastre líneas de referencia, diagramas de caja y bigotes, pronósticos de líneas de tendencia y otros elementos a la vista desde el panel Análisis (en la parte izquierda del área de trabajo). Alterne entre el panel Datos y el panel Análisis haciendo clic en las pestañas situadas en la parte superior de la barra lateral. Para obtener más información detallada, consulte [Aplicar análisis avanzado a una vista (panel Análisis)](https://help.tableau.com/current/pro/desktop/es-es/environ_workspace_analytics_pane.htm).

![Panel Análisis](/tableau/current/es-es/pro/desktop/es-es/Img/environ_analytics_pane.png)

Panel Análisis de Tableau Desktop

En Tableau Desktop, las opciones para añadir objetos de análisis a la vista están disponibles en el panel o el menú Análisis, o en el contexto de la vista. Por ejemplo, las líneas de referencia y las bandas están disponibles cuando edita un eje, y las líneas de tendencia y los pronósticos están disponibles desde el menú Análisis.

El panel Análisis permite acceder a las distintas opciones mediante arrastrar y soltar.

En Internet, la mayoría de los objetos de análisis están disponibles desde el panel Análisis.

## Comparar datos de marcas con líneas recalculadas

Si una vista contiene un objeto de análisis (como una línea de promedio, una línea de constantes, una línea de tendencia, una línea de referencia, o una línea o banda de distribución), al seleccionar una o varias marcas de la vista se pueden comparar al instante los datos de análisis de las marcas seleccionadas con todos los datos de la vista.

Por ejemplo, al seleccionar las marcas de una vista que contenga una línea de tendencia, se crea una segunda línea de tendencia recalculada, cuyo valor solo es determinado por las marcas seleccionadas, por lo que se puede comparar la tendencia específica con la tendencia general.

![Comparación de dos vistas con una línea de tendencia recalculada](/tableau/current/es-es/pro/desktop/es-es/Img/inspectdata_select_marks2.png)

Las líneas recalculadas se muestran de manera predeterminada al seleccionar marcas en una vista que ya contenga objetos de análisis. En Tableau Desktop, si no desea que se creen líneas recalculadas, puede desactivarlas.

**Desactivar las líneas recalculadas (solo Tableau Desktop):**

1. Seleccione un objeto de análisis en la vista (como una línea de tendencia) y haga clic en Editar.
2. En el cuadro de diálogo **Editar**, desactive la casilla Mostrar línea recalculada para puntos de datos resaltados o seleccionados.
    
    ![Editar la selección del cuadro de diálogo](/tableau/current/es-es/pro/desktop/es-es/Img/inspectdata_select_marks3.png)

Como alternativa, haga clic con el botón derecho (o presione la tecla Control y haga clic en un Mac) en un objeto de análisis de la vista y desactive la opción Mostrar línea recalculada.

Cuando vuelva a la vista y seleccione o resalte marcas, no se mostrarán líneas recalculadas. Para obtener más información, consulte [Acciones de resaltado](https://help.tableau.com/current/pro/desktop/es-es/actions_highlight.htm).

### Líneas recalculadas y acciones de resaltado

Las líneas recalculadas también funcionan con las acciones de resaltar, tanto en hojas de trabajo como en dashboards.

Por ejemplo, si crea una acción de resaltar en un dashboard, al seleccionar marcas en una hoja, también se resaltarán marcas en el resto de las hojas del dashboard. Si el resto de las hojas contienen líneas de tendencia, líneas de referencia u otros objetos de análisis, las líneas recalculadas se mostrarán cuando se actualicen las vistas.

![Ejemplo de líneas recalculadas y acciones de resaltado](/tableau/current/es-es/pro/desktop/es-es/Img/inspectdata_select_marks4.png)

## Utilizar detalles de fecha para ver información de visualización

A partir de la versión 2019.3, Tableau Catalog está disponible como parte de la oferta de Data Management para Tableau Server y Tableau Cloud. Si Tableau Catalog está habilitado en su entorno, puede usar el panel Detalles de los datos para ver la información de visualización. (Para obtener más información sobre Tableau Catalog, consulte "Acerca de Tableau Catalog" en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm)).

Cuando mira una vista publicada y Tableau Catalog está habilitado en su entorno, puede ver información sobre los datos utilizados en la vista seleccionando Detalles de los datos en la barra de herramientas situada encima de la vista en libros de trabajo y cuadros de mando. En los detalles se incluye:

- Una línea que muestra el número de veces que se ha visto una hoja o un dashboard en las últimas 12 semanas.
- Información sobre el libro de trabajo (nombre, proyecto, autor, fecha de modificación, advertencia de calidad de los datos).
- Las fuentes de datos utilizadas en la hoja o dashboard.
- Una lista de los campos en uso. Seleccione un campo para ver los metadatos del campo, como una descripción o un cálculo.

![Panel de ejemplo de Detalles de los datos](/tableau/current/es-es/pro/desktop/es-es/Img/dm_data_details_sparkline.png)

Los enlaces del panel Detalles de los datos le llevan a ese elemento, que se abre en una ventana aparte.

Si hay una advertencia de calidad de los datos en el linaje de cualquiera de los datos utilizados en una vista, libro de trabajo o dashboard, la pestaña Detalles de los datos muestra un círculo azul con un signo de exclamación blanco. Haga clic en la pestaña Detalles de los datos y, a continuación, en la advertencia de calidad de los datos para ver los detalles de la advertencia.

![Ver detalles de advertencia de calidad de los datos](/tableau/current/es-es/pro/desktop/es-es/Img/dm_data_details_dqw.png)

### Advertencias de calidad de datos de alta visibilidad

Cuando una advertencia de calidad de datos se categoriza como importante, por ejemplo, por el propietario del elemento de datos o un administrador:

- Aparece una notificación cuando alguien abre una vista publicada que utiliza los datos afectados, con un vínculo al panel Detalles de datos:  
      
    ![Aparece un mensaje de información de advertencia de calidad de los datos a la vista](/tableau/current/es-es/pro/desktop/es-es/Img/dm_dqw_hv_alert.png)
- En el panel Detalles de datos (y en otras partes de Tableau), la visibilidad de la advertencia se genera mediante un símbolo de advertencia amarillo:  
      
    ![Advertencia de calidad de los datos de alta visibilidad en el panel Detalles de datos](/tableau/current/es-es/pro/desktop/es-es/Img/dm_dqw_hv_datadet.png)

### Los campos pueden mostrar descripciones ascendentes

Si un campo utilizado en una vista no tiene una descripción en el libro de trabajo, Catalog puede consultar y mostrar la descripción del campo o columna anterior a él, si existen. Si una fuente de datos publicada se encuentra en la corriente ascendente y tiene una descripción para este campo, el panel Detalles de los datos mostrará la descripción del campo. Si no, este campo muestra la descripción de la columna a la que el campo hace referencia en la tabla anterior.

Cuando un campo hereda su descripción de una fuente ascendente, aparece un icono de información junto a la Descripción, que indica de dónde se heredó la descripción.

![El texto del icono de información describe de dónde vino la descripción](/tableau/current/es-es/pro/desktop/es-es/Img/dm_data_details_description.png)

Algunos campos, como un campo calculado, un campo de grupo o un campo de conjunto no admiten mostrar una descripción de una fuente ascendente. Además, los libros de trabajo y las fuentes de datos no admiten la visualización de descripciones de campos o columnas ascendentes.

Para obtener información sobre cómo agregar descripciones, consulte "Agregar o editar descripciones" en [Administrar contenido web](https://help.tableau.com/current/pro/desktop/es-es/qs_content_page.htm#add-or-edit-descriptions).

## Otros artículos de esta sección