---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6248b6635e2a056509f1da487b94540936c5384e0a4117deb3e9fafa3ebe5ae
title: Resaltar puntos de datos en su contexto
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/actions_highlight_highlighter.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/actions_highlight_highlighter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c151cd06fa3befbb86f356c2c62472b33517cd4e45036b0177dbd5403b34e3e
description: Use the highlighter to interactively search and emphasize specific marks while keeping view context.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Resaltar puntos de datos en su contexto

Cuando tenga una vista con una gran cantidad de datos, puede que quiera explorar los datos de forma interactiva y resaltar una marca o un grupo de marcas específicos, a la vez que contiene el contexto de la ubicación donde se muestran esas marcas en la vista.

Para ello, puede activar el resaltador de uno o más campos discretos incluidos en la vista que afecten al nivel de detalle (consulte [Cómo afectan las dimensiones al nivel de detalle de la vista](https://help.tableau.com/current/public/desktop/es-es/datafields_typesandroles.htm#DimLOD) para obtener más información).

Puede usar palabras clave para buscar los puntos de datos coincidentes. El marcador resalta de forma inmediata las marcas que coincidan total o parcialmente con la búsqueda realizada de palabras clave. Si actualiza la fuente de datos subyacente de su vista, los datos mostrados en el marcador también se actualizan automáticamente.

En el ejemplo siguiente, el marcador está activado para el campo Universidad. Al escribir una búsqueda de palabras clave parcial para Público se indican dos posibles coincidencias. En la vista, Tableau resalta el grupo de marcadores que coinciden con la búsqueda parcial: Asuntos públicos y Sanidad pública.

![Resaltador de datos en una hoja de cálculo de Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/highlight_datahighlighter.png)

Puede activar marcadores para tantos campos discretos de su vista como necesite. Sin embargo, solo puede resaltar con un conjunto de valores a la vez. Si desea incluir la opción de resalto en dashboards e historias, actívelos en la hoja de trabajo antes de añadirlos al dashboard, o bien seleccione la hoja de trabajo en el dashboard y luego seleccione Análisis > Marcadores en el menú superior y seleccione en los campos de la lista.

**Solo Tableau Desktop**: Si quiere cambiar el formato de la tarjeta del marcador después de activarla, seleccione Formato > Marcador.

Los marcadores funcionan en las hojas de trabajo de un dashboard si el mismo campo está incluido en esas hojas de trabajo. Si no se encuentra el mismo campo, no se encuentra ninguna coincidencia para el valor resaltado y los valores de esas hojas de trabajo estarán atenuados. Si hay varios marcadores que aparecen en un dashboard, solo uno de los marcadores puede estar activo a la vez. En este caso, se muestra el resalto para el último marcador usado.

## Activar resaltado

1. Haga clic con el botón derecho en un campo discreto que esté incluido en la vista y que afecte al nivel de detalle de la vista. A continuación, seleccione Mostrar marcador en el menú contextual.
    
    ![Menú contextual de campo con opción para mostrar el resaltador.](/tableau/current/es-es/public/desktop/es-es/Img/show_highlighter1.png)
2. Haga clic en el cuadro de diálogo del marcador y realice una de las siguientes acciones:

- Escriba una palabra clave que se deba buscar para las marcas coincidentes que se deba resaltar.
- Escriba una palabra clave parcial que se deba buscar para todas las coincidencias relevantes que contengan su texto de búsqueda.
- Seleccione un elemento en la lista desplegable. Puede seleccionar un elemento a la vez.
- Sitúese encima de elementos en la lista desplegable para resaltar las marcas en la vista para tener una experiencia de análisis ad hoc.
    
    ![Demostración del resaltador de datos.](/tableau/current/es-es/public/desktop/es-es/Img/data_highlighter_demo.gif)  
    Haga clic en la imagen anterior para reproducir la animación.

4. Repita los pasos 1 y 2 para añadir marcadores adicionales.
    
    También puede mostrar etiquetas de marcas en marcas resaltadas. Para activar las etiquetas de marcas, en la tarjeta Marcas, haga clic en Etiqueta, marque la casilla de verificación Mostrar etiquetas de marca y seleccione Resaltadas en la sección Etiquetas a resaltar.