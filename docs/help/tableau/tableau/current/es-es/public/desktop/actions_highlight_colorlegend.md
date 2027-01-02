---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fa948c180ea9e20f363509b8be61ca7518549da9addcb1a3fe38e4ea9f90bb6
title: Resalto de leyendas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/actions_highlight_colorlegend.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/actions_highlight_colorlegend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ddad562f2e8783cf0fbc58cfed5bf94aa03252cef3ebcca3ca5ea9a77632cc76
description: Turn on legend highlighting to emphasize marks tied to a color legend item and dim the rest.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Resalto de leyendas

Puede usar el resaltado de leyenda para centrar la atención de los usuarios en marcas concretas de una vista. Cuando el resaltado de leyenda está activado, las marcas asociadas al elemento de leyenda se resaltan y las demás se atenúan.

Puede habilitar el resalto unidireccional ![Un icono de resaltador.](/tableau/current/es-es/public/desktop/es-es/Img/oneway_highlight_icon.png) o bidireccional ![Icono de resaltado bidireccional, un lápiz con una línea dibujada debajo de él.](/tableau/current/es-es/public/desktop/es-es/Img/twoway_highlight_icon.png) para resaltar las marcas de la vista. El icono de la parte superior de la leyenda indica el modo que se está usando.

- El resalto unidireccional permite resaltar marcas mediante los valores de la leyenda.
- El resalto bidireccional permite resaltar marcas mediante la leyenda o la vista. Este es el valor predeterminado. Al resaltar marcas en la vista, el miembro coincidente de la leyenda también se resalta.

También puede desactivar la acción de resalto del libro de trabajo o de la hoja desde la barra de herramientas. Con esta acción se oculta el icono de resalto en la leyenda. Para obtener más información sobre el uso de la opción de resalto de la barra de herramientas, consulte [Botón Resaltar de la barra de herramientas](https://help.tableau.com/current/public/desktop/es-es/actions_highlight_toolbar.htm).

En este ejemplo, en las vistas siguientes se muestra la relación entre cantidad de pedido y ganancias para varios productos. En la vista de la izquierda se usa la funcionalidad estándar para la leyenda de color, donde se asignan colores a todas las marcas según el modo de envío. En la vista de la derecha se usa el resalto de leyenda para destacar los productos que se entregaron mediante el envío de segunda clase.

<table><tbody><tr><td style="text-align: left;"><b>Leyenda de color normal</b></td><td style="text-align: left;">&nbsp;</td><td style="text-align: left;"><b>Resalto de leyenda de color habilitado</b></td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/es-es/Img/legend_highlight3.png" alt="Leyenda de color estándar en una visualización con todas las marcas coloreadas según su modo de envío."></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/es-es/Img/legend_highlight4.png" alt="Resaltado de leyenda en color habilitado en una leyenda en una visualización que llama la atención sobre los productos entregados mediante envío de segunda clase."></td></tr></tbody></table>

Para cambiar fácilmente entre los modos de resalto de leyenda y normal, use el menú de la tarjeta de la leyenda. Para las leyendas de color, si está de acuerdo con la forma en que se resalta una vista, puede asignar los colores de resalto a la paleta de colores. Los colores anteriores se reemplazan por los colores de resalto.

## Activar el resaltado de leyenda

1. Haga clic en el botón Resaltar ![Un icono de resaltador.](/tableau/current/es-es/public/desktop/es-es/Img/symbol_highlight.png) de la parte superior de la leyenda.
    
    Si usa Tableau Desktop, también puede activar el resaltado de leyenda si selecciona Resaltar los elementos seleccionados en el menú de la tarjeta de leyenda.
    
    En este ejemplo se muestra el resalto con la leyenda de color. El resalto de leyenda de color está seleccionado de forma predeterminada.
    
    ![Icono de resaltador en una leyenda de color.](/tableau/current/es-es/public/desktop/es-es/Img/highlight8.png)
2. Seleccione un elemento en la leyenda de color.
    
    Para centrarse rápidamente en datos específicos en la vista después de activar el resalto de leyenda, seleccione diferentes elementos en la leyenda de color. Al activar el resalto de leyenda, se crea una acción de resalto que puede modificar en el cuadro de diálogo Acciones.

## Desactivar el resaltado de leyenda

Haga clic en el botón Resaltar ![Un icono de resaltador.](/tableau/current/es-es/public/desktop/es-es/Img/symbol_highlight.png) de la parte superior de la leyenda. De esta forma se cambia el resaltado a modo unidireccional y se puede usar la leyenda para resaltar las marcas coincidentes en la vista.

### Resaltado de leyenda en Tableau Desktop

Si usa Tableau Desktop, también puede desactivar el resaltado de leyenda si selecciona Resaltar los elementos seleccionados en el menú de la tarjeta de leyenda. Al desactivar el resalto de leyenda, se elimina la acción del cuadro de diálogo Acciones.

Si está de acuerdo en cómo se resalta la vista y desea mantener a un miembro específico resaltado, incluso después de desactivar el modo de resalto de leyenda, puede asignar los colores de resalto a la paleta de colores existentes. Se descarta la leyenda de color original y los colores de resalto se convierten en la nueva paleta de colores para la leyenda.

Para asignar los colores de resalto a la paleta de colores, seleccione Asignar resaltar colores a la paleta, en el menú de la tarjeta de leyenda de color.

![Menú contextual con opción para asignar colores resaltados a la paleta.](/tableau/current/es-es/public/desktop/es-es/Img/highlight6.png)