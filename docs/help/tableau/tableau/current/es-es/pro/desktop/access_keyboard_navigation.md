---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 544bceb29bbb8dc926800d51c83e8ec8cdb3c4f76185091e34a03ea5c0da7efc
title: Accesibilidad del teclado para Tableau en la Web
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/access_keyboard_navigation.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/access_keyboard_navigation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e308d7562ec5397807a6895c2860a056326f1a40fb1d4a061d854428e88051c2
description: Reference of keyboard shortcuts and WAI-ARIA navigation patterns for interacting with web-rendered Tableau views.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Accesibilidad del teclado para Tableau en la Web

## Crear vistas y dashboards

Los usuarios pueden crear visualizaciones y dashboards e interactuar con ellos en Tableau Cloud o Tableau Server utilizando los estándares WAI-ARIA compatibles con la navegación por teclado.

### Combinaciones de teclas de creación de visualizaciones

Use estos controles de teclado para crear visualizaciones sin usar el ratón.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Acción</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Combinaciones de teclas</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover el enfoque hacia adelante a través de los elementos de visualización</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Tabulador</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover el enfoque hacia atrás a través de los elementos de visualización</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Mayús+Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Seleccionar y abrir un menú contextual</p><p>Expandir o contraer una tarjeta</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Entrar</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Abrir menú contextual</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Intro </span>o <span class="uicontrol">Mayús + F10</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Seleccionar o anular la selección de un elemento del esquema</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Barra espaciadora</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover el óvalo a la izquierda</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl+Flecha izquierda</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover el óvalo a la derecha</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl+Flecha derecha</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cancelar la acción y volver a la última ubicación</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">Esc</span></td></tr></tbody></table>

### Combinaciones de teclas para arrastrar y soltar

Utilice estos controles de teclado para arrastrar y soltar elementos sin necesidad de utilizar el ratón.

| Acción | Combinaciones de teclas |
| --- | --- |
| Entrar en modo de arrastrar y soltar | Pulse Intro en un destino (por ejemplo, Columnas) en el menú contextual |
| Avanzar | Flecha derecha o abajo |
| Retroceder | Flecha izquierda o arriba |
| Soltar el elemento | Barra espaciadora |
| Cancelar | Esc |

### Combinaciones de teclas de creación de dashboards

Use estos controles de teclado para añadir y eliminar hojas de trabajo del dashboard, navegar por el dashboard y acceder a los menús contextuales de un dashboard.

| Acción | Combinaciones de teclas |
| --- | --- |
| Desplazarse entre regiones, zonas, el controlador de arrastre y el menú de zona | Tabulador o Mayús+Tabulador |
| Seleccionar o anular la selección de una zona; activar el botón con el foco | Barra espaciadora |
| Desplazarse al contenido de la zona; activar el botón con el foco | Entrar |
| Dejar el contenido de la zona y, a continuación, anular la selección de la zona | Esc |
| Desplazarse dentro del contenido de la zona o entre los botones del menú de la zona | Teclas de dirección |
| Abrir el menú contextual de la zona | Ctrl+Intro |

## Interactuar con vistas

Los usuarios que envían un enlace a una visualización conforme a WCAG en Tableau Cloud o Tableau Server pueden interactuar utilizando los estándares WAI-ARIA compatibles con la navegación por teclado.La siguiente navegación por teclado también se aplica a las vistas incrustadas.

### Todos los componentes

| Qué hacer | Combinaciones de teclas |
| --- | --- |
| Desplazar el foco al elemento siguiente de la navegación | Tabulador |
| Desplazar el foco al elemento anterior de la navegación | Mayús+Tabulador |
| Activación de botones | Barra espaciadora o Entrar |

### Panel de navegación y barra de herramientas

Para omitir el panel de navegación y la barra de herramientas, seleccione Saltar al contenido.

