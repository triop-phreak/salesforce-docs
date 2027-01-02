---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb7048dcf23f4666139e587c752f4fcf3c469844a75aa8f01e0fca95e63289fe
title: Dar formato a campos y a etiquetas de campo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/formatting_specific_fields.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/formatting_specific_fields.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e41b9a6c12b6bdf84373fd0250c1aa5356f16356dc4b2a8e475cbd79c0d605a6
description: Format a specific field or field label scoped to where it appears in a view.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Dar formato a campos y a etiquetas de campo

Puede aplicar formato a un campo específico de una vista, así como a etiquetas concretas del campo. Al aplicar formato de este modo, los cambios se ciñen a solo donde aparece el campo en la vista o a solo una etiqueta en concreto.

## Aplicar formato a un campo

En la vista siguiente, se ha aplicado formato al campo Month(Order Date) de modo que los encabezados usen la fuente Semibold de Tableau, en azul. Observe que los valores del encabezado y los del eje de ganancias no se verán afectados.

![Menú selector de color con una opción de color azul seleccionada para un campo.](/tableau/current/es-es/public/desktop/es-es/Img/field1.png)

**Para aplicar formato a un campo específico:**

1. Haga clic con el botón derecho (control-clic en Mac) en el campo y seleccione Formato.
    
    ![Un menú desplegable con opciones para formatear un campo en el estante Filas.](/tableau/current/es-es/public/desktop/es-es/Img/field2.png)
    
    Se abre el panel Formato, que contiene la configuración del campo seleccionado.
2. Haga los cambios que quiera en el panel Formato.
    
    Para los campos discretos como Region o Customer Name, puede especificar las propiedades de la fuente y la alineación para el área del encabezado y del panel. En el caso de los campos continuos como Ganancias o Ventas, puede aplicar formato a las propiedades de la fuente del panel y el eje, además de a los colores de los números y las marcas de graduación. Para obtener más información sobre otras opciones de los ejes, consulte [Editar ejes](https://help.tableau.com/current/public/desktop/es-es/formatting_editaxes.htm). La vista se actualiza a medida que hace cambios, por lo que puede ver rápidamente los colores y los formatos más adecuados para la vista.

## Aplicar formato a una etiqueta de un campo

Las etiquetas de campo son encabezados de filas y columnas que indican los campos de datos que se usan para crear una vista. De forma predeterminada, Tableau muestra las etiquetas de campo, aunque puede ocultarlas. Cuando las etiquetas de campo se muestran, aparecen en tres partes diferentes de la vista: en las filas, en las columnas y en la esquina. En la vista siguiente se muestra un ejemplo de cada uno de estos tipos de etiquetas de campo.

![Etiquetas de campo de Categoría y Región/Fecha de pedido resaltadas en una visualización.](/tableau/current/es-es/public/desktop/es-es/Img/field_label1.png)

Puede aplicar formato a la fuente, el sombreado, la alineación y los separadores de cada uno de estos tipos de etiquetas de campo.

**Para aplicar formato a una etiqueta de campo específica:**

1. Haga clic con el botón derecho (control-clic en Mac) en la etiqueta de campo de la vista y seleccione Formato.
2. En el panel Formato, especifique la configuración de la fuente, el sombreado y las etiquetas del campo de alineación.

**Nota:** Si tiene varias dimensiones en los estantes de las filas o columnas, las etiquetas de campo aparecen adyacentes entre sí en la tabla. Cada etiqueta de campo está separada de las otras por una barra diagonal. Especifique otro separador en el panel Formato.