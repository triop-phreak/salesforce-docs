---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f935a62bfc37d981eb7034aa7b0d4756ca0a0aebe84d3da80d2762466e4a10a
title: Dar formato a partes individuales de la vista
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/formatting_specific_titlecaption.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/formatting_specific_titlecaption.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90195babed0af4578aff58f0e6aec867105dda5d1b95bd1836383a93aad21fc9
description: Format individual view parts such as titles, captions, tooltips, and controls.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Dar formato a partes individuales de la vista

Puede dar formato a partes individuales de la vista, incluidos los elementos de texto, como los títulos, los subtítulos y las descripciones emergentes.También puede dar formato a los controles individuales, como las leyendas, los filtros, los resaltadores y los controles de parámetros.

## Elementos de texto

Los elementos de texto, como los títulos, los subtítulos y las descripciones emergentes, pueden aparecer en la vista de diferentes formas.Puede optar por ocultar o mostrar los títulos y los subtítulos en la hoja de trabajo.También puede agregar descripciones emergentes a las Marcas.

### **Mostrar los títulos y los subtítulos**

Si no aparece un título o un subtítulo, abra el menú Hoja de trabajo y seleccione Mostrar título o Mostrar subtítulo.

Para dashboards e historias, hay opciones equivalentes en sus respectivos menús (como Dashboard > Mostrar título).También hay una casilla de verificación para activar o desactivar el dashboard o el título de la historia, disponible en el panel izquierdo.

![](/tableau/current/es-es/public/desktop/es-es/Img/dashboard_objects_left_pane.png)

### Editar títulos y subtítulos

1. En una hoja de trabajo, sitúe el cursor sobre el título para acceder al menú contextual, seleccione la flecha desplegable del lateral derecho y elija Editar título o Editar subtítulo.Como alternativa: 
    1. Haga clic con el botón derecho (o presione la tecla Control y haga clic en un Mac) en el elemento que desee editar y seleccione Editar.
    2. Haga doble clic en el título de la hoja de trabajo en Tableau Cloud.
2. En el cuadro de diálogo Editar título, modifique el texto y aplique formato a la fuente, el tamaño, el estilo, el color y la alineación.Si lo desea, use el menú Insertar para agregar texto dinámico, como por ejemplo propiedades de la hoja y valores de campo.Para restablecer el valor predeterminado de un título o un subtítulo, haga clic en Restablecer.

![Un cuadro de diálogo denominado "Editar título" con un campo de texto editable para el nombre de la hoja.](/tableau/current/es-es/public/desktop/es-es/Img/title3.png)

### Formato de títulos y subtítulos

