---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 202043477cd28676cdbf0b94bcdee27e0267ab9e38b2c2eda9bb13a7b7a3f61f
title: Cambiar el tamaño de tablas y celdas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/formatting_resizetable.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/formatting_resizetable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9555a3567d8eb34e991164b983eff9b87bf6f851d87913e75a5da330473b64f
description: Resize tables, rows, columns, and cells to control how a view displays.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Cambiar el tamaño de tablas y celdas

Puede cambiar el tamaño de las filas, las columnas y las celdas que forman una tabla. La mejor manera de cambiar el tamaño de la tabla depende del tipo de vista y de los componentes de la tabla a los que desea cambiar el tamaño.

## Usar comandos para cambiar el tamaño de las filas y las columnas

1. Desde una hoja de trabajo en Tableau Desktop, seleccione Formato \> Tamaño de celda.  
    Desde una hoja de trabajo en Tableau Cloud o Tableau Server, expanda el menú Ajustar y seleccione Tamaño de celda.  
    ![Menú para opciones de ajuste web.](https://help.tableau.com/current/public/desktop/es-es/Resources/Images/Formatting_web_fit_menu.png "Menú de ajuste ampliado con opción para tamaño de celda.")
2. Seleccione el comando Más alto, Más corto, Más ancho o Más estrecho. Para aplicar rápidamente estos comandos, consulte [Atajos para cambiar el tamaño de las filas y columnas (Tableau Desktop)](https://help.tableau.com/current/public/desktop/es-es/shortcut.htm#Shortcuts_rows_columns).

Por ejemplo, en la siguiente vista hemos utilizado los comandos Más ancho y Más alto para mejorar la legibilidad de la vista.

![Una tabla que muestra datos de ventas segmentados por región y trimestre.](/tableau/current/es-es/public/desktop/es-es/Img/cellsize1.png)

**Nota:** Todos los miembros de un campo determinado tendrán la misma anchura y la misma altura. No podrá cambiar el tamaño de miembros concretos de un campo.

## Cambiar manualmente el tamaño de filas y columnas

Para cambiar manualmente la anchura o la altura de los encabezados o ejes de filas y columnas:

1. Coloque el cursor sobre el borde vertical u horizontal de un encabezado o eje.
2. Cuando aparezca el cursor de ajuste del tamaño ![Icono de arrastre horizontal.](/tableau/current/es-es/public/desktop/es-es/Img/symbol_horizdrag.png), haga clic y arrastre el borde hacia izquierda, derecha, arriba o abajo.

![Un gráfico que muestra cómo cambiar el tamaño de una columna manualmente arrastrando el borde hacia la derecha o hacia la izquierda.](/tableau/current/es-es/public/desktop/es-es/Img/format_manual1.png)

**Nota**: En la edición web, las tablas con demasiados datos no muestran el cursor de cambio de tamaño. Para solucionarlo y ajustar el tamaño de la columna: filtre los datos (por ejemplo, hacer clic con el botón derecho y mantener un solo valor), cambie el tamaño de la columna como desee y, a continuación, elimine el filtro.

## Cambiar el tamaño de toda la tabla

Para aumentar o disminuir el tamaño de toda la tabla, seleccione Más grande o Más pequeña en el menú Tamaño de celda. Por ejemplo, para aumentar el ancho de las columnas y la altura de las filas en la vista que se muestra a continuación, puede seleccionar Tamaño de celda > Más grande. Esta opción aumenta tanto el ancho como la altura de los paneles de una forma visual adecuada. Tenga en cuenta que el tamaño de los encabezados de las filas aumenta en horizontal cuando se cambia el tamaño de la tabla.

## Cambiar el tamaño de las celdas

El componente básico de todas las tablas que se pueden crear en Tableau es la celda. Para una tabla de texto, se espera la celda. Es la intersección de una fila y una columna, y es donde se muestra el texto.

Sin embargo, según la vista que construya, no siempre es posible o útil identificar la celda, como ocurre en un diagrama de dispersión.

La manipulación de las celdas para mejorar la vista de los datos es útil cuando las dimensiones son los campos internos de los estantes Filas y Columnas. En este caso, hay dos atajos que puede seleccionar en el menú Formato > Tamaño de celda:

- Celda cuadrada: ajusta la vista de modo que la celda tenga una proporción de 1:1. El resultado es una celda cuadrada, que es útil para los mapas de calor.
- Celda de texto: ajusta la vista de modo que la celda tenga una proporción de 3:1. Es útil para las tablas de texto.

Por ejemplo, debajo puede ver la tabla de texto con las opciones Celda cuadrada y Celda de texto aplicadas. Celda de texto aplica una relación de aspecto de 3:1 y genera una tabla compacta y fácil de leer.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b>Celda cuadrada</b></td><td><b>Celda de texto</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/cellsize4.png" alt="Una tabla que muestra las ventas por segmento y año de pedido."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/cellsize6.png" alt="Una tabla que muestra datos de ventas en varios segmentos y años."></td></tr></tbody></table>

El mapa de calor que se muestra a continuación se modifica al seleccionar Celda cuadrada en el menú Formato > Tamaño de celda. Esto impone una relación de aspecto de la celda de 1:1 y tiene como resultado una tabla compacta fácil de analizar. También puede usar la barra deslizante Tamaño de la tarjeta Marcas para ajustar el tamaño de cada marca.

![Un mapa de calor que muestra las ventas por segmentos y trimestres de 2012 a 2015.](/tableau/current/es-es/public/desktop/es-es/Img/cellsize5.png)

Después de cambiar el tamaño de la celda, puede usar Ctrl + B y Ctrl + Mayús + B para reducir o aumentar el tamaño de la tabla manteniendo la relación de aspecto de la celda. En un equipo Mac, se usan las teclas Comando-B y Mayús-Comando-B.