| Qué hacer | Combinaciones de teclas |
| --- | --- |
| Desplazar el foco al elemento siguiente del panel de navegación | Tabulador |
| Desplazar el foco al elemento siguiente de la barra de herramientas | Derecha |
| Desplazar el foco al elemento anterior de la barra de herramientas | Izquierda |
| Activar el botón de la barra de herramientas seleccionada | Entrar |
| Salir de la ventana del botón de la barra de herramientas | Esc |
| En la ventana del botón de la barra de herramientas, desplaza el foco entre los componentes | Tabulador |
| En la ventana del botón de la barra de herramientas, mueve el foco para los menús desplegables | Teclas de dirección |
| Seleccione un elemento de menú nuevo en los menús desplegables | Entrar |
| Mover el foco entre personas o grupos en un cuadro de selección de usuarios | Arriba/Abajo |
| Borrar o eliminar incorporaciones en una ventana de la barra de herramientas seleccionada | Eliminar |

### Ventana de la barra de herramientas de Vistas personalizadas

| Qué hacer | Combinaciones de teclas |
| --- | --- |
| Cambiar el nombre de la vista personalizada | Ctrl+R |
| Establecer la vista personalizada predeterminada | Ctrl+D |
| Hacer visible a los demás (activar/desactivar) | Ctrl+P |
| Eliminar la vista personalizada seleccionada | Windows: Retroceso  
Mac OS: Fn+Retroceso |

### Panel de comentarios

| Qué hacer | Combinaciones de teclas |
| --- | --- |
| Aplicar instantáneas de los comentarios a la vista. | Entrar o barra espaciadora |
| Eliminar comentario | Eliminar o retroceso |

### Pestañas de hojas

| Qué hacer | Combinaciones de teclas |
| --- | --- |
| Desplazar el foco al elemento anterior | Izquierda/arriba |
| Desplazar el foco al elemento siguiente | Derecha/abajo |
| Vaya a la pestaña que tiene el foco | Entrar |

### Leyendas

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Qué hacer</th><th>Combinaciones de teclas</th></tr></thead><tbody><tr><td>Desplazar el foco al elemento anterior</td><td>Arriba</td></tr><tr><td>Desplazar el foco al elemento siguiente</td><td>Abajo</td></tr><tr><td>(una columna) desplazar el foco a la columna anterior, (varias columnas) desplazar el foco a la izquierda</td><td>Izquierda</td></tr><tr><td>(una columna) desplazar el foco a la siguiente columna, (varias columnas) desplazar el foco a la derecha</td><td>Derecha</td></tr><tr><td>Desplazar el foco al primer elemento</td><td>Inicio</td></tr><tr><td>Desplazar el foco al último elemento</td><td>Fin</td></tr><tr><td>Alternar la selección de elementos</td><td>Barra espaciadora</td></tr><tr><td><p>Activar y desactivar el resaltado</p><p class="note"><b>Nota:</b> Este es el equivalente con el teclado de <span class="uicontrol">Resaltar los elementos seleccionados</span>.</p></td><td>Entrar</td></tr><tr><td><p>Borrar todas las selecciones de elementos</p><p class="note"><b>Nota:</b> Para ver el texto de un elemento de la leyenda con más contraste, seleccione un elemento de la leyenda y, luego, active y desactive el resalto.</p></td><td>Esc</td></tr></tbody></table>

### Filtros

| Qué hacer | Combinaciones de teclas |
| --- | --- |
| Desplazar el foco al elemento anterior | Izquierda/arriba |
| Desplazar el foco al elemento siguiente | Derecha/abajo |
| Desplazar el foco al primer elemento | Inicio |
| Desplazar el foco al último elemento | Fin |
| Alternar una selección (activar o desactivar casillas de verificación, activar o desactivar botones de selección) | Barra espaciadora |
| Se aplican los cambios (si los botones Cancelar o Aplicar están disponibles) | Entrar |
| Revertir los cambios a la configuración predeterminada | Esc |

### Filtrar los controles y efectuar búsquedas

