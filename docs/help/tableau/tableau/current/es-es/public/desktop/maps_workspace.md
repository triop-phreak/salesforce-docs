---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3147dba9d88db2d3d7b400c81114ca01f0991e2da6b1e313d0d54c2fedf88199
title: El área de trabajo de mapeo en Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_workspace.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2801b2a39ebcc7100e310e472cf5eb15d5133d4c064e37e23dd3ec497a8131b9
description: Understand the elements of the Tableau mapping workspace.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# El área de trabajo de mapeo en Tableau

El área de trabajo de mapeo en Tableau consta de los siguientes elementos.

  

![Espacio de trabajo de mapas etiquetado con 6 puntos.](/tableau/current/es-es/public/desktop/es-es/Img/maps_workspace1.png)

## ![Icono número 1.](/tableau/current/es-es/public/desktop/es-es/Img/maps_workspace_number1.png) El panel Datos

El panel Datos organiza los datos de ubicación en dimensiones y medidas. Normalmente, los campos de ubicación (nombres de países, estados y ciudades, por ejemplo) deberían ser dimensiones y los campos de latitud y longitud, medidas. Sin embargo, hay algunos casos en los que los campos de latitud y longitud pueden ser dimensiones.

En el panel Datos, si aparece un icono de globo junto a una ubicación, significa que se ha asignado un rol geográfico a ese campo. Para obtener más información, consulte [Asignar funciones geográficas](https://help.tableau.com/current/public/desktop/es-es/maps_geographicroles.htm).

![Panel Datos con llamadas que apuntan a campos que tienen funciones geográficas aplicadas.](/tableau/current/es-es/public/desktop/es-es/Img/maps_workspace2.png)

**A**: Icono de globo. Indica que un campo es un campo geográfico y que Tableau puede asignarlo automáticamente.

**B**: Campos de ubicación. Estos campos categóricos, a menudo nombres de ubicaciones, se pueden encontrar en Dimensiones. A menudo Tableau los reconoce.

**C**: Campos generados Latitud y Longitud. Cuando tiene campos geográficos en la fuente de datos, a menudo Tableau genera campos Latitud y Longitud. Puede usarlos para crear su mapa, o bien incluir sus propios campos de latitud y longitud.

## ![Icono número 2.](/tableau/current/es-es/public/desktop/es-es/Img/maps_workspace_number2.png) La tarjeta Marcas

La tarjeta Marcas es donde controla la granularidad y los detalles visuales de su vista de mapa. En la tarjeta Marcas, puede arrastrar ubicaciones a Detalle para añadir más granularidad, arrastrar campos a Color, Tamaño o Etiqueta para añadir detalles visuales, o cambiar el tipo de mapa de uno de puntos a uno de polígonos.

![La tarjeta Marcas con llamadas que apuntan a áreas en la tarjeta de Marcas donde puede cambiar el tipo de Marca, agregar una etiqueta o agregar detalles.](/tableau/current/es-es/public/desktop/es-es/Img/maps_workspace3.png)

**A**: Añada campos de ubicación a Detalle para crear un mapa y añadir granularidad a la vista.

**B**: Seleccione el tipo de marca Automático para un mapa de puntos y el tipo de marca Mapa para un mapa (completo) de polígonos.

**C**: Añada campos a Color, Tamaño y Etiqueta para cambiar los detalles visuales de las marcas (puntos de datos) en la vista.

## ![Icono número 3.](/tableau/current/es-es/public/desktop/es-es/Img/maps_workspace_number3.png) La barra de herramientas de vista

La barra de herramientas de vista incluye muchas de las herramientas que es posible que necesite para explorar los datos del mapa.

![La barra de herramientas del espacio de trabajo de Mapas.](/tableau/current/es-es/public/desktop/es-es/Img/maps_workspace4.png)

**A**: Use el icono de búsqueda en mapa para buscar ubicaciones en su mapa.

**B**: Use los iconos de más y menos para acercar o alejar el mapa.

**D**: Use el icono de área de zoom para aumentar el zoom en un área específica del mapa.

**E**: Use el icono de panorámica para desplazarse por el mapa.

**F**: Use las herramientas de selección para seleccionar puntos de datos dentro de un rectángulo, círculo o área dibujada. También puede medir distancias con la herramienta de selección de círculo. Para obtener más información, consulte, [Medir distancias entre puntos de datos y ubicaciones en un mapa](https://help.tableau.com/current/public/desktop/es-es/maps_measure_distance.htm).

## ![Icono número 4.](/tableau/current/es-es/public/desktop/es-es/Img/maps_workspace_number4.png) El menú Mapa

El menú Mapa contiene varias opciones específicas para mapas:

- Seleccione **Mapa** > **Mapas en segundo plano** para añadir un servicio de mapa (como Mapbox o un servidor WMS) o para alternar entre los mapas de fondo que tenga disponibles en su libro de trabajo. Para obtener más información, consulte [Importar su propio mapa de fondo](https://help.tableau.com/current/public/desktop/es-es/maps_options.htm#Import).
- Seleccione **Mapa** > **Imágenes en segundo plano** para añadir una imagen estática en lugar de un mapa de fondo a su vista.
- Seleccione **Mapa** > **Geocodificación** para importar ubicaciones que Tableau no reconoce a su libro de trabajo. Para obtener más información, consulte [Geocodificar ubicaciones que Tableau no reconozca y trazarlas en un mapa](https://help.tableau.com/current/public/desktop/es-es/custom_geocoding.htm).
- Seleccione **Mapa** > **Editar ubicaciones** para editar los datos de ubicación a fin de que coincidan con los datos de mapa de Tableau. Para obtener más información, consulte [Editar ubicaciones desconocidas o ambiguas](https://help.tableau.com/current/public/desktop/es-es/maps_editlocation.htm).
- Seleccione **Mapa** > **Capas de mapas** para personalizar su estilo de mapa de fondo, añadir o quitar capas de mapas, o añadir capas de datos de EE. UU. Para obtener más información, consulte [Personalizar el aspecto del mapa](https://help.tableau.com/current/public/desktop/es-es/maps_options.htm).
- Seleccione **Mapa** > **Opciones de mapa** para controlar si las personas pueden desplazarse y hacer zoom, buscar ubicaciones o usar la barra de herramientas de vista. Para obtener más información, consulte [Personalizar cómo las personas interactúan con su mapa](https://help.tableau.com/current/public/desktop/es-es/maps_customize_interaction.htm).

## ![Icono número 5.](/tableau/current/es-es/public/desktop/es-es/Img/maps_workspace_number5.png) Los estantes Columnas y Filas

Los estantes Columnas y Filas son los lugares en los que coloca los campos de latitud y longitud. La longitud se coloca en el estante Columnas y la latitud en el estante Filas, independientemente de si son sus campos de latitud o longitud, o los campos generados que crea Tableau.

![Los estantes Filas y Columnas en una hoja de cálculo de Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/maps_workspace5.png)

## ![Icono número 6.](/tableau/current/es-es/public/desktop/es-es/Img/maps_workspace_number6.png) La vista de mapa

Este es su mapa. A medida que realice campos en él, la visualización se actualizará. Esta visualización es dinámica y puede interactuar con ella. Sitúe el cursor sobre las marcas para obtener más información sobre cada ubicación. Puede editar la información que se muestra en la descripción emergente que aparece mediante el botón Descripción emergente de la tarjeta Marcas. Para obtener más información, consulte [Añadir descripciones emergentes a las marcas](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_markproperties.htm#TooltipProp) y [Crear vistas en descripciones emergentes (visualización en descripción emergente)](https://help.tableau.com/current/public/desktop/es-es/viz_in_tooltip.htm).

  

Además de las opciones disponibles en el área de trabajo de mapeo, Tableau proporciona muchas otras opciones para analizar sus datos. Puede [crear territorios personalizados](https://help.tableau.com/current/public/desktop/es-es/maps_custom_territories.htm), [filtrar datos de las vistas](https://help.tableau.com/current/public/desktop/es-es/filtering.htm), [configurar parámetros](https://help.tableau.com/current/public/desktop/es-es/parameters_create.htm), [crear conjuntos](https://help.tableau.com/current/public/desktop/es-es/sortgroup_sets_create.htm) y muchas más acciones.

## Consulte también

[Introducción a la creación de mapas con Tableau](https://help.tableau.com/current/public/desktop/es-es/buildexamples_maps.htm)