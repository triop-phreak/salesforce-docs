---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb584984d610a8b35c23d72045d1b4f6b99d3f004c15e94dab92506eac23defa
title: Personalizar cómo las personas interactúan con su mapa
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_customize_interaction.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_customize_interaction.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce1a7393ff30ae5412b7d7317f85910c387d1be94cebac5f82197f219a1a9517
description: Customize how people interact with a map, including scale, search, pan, and zoom.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Personalizar cómo las personas interactúan con su mapa

Cuando crea una vista de mapa, hay varias formas predeterminadas en las que puede explorar e interactuar con la vista. Puede ampliar y reducir la vista, panoramizar, seleccionar marcas e incluso buscar ubicaciones en todo el mundo con la búsqueda de mapa.

No obstante, en ocasiones desea limitar las maneras en las que el público puede interactuar con su mapa.

Si quiere personalizar la forma en la que el público interactúa con la vista, puede implementar las siguientes opciones en el cuadro de diálogo Opciones de mapa.

## Mostrar una escala del mapa

Puede mostrar una escala en el mapa para que los usuarios puedan entender las distancias entre los puntos de datos. Esta escala se muestra en el extremo inferior derecho de la vista y se actualiza a medida que amplía o reduce el mapa.

**Nota**: Una escala de mapa no se mostrará en aquellas proyecciones que no sean de Web Mercator, como un WMS con Plate Carrée.

Para mostrar una escala en el mapa:

1. Seleccione Mapa > Opciones de mapa.
2. En el cuadro de diálogo Opciones de mapa que se muestra en la vista, seleccione Mostrar escala de mapa.
3. En Unidades, haga clic en el menú desplegable y seleccione las unidades de medida que desea.

- Si quiere que la escala muestre las medidas en metros y en kilómetros, seleccione Métrico.
- Si quiere que la escala muestre las medidas en pies y millas, seleccione Estados Unidos.
- Si desea que las unidades de medida se determinen según la configuración regional del libro de trabajo, seleccione Automático.
    
    **Nota**: Esta opción también determina las unidades que la herramienta Radial utiliza para medir distancias. Para obtener más información, consulte la sección [Cambiar las unidades de medida](https://help.tableau.com/current/public/desktop/es-es/maps_measure_distance.htm#units) del tema Medir distancias entre puntos de datos y ubicaciones correspondiente a una vista de mapa.

## Ocultar búsqueda en mapa

Puede ocultar el icono de búsqueda de mapas para que el público no pueda buscar ubicaciones en la vista de mapa.

Para ocultar el icono de búsqueda en mapa:

1. Seleccione Mapa > Opciones de mapa.
2. En el cuadro de diálogo Opciones de mapa que aparece en la vista, desmarque la opción Mostrar búsqueda en mapa.

**Nota:** Cuando oculta el icono de la búsqueda de mapas, también puede ocultar el botón de ubicación de las vistas publicadas en Internet. Para obtener más información sobre el botón "Localizarme", consulte [Explorar datos en mapas](https://help.tableau.com/current/public/desktop/es-es/maps_explore.htm).

## Ocultar la barra de herramientas de la vista

Puede ocultar la barra de herramientas de vista en una vista de mapas para que su público no pueda bloquear el mapa en el sitio en el que está o hacer zoom en todos los datos del mapa.

Para ocultar la barra de herramientas de la vista:

1. Seleccione Mapa > Opciones de mapa.
2. En el cuadro de diálogo Opciones de mapa que aparece en la vista, desmarque la opción Mostrar barra de herramientas de vista.

**Nota:** Al ocultar la barra de herramientas de vista, todavía puede utilizar atajos de teclado para ampliar y reducir el zoom de la vista, panoramizar y seleccionar marcas. Para obtener más información, consulte [Atajos para marcas de selección y navegación](https://help.tableau.com/current/public/desktop/es-es/shortcut.htm#Shortcuts_marks).

## Desactivar panorámicas y zoom

Puede desactivar las panorámicas y el zoom en la vista de mapa, así como en las imágenes del fondo, para que su público no pueda panoramizar ni ampliar ni reducir el zoom de la vista.

Para desactivar panorámicas y zoom:

1. Seleccione Mapa > Opciones de mapa.
2. En el cuadro de diálogo Opciones de mapa que aparece en la vista, desmarque la opción Permitir panorámica y zoom.

Al desactivar las panorámicas y el zoom, la herramienta panorámica y los controles de zoom se quitan de la barra de herramientas de vista y la herramienta rectangular se convierte en la herramienta predeterminada. Además, los atajos de teclado para ampliar y reducir la vista o para hacer una panorámica dejan de funcionar. Si no se oculta el icono de búsqueda del mapa, todavía podrá navegar por la vista buscando ubicaciones con el cuadro de búsqueda del mapa.

## Consulte también:

[Buscar ubicaciones en el mapa](https://help.tableau.com/current/public/desktop/es-es/maps_mapsearch.htm)

[Zoom, vistas panorámicas y selección de marcas](https://help.tableau.com/current/public/desktop/es-es/inspectdata_pan_zoom.htm)