| Qué hacer | Combinaciones de teclas |
| --- | --- |
| Desplazar el foco de los botones de elemento de filtro a los de control de filtro (Buscar, Valor individual \[lista\]/Valores múltiples \[lista\], Valor individual \[lista desplegable\]/Valores múltiples \[lista desplegable\], Incluir/excluir valores).Pulse Barra espaciadora para seleccionar un botón. | Mayús+Tabulador |
| Mover el foco al menú desplegable | Teclas de dirección |
| Elegir un elemento de menú | Entrar |
| Pulse en el botón de búsqueda e introduzca el término de búsqueda | Barra espaciadora |
| Pulse para borrar la entrada de búsqueda.Vuelva a pulsar Esc para descartar la búsqueda. | Esc |

### Controles de parámetros

#### Valor individual (lista)

| Qué hacer | Combinaciones de teclas |
| --- | --- |
| Desplazar el foco al elemento anterior | Izquierda/arriba |
| Desplazar el foco al elemento siguiente | Derecha/abajo |
| Confirmar la selección y actualizar el valor del parámetro | Barra espaciadora |

#### Valor individual (lista desplegable)

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Qué hacer</th><th>Combinaciones de teclas</th></tr></thead><tbody><tr><td><p>Lista desplegable contraída: Mueva el foco al elemento anterior y confirme el valor,</p><p>Lista desplegable abierta: mueva el foco al elemento anterior y confirme el valor; no se confirma el valor</p></td><td>Arriba</td></tr><tr><td><p>Lista desplegable contraída: Mueva el foco al elemento siguiente y confirme el valor,</p><p>Lista desplegable abierta: Mueva el foco al elemento siguiente y confirme el valor; no se confirma el valor</p></td><td>Abajo</td></tr><tr><td><p>Lista desplegable contraída: Abrir o cerrar la lista de dominios,</p><p>Lista desplegable abierta: Confirmar la selección del elemento enfocado</p></td><td>Barra espaciadora</td></tr><tr><td>Lista desplegable abierta: Contraer la lista de dominios sin hacer una selección</td><td>Esc</td></tr></tbody></table>

#### Control deslizante

| Qué hacer | Combinaciones de teclas |
| --- | --- |
| Ver elemento anterior en el dominio y confirmar | Izquierda/arriba |
| Ver el elemento siguiente en el dominio y confirmar | Derecha/abajo |

### Ventana Ver datos