Para obtener información sobre cómo mostrar u ocultar un título, consulte [Títulos](https://help.tableau.com/current/public/desktop/es-es/view_parts.htm#Titles).

1. En una hoja de trabajo, haga clic con el botón derecho (control-clic en un Mac) en el título, el subtítulo o la leyenda y seleccione Formatear <elemento>; por ejemplo, Formatear título.
2. En el panel **Formato**, utilice las listas desplegables para cambiar el sombreado o los bordes predeterminados.

![Un gráfico de mapa con gráficos circulares representados por países en un mapa mundial.](/tableau/current/es-es/public/desktop/es-es/Img/title4.png)

### Editar títulos de dashboard

Para obtener información sobre cómo mostrar u ocultar un título, consulte [Títulos](https://help.tableau.com/current/public/desktop/es-es/view_parts.htm#Titles).

1. En un dashboard, haga doble clic en el título.
2. En el cuadro de diálogo Editar título que se abre, dé el formato que desee al título.Puede escribir un título nuevo para el dashboard o una descripción, así como cambiar el tipo de fuente, el tamaño, el énfasis, el color y la alineación.También puede especificar la URL de un sitio web y Tableau creará un hipervínculo automáticamente.
    
    **Nota:** Si edita el hipervínculo, asegúrese de eliminar el hipervínculo entero y, luego, indique el nuevo.Si no procede de este modo, el texto del enlace se actualizará, pero no así la ruta de la URL.
3. Cuando haya terminado, haga clic en Aceptar.El título del dashboard se actualiza con los cambios.

### Dar formato a descripciones emergentes

Las descripciones emergentes son detalles que aparecen al situar el cursor sobre una o varias marcas de la vista.Las descripciones emergentes también ofrecen herramientas prácticas para filtrar o eliminar rápidamente una selección, seleccionar marcas que tienen el mismo valor o ver datos subyacentes.

- Para obtener información sobre las descripciones emergentes, consulte [Descripciones emergentes](https://help.tableau.com/current/public/desktop/es-es/view_parts.htm#Tooltips).
- Para mostrar una visualización en una descripción emergente, consulte [Crear vistas en descripciones emergentes (visualización en descripción emergente)](https://help.tableau.com/current/public/desktop/es-es/viz_in_tooltip.htm).

Puede editar la descripción emergente para que incluya texto estático o dinámico.Además, puede modificar los campos que se incluyen en la descripción emergente automática.

1. En la tarjeta Marcas, seleccione Descripción emergente.Las descripciones emergentes se especifican por cada hoja. Para dar formato al contenido, use las herramientas de formato de la parte superior del cuadro de diálogo Editar descripción emergente.
2. Use el menú Insertar de la parte superior del cuadro de diálogo para añadir texto dinámico, como por ejemplo propiedades de hoja, valores de campo, etc.
3. Use las herramientas de formato que hay en la parte superior del cuadro de diálogo Editar descripción emergente.

También hay varias personalizaciones opcionales.

#### Cambiar el color de fondo y la opacidad de la descripción emergente

Puede personalizar el sombreado de fondo y la transparencia de las descripciones emergentes de la hoja de trabajo para que se ajusten a su diseño o para facilitar la lectura del texto.Para ajustar la opacidad del fondo y la configuración de color, use el cuadro de diálogo Editar descripción emergente o el panel Formato.

##### Tableau Desktop versión 26.3 y posteriores:

1. Seleccione Formato > Sombreado.
2. En el panel Formato de sombreado, busque Descripción emergente.
3. Seleccione el menú desplegable Descripción emergente para abrir la paleta de colores.
4. Seleccione un color de la paleta o seleccione Más colores… para ver más opciones.
5. Arrastre el control deslizante Opacidad o escriba un porcentaje para ajustar la transparencia.  
      
    ![Cuadro de diálogo de formato de descripción emergente.](/tableau/current/es-es/public/desktop/es-es/Img/tooltips.png)

##### Tableau Cloud y Server:

1. Seleccione Formato \> Hoja de trabajo.
2. Expanda el panel Sombreado y localice Descripción emergente.
3. Seleccione el menú desplegable Descripción emergente (o Relleno) para abrir la paleta de colores.
4. Seleccione un color de la paleta o escriba un código hexadecimal personalizado.
5. Arrastre el control deslizante Opacidad o escriba un porcentaje para ajustar la transparencia.

##### Cuadro de diálogo Editar descripción emergente:

1. En la tarjeta Marcas, seleccione Descripción emergente, o seleccione Hoja de trabajo \> Descripción emergente.
2. En el cuadro de diálogo Editar descripción emergente, seleccione el menú desplegable de sombreado de fondo (icono de cubo de pintura) en la barra de herramientas de formato.
3. Seleccione una muestra de color de la paleta o seleccione Más colores... para ver más opciones.
4. Arrastre el control deslizante Opacidad o escriba un porcentaje para ajustar la transparencia.  
      
    ![Opciones de formato de descripción emergente que se encuentran en el cuadro de diálogo Editar descripción emergente.](/tableau/current/es-es/public/desktop/es-es/Img/tooltipformat.png)

#### Valores de texto dinámicos

Use la lista desplegable Insertar en la parte superior del cuadro de diálogo para añadir texto dinámico (por ejemplo, propiedades de hoja, valores de campo, etc.).

La opción Todos los campos del menú Insertar añade todos los nombres y los valores del campo que se usan en la vista.Al insertar el parámetro Todos los campos, se actualiza la descripción emergente a medida que cambia la vista.La opción Todos los campos también se puede usar para excluir campos.

#### Botones de comando

Seleccione la opción Incluir botones de comando para mostrar las opciones de filtro y de visualización de datos en la descripción emergente.

Por ejemplo, al incluir botones de comando se añaden los botones Mantener solamente, Excluir y Ver datos en la descripción emergente.Estos botones de comando están disponibles en Tableau Desktop y, además, al publicar la vista en la web o al visualizarla en un dispositivo móvil.Al desactivar incluir botones de comando, también ocultará el resumen de agregación si se seleccionan varias marcas.

#### Selección por categoría

Marque la casilla de verificación Permitir selección por categoría para seleccionar las marcas de una vista que tienen el mismo valor haciendo clic en un campo discreto de una descripción emergente.Para obtener más información, consulte [Descripciones emergentes](https://help.tableau.com/current/public/desktop/es-es/view_parts.htm#Tooltips).

## Controles

A partir de la versión 2024.2 de Tableau, puede dar formato a los controles, incluidas las leyendas, los filtros rápidos, los resaltadores y los controles de parámetro, de forma individual o conjunta.En la versión 2024.1 de Tableau y anteriores, estos controles adoptan cualquier tipo de formato que se aplique en el nivel de la hoja de trabajo.

### Mostrar controles

#### Leyendas

Al colocar marcas en las tarjetas Color, Forma o Tamaño para codificarlas, se muestra automáticamente una leyenda en la hoja de trabajo.

#### Filtros

Si no ve uno de los controles de filtro, sitúe el cursor sobre el campo en el cuadro de filtros, expanda el menú contextual y seleccione Mostrar filtro.

#### Resaltadores

Cuando se activa la opción, aparece automáticamente un resaltador en la hoja de trabajo.

Para obtener más información sobre el uso de los resaltadores, consulte el artículo sobre cómo [resaltar puntos de datos en contexto.](https://help.tableau.com/current/pro/desktop/es-es/actions_highlight_highlighter.htm)

#### Parámetros

Si no ve uno de los controles de parámetro, sitúe el cursor sobre el parámetro en el panel Datos, expanda el menú contextual y seleccione Mostrar parámetro.

Para obtener más información sobre los parámetro, consulte [Crear parámetros](https://help.tableau.com/current/pro/desktop/es-es/parameters_create.htm).

### Dar formato a los controles en Tableau Desktop

1. Desde el control, expanda el menú contextual haciendo clic en la flecha desplegable de la parte superior derecha del cuadro.  
      
    ![Ruta del menú contextual de control resaltada.](/tableau/current/es-es/public/desktop/es-es/Img/format_individualcontrol_context.png)
2. Seleccione Formato…
3. Seleccione Este \[control\]... o Todos los \[controles\]...
    
      
    ![Menú contextual del control de parámetro](/tableau/current/es-es/public/desktop/es-es/Img/format_individualcontrol_desktop.png)  
    
    Si selecciona Este \[control\]..., cualquier actualización de formato que realice se aplicará únicamente al control seleccionado.Si selecciona Todos los \[controles\]..., cualquier formato que actualice se aplicará a ese tipo de control en su conjunto, p. ej., a todos los parámetros.
4. Realice los cambios de formato en el panel de formato del lado izquierdo de la visualización. Puede dar formato al título y el cuerpo del texto, incluida la fuente, el estilo de fuente, el texto y el color.También puede dar formato al sombreado y al borde del fondo.

Nota: En Tableau Desktop, el formato de un control individual anula el formato aplicado en el nivel de la hoja de trabajo.Si desea que los cambios de formato posteriores se apliquen a todos los elementos, primero debe borrar el formato aplicado en el nivel de control individual.Es posible que algunos elementos de formato, como los bordes, no se muestren en la hoja de trabajo, pero aparecerán en la visualización cuando los agregue a un dashboard.

### Controles de formato en Tableau Cloud y Tableau Server

1. Desde el control, expanda el menú contextual haciendo clic en la flecha hacia abajo que aparece en la parte superior derecha del cuadro.
2. Seleccione Formato.
    
    Se muestra un panel de formato en la parte derecha de la visualización.  
      
    ![Dé formato al panel de control individual en Tableau Cloud.El control seleccionado está resaltado.](/tableau/current/es-es/public/desktop/es-es/Img/format_individualcontrol_cloud.png)
3. De forma predeterminada, los cambios están configurados para aplicarse únicamente al control Seleccionado.Si desea dar formato a todos los tipos de control para esta vista, como todos los filtros, seleccione Todos.
4. Realice los cambios de formato.Puede dar formato al texto, incluida la fuente, el estilo de fuente, el texto y el color, así como el sombreado y el borde del fondo.También puede decidir si desea mostrar u ocultar el título del control desde este panel.

Nota: En Tableau Cloud, puede acceder a los controles de formato individuales en la hoja de trabajo; no se puede dar formato a los controles individuales en un dashboard.

Para obtener más información sobre cómo agregar controles, como leyendas, filtros y controles de parámetro a una hoja de trabajo, consulte [Estantes, leyendas, tarjetas y controles adicionales](https://help.tableau.com/current/pro/desktop/es-es/buildmanual_shelves.htm#additional-shelves-legends-cards-and-controls).