**Nota:** los métodos abreviados de teclado de Ver datos están disponibles en Tableau Cloud, Tableau Server y Tableau Desktop.

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Qué hacer</th><th>Combinaciones de teclas</th></tr></thead><tbody><tr><td>Mover el foco a una visualización</td><td>Dentro de un dashboard o libro de trabajo, pulse Entrar</td></tr><tr><td><p>Con una visualización enfocada, abra la ventana <span class="uicontrol">Ver datos</span></p><p class="note"><b>Nota:</b> es posible que el lector de pantalla empleado necesite alguna combinación de teclas de modificación (Mayús, Ctrl, Alt o Cmd) junto con Entrar.Consulte la documentación del lector de pantalla.</p></td><td>Mayús + Intro</td></tr><tr><td>Mover el foco a cualquier celda dentro de la cuadrícula de datos</td><td>Teclas de dirección</td></tr><tr><td>Interactuar con celdas en una cuadrícula</td><td>Utilice las teclas de flecha para navegar hasta la celda.Pulse Entrar para enfocar un elemento dentro de una celda.Luego interactúe con el elemento usando la navegación del teclado, como Entrar o Espacio.Para volver al modo de navegación, presione Esc.</td></tr><tr><td>Mover una columna</td><td>Dentro de la cuadrícula de datos, use las teclas de dirección para mover el foco a una celda en la columna deseada.Pulse Entrar, use la tecla de dirección hacia abajo para seleccionar <span class="uicontrol">Mover a la izquierda</span> o <span class="uicontrol">Mover a la derecha</span> y luego pulse Entrar.</td></tr><tr><td>Ordenar por columna</td><td>Dentro de la cuadrícula de datos, use las teclas de dirección para mover el foco a una celda en la columna deseada.Pulse Entrar, use la tecla de dirección hacia abajo para seleccionar <span class="uicontrol">Ordenar de forma ascendente</span> o <span class="uicontrol">Ordenar de forma descendente</span> y, a continuación, pulse Entrar.</td></tr><tr><td>Eliminar una columna</td><td>Dentro de la cuadrícula de datos, use las teclas de dirección para mover el foco a una celda en la columna deseada.Pulse Entrar, use la tecla de dirección hacia abajo para seleccionar <span class="uicontrol">Eliminar</span> y luego pulse Entrar.</td></tr><tr><td>Mover el foco a otra tabla de datos</td><td>Pulse el tabulador para desplazar el foco a la pestaña <span class="uicontrol">Resumen</span>.Use la tecla de dirección hacia abajo para mover el foco a la tabla de datos deseada dentro del panel <span class="uicontrol">Pestañas</span>.</td></tr><tr><td>Editar número de filas</td><td>Pulse el tabulador para mover el foco al campo de recuento de filas.Escriba el número de fila deseado y luego pulse Entrar.</td></tr><tr><td>Mostrar u ocultar alias</td><td>Pulse el tabulador para desplazar el foco a la pestaña <span class="uicontrol">Configuración</span>.Pulse Entrar para mostrar alias y vuelva a pulsar Entrar para ocultarlos.</td></tr><tr><td>Agregar o eliminar campos</td><td>Pulse el tabulador para mover el foco al botón <span class="uicontrol">Mostrar campos</span>.Pulse Entrar para mostrar una lista de campos en la fuente de datos.Utilice las teclas de dirección para mover el foco a cada nombre de campo.Pulse Entrar para eliminar cualquier campo no deseado de la cuadrícula de datos.Para volver a agregar campos a la cuadrícula de datos, pulse Entrar en el campo deseado para volver a seleccionarlo.</td></tr><tr><td>Descargue los datos tal como se muestran en la ventana <span class="uicontrol">Ver datos</span></td><td>Pulse el tabulador para mover el foco al botón <span class="uicontrol">Descargar</span> y luego pulse Entrar.Un archivo CSV que contiene su vista personalizada de las descargas de datos en el navegador.</td></tr><tr><td>Cierre la ventana <span class="uicontrol">Datos de visualización</span></td><td>Windows: Alt+F4<br>Mac OS: Cmd+W</td></tr></tbody></table>

En la ventana Ver datos, hay varias tabulaciones que le permiten personalizar los datos que se muestran.

![Tabla de ejemplo que se muestra en la ventana Ver datos con llamadas que muestran la secuencia de tabulaciones](/tableau/current/es-es/pro/desktop/es-es/Img/access_viewdata_tabstops.png)

- **A** - Celda seleccionada dentro de la cuadrícula de datos
- **B** - Panel Pestañas, expandir/contraer
- **C** - Panel Pestañas, selección actual
- **D** - Campo Recuento de filas
- **E** - Botón Configuración
- **F** - Botón Mostrar campos
- **G** - Botón Descargar

### Encabezados de visualización

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Qué hacer</th><th>Combinaciones de teclas</th></tr></thead><tbody><tr><td>Mover el foco a una visualización</td><td>Dentro de un dashboard o libro de trabajo, pulse Entrar</td></tr><tr><td>Con una visualización enfocada, desplácese a los encabezados izquierdo, superior, derecho o inferior</td><td>Teclas de dirección</td></tr><tr><td>Navegar a un encabezado</td><td>Entrar</td></tr><tr><td><p>Navegar dentro de un encabezado o encabezado anidado</p></td><td>Teclas de dirección</td></tr><tr><td>Activar/desactivar el resaltado de encabezado</td><td>Barra espaciadora</td></tr><tr><td>Salir de un encabezado</td><td>Esc</td></tr></tbody></table>

### Ejemplo: Navegar por una vista en Tableau Cloud o Tableau Server.

En este ejemplo se muestra cómo navegar e interactuar con las vistas usando el teclado.

1. Pulse el tabulador para desplazar el foco a la visualización.
    
    **Nota:** el botón Ir al contenido le permite saltar el panel de navegación y la barra de herramientas.Para ir directamente a la página de visualización, pulse Entrar para seleccionar Ir al contenido.
    
    ![Botón Ir al contenido](/tableau/current/es-es/pro/desktop/es-es/Img/Skip_to_content.png)
    
    **Nota:** en un libro de trabajo que tiene varias pestañas de hojas, pulse el tabulador para mover el foco al panel Pestañas y use las teclas de dirección para mover el foco entre las pestañas.Luego, pulse Entrar o la barra espaciadora para abrir una hoja en concreto.
    
    ![Borde azul alrededor de una visualización que indica que el foco está en la visualización](/tableau/current/es-es/pro/desktop/es-es/Img/access_vizfocus.png)
    
    En esta imagen se muestra el área de visualización de una hoja.Los bordes azules indican el foco.
2. Vaya a los filtros y a las leyendas de la vista al pulsar el tabulador.
    
    Para cambiar una opción de filtro, pulse el tabulador para desplazar el foco al filtro y, luego, pulse las teclas de dirección para ir de un elemento a otro.
    
    - Pulse la barra espaciadora para alternar las selecciones de elementos.
    - Para los filtros desplegables: pulse Entrar para aplicar los cambios de filtro.Pulse Esc para revertir los cambios a la configuración predeterminada.
    
    Para resaltar los elementos de la leyenda, pulse el tabulador para desplazar el foco a la leyenda y, luego, pulse las teclas de dirección para ir de un elemento a otro.
    
    - Pulse la barra espaciadora para alternar las selecciones de elementos.
        
        **Nota:** Para ver el texto de un elemento de la leyenda con más contraste, seleccione un elemento de la leyenda y, luego, active y desactive el resalto.
    - Pulse Entrar para resaltar los elementos de leyenda seleccionados en la vista.Vuelva a pulsar Entrar para desactivar el resaltado.
    - Pulse Esc para borrar todas las selecciones de elementos.
    
    Consulte la tabla de combinaciones de teclas que aparece al principio de este artículo para ver la lista de opciones de combinaciones de teclas relativas a las leyendas y los filtros.
3. Para acceder a datos subyacentes que el lector de pantalla pueda leer, desplace el foco al área de visualización y pulse Entrar.
    
    **Nota**: es posible que el lector de pantalla necesite alguna combinación de teclas de modificación (Mayús, Control, Alt, Cmd) junto con Entrar.Consulte la documentación de su lector de pantalla para obtener información detallada.
    
    ![Borde azul alrededor de una visualización que indica que el foco está en la visualización](/tableau/current/es-es/pro/desktop/es-es/Img/access_viewfocus.png)
    
    La ventana **Ver datos** se abre en otra ventana del navegador.
    
    ![Tabla de ejemplo que se muestra en la pestaña Resumen de la ventana Ver datos](/tableau/current/es-es/pro/desktop/es-es/Img/access_viewdata_summary.png)
    
    En la ventana Ver datos, la primera celda de la cuadrícula de datos está enfocada.Use las teclas de dirección para mover el foco a cualquier celda dentro de la cuadrícula de datos.
    
    Con una celda enfocada, pulse Entrar para abrir el menú contextual y mover, ordenar o eliminar una columna.
    
    ![Tabla de ejemplo que se muestra en la pestaña Resumen de la ventana Ver datos con el menú contextual abierto](/tableau/current/es-es/pro/desktop/es-es/Img/access_viewdata_columncontext.png)
    
    Para mover el foco al panel Pestañas, pulse el tabulador.Pulse Entrar para expandir o contraer el panel.
    
    Para cambiar los datos que se muestran dentro de la tabla, pulse el tabulador para mover el foco dentro del panel Pestañas.Use las teclas de dirección para mover el foco a una tabla de datos específica y pulse Entrar.
    
    Pulse el tabulador para mover el foco al campo de recuento de filas.Para editar el recuento de filas, escriba el número de filas deseado y pulse Entrar.
    
    Pulse el tabulador para desplazar el foco a la pestaña Configuración.Pulse Entrar para mostrar alias y vuelva a pulsar Entrar para ocultarlos.
    
    Pulse el tabulador para mover el foco al botón Mostrar campos.Pulse Entrar para mostrar una lista de campos en la fuente de datos.Utilice las teclas de dirección para mover el foco a cada nombre de campo.Pulse Entrar para alternar la selección de campos en la cuadrícula de datos.
    
    ![Tabla de ejemplo que se muestra en la pestaña Resumen de la ventana Ver datos con el menú Mostrar campos abierto](/tableau/current/es-es/pro/desktop/es-es/Img/access_viewdata_showfields.png)
    
    Pulse el tabulador para desplazar el foco al botón Descargar.Pulse Entrar.Se descarga en el navegador un archivo CSV que contiene sus datos personalizados.
    
    **Nota:** es posible que el navegador web que está utilizando necesite una combinación de teclas diferente para abrir los archivos descargados.Consulte la documentación del navegador web.
    
    Pulse Alt+F4 (Windows) o Cmd+W (Mac OS) para cerrar la ventana Ver datos.
4. Para acceder a los botones de la barra de herramientas, desplace el foco con la tecla Tab al área de la barra de herramientas y, a continuación, use la flecha derecha para desplazarse al siguiente botón de dicha barra.
    
    Presione Entrar para activar el botón de comentarios en la barra de herramientas.
    
    Escriba su comentario en el campo Añadir un comentario.Para añadir una instantánea a su comentario, pulse el tabulador para mover el foco al botón de la instantánea.Pulse Entrar para añadir una instantánea.Pulse el tabulador para desplazar el foco al botón Publicar.Pulse Entrar para añadir el comentario.
    
    Pulse el tabulador para desplazarse por las opciones de la ventana del botón, incluida la de salir de ella.

## Administrar contenido

Utilice las siguientes interacciones de teclado para administrar el contenido de Tableau Server o Tableau Cloud.

### Organizar sus favoritos y colecciones

En la página Favoritos o en las colecciones que posee, puede mover los elementos cuando el contenido se muestra en la vista de cuadrícula.El orden en el que organiza los elementos aparece como el orden personalizado en el menú Ordenar por.Para obtener más información, consulte [Marcar favoritos](https://help.tableau.com/current/pro/desktop/es-es/favorites.htm).

| Qué hacer | Combinaciones de teclas |
| --- | --- |
| Recoger el elemento | Windows: Alt+Arriba Mac OS: Alt+Arriba |
| Mover el elemento a la izquierda | Izquierda |
| Mover el elemento a la derecha | Derecha |
| Deshacer movimiento | Esc o tabulador |
| Soltar el elemento | Windows: Alt+Abajo Mac OS: Alt+Abajo |

## Interactuar con Tableau Pulse

### Editar definiciones de Tableau Pulse

Cuando crea o edita una definición de métrica en Tableau Pulse, puede usar el teclado para navegar dentro de los pasos y para omitirlos.

![Pasos de definición de Tableau Pulse](/tableau/current/es-es/pro/desktop/es-es/Img/pulse_edit_definition_stepper.png)

| Qué hacer | Combinaciones de teclas |
| --- | --- |
| Pasar al siguiente paso en la lista de pasos | Derecha/abajo |
| Ir al paso anterior en la lista de pasos | Izquierda/arriba |
| Abrir paso seleccionado | Entrar |
| Volver a la lista de pasos | Esc |
| Botón Saltar a guardar o siguiente | Windows: Ctrl + Mayús + Intro  
Mac OS: Cmd + Mayús + Intro |
| Botón Omitir para cancelar | Windows: Ctrl + Mayús + Retroceso  
Mac OS: Cmd + Mayús + Borrar |