---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4fec9aaf9c8d6cd8b30668ad782d21be3dd6dc7fbbcd3e29ddcf487a15a214e5
title: Cambiar el tamaño y la disposición del dashboard
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/dashboards_organize_floatingandtiled.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/dashboards_organize_floatingandtiled.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4a1e34966d04ee627e4b9a07d3ed8099fbf1ab8fb2aec45cd90f5a8e6da886f
description: Size and lay out a dashboard using fixed sizing and floating or tiled layout containers.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Cambiar el tamaño y la disposición del dashboard

Después de crear un dashboard, puede redimensionarlo y reorganizarlo para que funcione mejor para los usuarios.

Para obtener más información sobre las opciones de estilo de los objetos de dashboard, consulte [Dar formato a objetos de dashboard.](https://help.tableau.com/current/pro/desktop/es-es/Formatting_Dashboard_Objects.htm)

## Controlar el tamaño general del dashboard

Una práctica recomendada es comenzar estableciendo el tamaño para que cualquier trabajo de diseño comience con el tamaño correcto.

### Opciones de tamaño del dashboard

<table><colgroup><col style="width: 20%;"><col style="width: 80%;"></colgroup><tbody><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/dashboard_sizing_fixedsize.jpg" alt="Configuración del dashboard para fijar el tamaño del contenedor."></td><td style="text-align: center;"><p style="text-align: left; vertical-align: middle"><strong>Tamaño fijo (predeterminado)</strong>: el dashboard conserva su tamaño, independientemente del tamaño de la ventana en la que se muestra. Si el dashboard es más grande que la ventana, el usuario se podrá desplazar por él. Puede elegir entre un tamaño preestablecido o especificar un tamaño personalizado.</p><p style="text-align: left;">Los dashboards de tamaño fijo permiten especificar la ubicación y posición exacta del contenido del dashboard, que puede ser útil si existen objetos flotantes.</p><p style="text-align: left;">Los dashboards publicados que usan un tamaño fijo se pueden cargar más rápido porque es más probable que usen una versión almacenada caché en el servidor. Para ver otros consejos relacionados con el rendimiento, consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/performance_tips.htm" class="xref">Optimizar el rendimiento de los libros de trabajo</a>.</p></td></tr><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/dashboard_sizing_range.jpg" alt="Intervalo de tamaño de contenedor del dashboard."></td><td style="vertical-align: middle"><p><strong>Intervalo</strong>: el dashboard escala entre los tamaños mínimo y máximo especificados. Si la ventana en la que se muestra el dashboard es más pequeña que el tamaño mínimo, aparecerán barras de desplazamiento. Si es más grande que el tamaño máximo, aparecerán espacios en blanco.</p><p>Utilice esta opción si está diseñando para dos tamaños de visualización diferentes que necesitan el mismo contenido y tienen formas parecidas (como las ventanas de navegador pequeñas y medianas). El intervalo también funciona bien para paneles móviles con diseños verticales. (Se permite cambiar el ancho para diferentes anchos de dispositivos móviles, pero la altura es fija para el desplazamiento vertical).</p></td></tr><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/dashboard_sizing_automatic_115x112.jpg" style="width: 115;height: 112;" alt="Configuración del dashboard para cambiar de tamaño automáticamente para llenar la ventana."></td><td style="vertical-align: middle"><p><strong>Automático</strong>: el dashboard ajusta automáticamente el tamaño para llenar la ventana en la que se muestra.</p><p>Utilice esta opción si desea que Tableau se encargue de ajustar cualquier tamaño. Para obtener mejores resultados, utilice una disposición de dashboard en mosaicos (en vez de flotante).&nbsp;El ajuste de tamaño automático puede generar resultados impredecibles en diferentes pantallas, así que use esta configuración con precaución si no sabe dónde se consumirá el dashboard.</p><p>Los dashboards con tamaños variables necesitan representarse para cada solicitud del navegador que pueda tener un impacto en el rendimiento.</p></td></tr></tbody></table>

**Consejo:** Si utiliza Tableau Desktop, consulte [Crear disposiciones de dashboard para distintos tipos de dispositivo](https://help.tableau.com/current/pro/desktop/es-es/dashboards_dsd_create.htm) para crear disposiciones exclusivas y optimizadas para equipos de escritorio, tabletas y teléfonos. Además de adaptarse a distintos tamaños de pantallas, cada disposición de dispositivo puede contener distintos elementos.

### Establecer un tamaño general del dashboard

- En el panel Dashboard, en Tamaño, seleccione las dimensiones del dashboard (por ejemplo, Navegador de escritorio) o el comportamiento de dimensionamiento (como Tamaño fijo).
    
    ![Opciones para cambiar el tamaño del ancho y la altura de su navegador de escritorio.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_resize1.png)

## Agrupar elementos con contenedores de disposiciones

Los contenedores permiten que agrupe elementos del dashboard relacionados de modo que pueda colocarlos rápidamente. A medida que cambie el tamaño y la ubicación de los elementos dentro de un contenedor, otros elementos del contenedor se ajustarán automáticamente. Los contenedores de trazados también pueden utilizarse para dar formato.

### Tipos de contenedores de disposiciones

Un contenedor de disposiciones horizontal cambia el ancho de las vistas y los objetos que contiene, mientras que un contenedor de disposiciones vertical ajusta la altura.

<table><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><b>Contenedor de disposiciones horizontales</b></p><p>Las dos vistas están dispuestas en un contenedor de disposiciones horizontal. <br><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/dashboard_layout_containers_horizontal.jpg" alt="Contenedores de diseño de dashboard horizontal."></p></td><td><p><b>Contenedor de disposiciones verticales</b></p><p>Las tres vistas están en un contenedor de disposiciones verticales. <br><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/dashboard_layout_containers_vertical.jpg" alt="Contenedores de trazados de dashboard verticales."></p></td></tr></tbody></table>

### Añadir un contenedor de disposiciones

1. En Objetos, en el panel Dashboard, seleccione Horizontal o Vertical.
2. Arrastre el contenedor al dashboard.
    
    ![Sección Objetos del panel Dashboard con las opciones horizontales y verticales resaltadas.](/tableau/current/es-es/pro/desktop/es-es/Img/layout_container1.png)
3. Añada vistas y objetos al contenedor de disposiciones.
    
    ![Objetos arrastrados a un contenedor de diseño en una visualización.](/tableau/current/es-es/pro/desktop/es-es/Img/layout_container2_494x662.png)

### Distribución uniforme de los elementos de un contenedor de disposiciones

1. Seleccione el contenedor de disposiciones. Si tiene alguna dificultad para realizar la selección, seleccione un elemento concreto del contenedor y elija Seleccionar contenedor en el menú contextual.
2. Con el contenedor de disposiciones seleccionado, seleccione Distribuir de forma uniforme en su menú contextual:
    
    ![Un menú contextual del contenedor del dashboard con la opción de distribuir el resaltado de manera uniforme.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboards_layout_container_evendistr.png)
    
    Los elementos que ya están dentro del contenedor de disposiciones se organizan de forma equilibrada. Cualquier elemento que añada hará lo mismo.

### Modificar el tamaño de las hojas automáticamente en los contenedores de disposiciones

Si añade varias hojas con datos relacionados a un contenedor de disposiciones, siempre que se seleccionen marcas en una hoja, podrá modificar el tamaño de las hojas relacionadas automáticamente.

En este ejemplo, cuando se selecciona una marca en el mapa, el gráfico de barras se actualiza para mostrar las ganancias y las ventas de esa marca. Cuando no se seleccionan marcas en el mapa, se expande automáticamente para llenar el contenedor de diseño.

<table><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td style="font-weight: bold;">Con una marca seleccionada</td><td style="font-weight: bold;">Sin una selección</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/layout_container_qs4.png" alt="Marca seleccionada en un mapa y un gráfico de barras que muestra las ganancias y las ventas de la marca seleccionada."></td><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/layout_container_qs5.png" alt="El mapa sin marcas seleccionadas llena automáticamente el contenedor de diseño."></td></tr></tbody></table>

1. Añada varias hojas con datos relacionados a un contenedor de disposiciones.
2. En el menú desplegable de la hoja que quiere expandir, seleccione Usar como un filtro.
    
    ![Menú contextual de una hoja con la opción Usar como filtro seleccionada.](/tableau/current/es-es/pro/desktop/es-es/Img/layout_container_qs3.png)
3. Seleccione Dashboard > Acciones y haga doble clic en el filtro generado que acaba de crear.
4. En la sección Hojas de destino del cuadro de diálogo Editar acción de filtrar, seleccione las otras hojas en el contenedor de disposiciones.
5. Para controlar cómo se modifican las dimensiones de las hojas de destino cuando no hay marcas seleccionadas en la hoja de origen, seleccione una de las siguientes opciones:
    
    - Mostrar todos los valores regresa las hojas de destino a su tamaño original y muestra todos los datos.
    - Excluir todos los valores contrae las hojas de destino en sus mosaicos y oculta todos los datos.

### Eliminar un contenedor de disposiciones para editar los elementos que contiene independientemente

1. Seleccione el contenedor en el dashboard o en el área Jerarquía de elementos del panel Disposición.
2. En el menú desplegable de la parte superior del contenedor, seleccione Eliminar contenedor.

## Colocar los elementos en mosaicos o como flotante

### Disposiciones de mosaico y disposiciones flotantes

Cada objeto, contenedor de disposiciones y vista que coloque en un panel está en mosaicos (de forma predeterminada) o como flotante.

<table><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><b>Disposición de mosaico</b></td><td><b>Disposición flotante</b></td></tr><tr><td>Los elementos en mosaicos no se sobreponen, se vuelven parte de una cuadrícula de capa simple que cambia de dimensión en función del tamaño general del dashboard.</td><td>Los elementos flotantes se pueden colocar en capas sobre otros objetos. En el siguiente ejemplo, un mapa flota sobre las vistas en mosaicos.</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/dashboard_layout_tiled.jpg" alt="Contenedores de diseño de dashboard en mosaico."></td><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/dashboard_layout_floating.jpg" alt="Contenedores de diseño de dashboard flotante."></td></tr><tr><td>&nbsp;</td><td>Para lograr mejores resultados, asigne un tamaño y una posición fijos a las vistas y objetos flotantes en un dashboard de tamaño fijo.</td></tr></tbody></table>

### Colocar un elemento en mosaicos o como flotante

1. En Objetos en el panel Dashboard, haga clic en la opción de disposición que quiera usar: Flotante o Mosaico.
    
    ![Opciones de menú para diseños en mosaico o flotantes.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboards_organize_switch2.png)
2. Arrastre la vista u objeto hacia la derecha, al dashboard.

**Consejo**: también puede asignar una disposición flotante a un elemento; para ello, mantenga pulsada la tecla **Mayús** del teclado a la vez que arrastra el elemento hacia el dashboard.

### Cambie un elemento existente de mosaico a modo flotante

1. Seleccione el elemento del dashboard.
2. En el menú contextual del elemento, seleccione Flotante:
    
    ![Un menú desplegable muestra la opción Flotante.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboards_organize_switch1.png)

## Definir un tamaño, posicionar reordenar y renombrar elementos individuales del dashboard

### Definir el tamaño y la posición de un elemento

Si desea tener más control sobre la posición, seleccione Tamaño fijo y, después, establezca el tamaño y la posición de cada elemento usando el panel Disposición.

1. Seleccione el elemento del dashboard del que desea definir una posición y un tamaño. En el panel Disposición, el nombre del elemento aparece en Elemento seleccionado.
    
    ![Un cuadro de diálogo de diseño para establecer la posición de un elemento seleccionado.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboards_organize_position.png)
    
    **Consejo:** Para alternar rápidamente entre los paneles Dashboard y Disposición, presione la tecla T.
2. Defina las posiciones **x** e **y** del elemento en píxeles como compensación de la esquina superior izquierda del dashboard. Por ejemplo, para colocar un objeto en la esquina superior izquierda del dashboard, especifique x = 0 e y = 0.
    
    Los valores que escriba pueden ser positivos o negativos pero deben ser solo números.
3. Para ajustar el tamaño de un elemento, haga clic en él y arrástrelo hacia el dashboard. También puede utilizar las opciones que aparecen en Tamaño.
4. Para ocultar el título del elemento seleccionado, desmarque la casilla de verificación Mostrar título. (La casilla de verificación Mostrar título del dashboard similar del panel Dashboard controla el título del dashboard general).

**Consejo:** Para colocar los elementos flotantes rápidamente, presione las teclas de flecha para mover 1 píxel o Mayús+teclas de flecha para mover 10 píxeles. Para modificar el tamaño de los elementos rápidamente, añada Alt (Windows) u Opción (macOS) a estos atajos.

### Alinear los elementos con una cuadrícula

Para presentar un diseño consiste visualmente, organice y determine el tamaño de los elementos del dashboard en una cuadrícula.

![Configuración del dashboard para alinear elementos con una cuadrícula.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_grid.png)

1. Seleccione Dashboard > Mostrar cuadrícula.
2. Para cambiar el tamaño de la cuadrícula, seleccione Dashboard > Opciones de cuadrícula.

**Consejo:** Para activar y desactivar la cuadrícula rápidamente, presione la tecla G.

### Reorganizar los objetos

El área de jerarquía de elementos en el panel Diseño le permite cambiar rápidamente la forma en que los objetos se colocan en capas y se agrupan en su dashboard. Los elementos de la parte superior de la lista se encuentran al frente, mientras que los elementos de la parte inferior están atrás.

#### Cambiar el orden de cualquier objeto en Tableau Cloud o Tableau Server

En Tableau Cloud y Tableau Server, puede reordenar los objetos flotantes y en mosaico en la jerarquía. También puede arrastrar elementos tanto dentro de sus contenedores actuales como en otros contenedores en cualquier nivel. Esto le permite anidar elementos con más flexibilidad que editar en el lienzo, lo que le limita a colocar objetos en el contenedor más interno.

![Reordenar los objetos flotantes y en mosaico en la jerarquía.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_drag_hierarchy.gif)

#### Cambiar el orden de objetos flotantes en Tableau Desktop

En Tableau Desktop, puede arrastrar elementos flotantes en el nivel superior de la jerarquía para cambiar la forma en que se superponen entre sí.

![Un menú desplegable muestra la opción para seleccionar un diseño en mosaico.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboards_organize_layout.png)

### Cambiar el nombre de elementos

Para distinguir mejor entre los elementos del dashboard, puede cambiarles el nombre.

En el área Jerarquía de elementos del panel Diseño, haga clic con el botón secundario en un elemento y elija Cambiar nombre del elemento de dashboard. En el mismo dashboard, este comando también está disponible en el menú desplegable para cada objeto.

![Menú contextual para resaltar la opción del contenedor del dashboard para cambiar el nombre del elemento del dashboard.](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_rename_item.png)

## Integrar visualmente elementos con transparencias

Los elementos transparentes crean un aspecto homogéneo en los dashboards y desvelan objetos e imágenes subyacentes.

**Consejo:** para crear una imagen de fondo que se vea a través de elementos transparentes flotantes, añada un objeto de imagen como el único elemento en mosaico. Los [dashboards de tamaño fijo](#Dashboard_Size_Options) garantizan que los elementos flotantes mantengan una relación visual homogénea con la imagen, independientemente del tamaño de la pantalla.

![Una imagen de fondo del dashboard que se muestra a través de elementos transparentes flotantes,](/tableau/current/es-es/pro/desktop/es-es/Img/dashboard_transparent_sheet.png)

### Crear fondos transparentes de hojas de trabajo

1. En el dashboard, seleccione la hoja.
2. Seleccione Formato > Sombreado, haga clic en el menú Hoja de trabajo y seleccione el color de fondo Ninguno.
    
    Si la hoja aparece opaca, cambie el color de fondo a Ninguno para el dashboard, objeto o contenedores de trazados subyacente. Puede ajustar rápidamente estos elementos en la pestaña Trazado del dashboard.
3. Para integrar de forma fluida la hoja transparente con otros elementos del dashboard, seleccione Formato > Bordes y Formato > Líneas y elimine los bordes y las líneas, o cambie sus colores.

#### Más pasos con mapas transparentes

1. Seleccione Formato > Sombreado, haga clic en el menú Panel y seleccione el color Ninguno.
2. Elija Mapa > Capas de mapas y deseleccione la capa Base. A continuación, para que los mapas transparentes se distingan mejor al hacer zoom, seleccione la capa Costas.
    
    Según el estilo de mapa, puede que también tenga que probar a activar y desactivar otras capas.

#### Hacer que una hoja sea parcialmente transparente

1. En el panel Trazado del dashboard, seleccione la hoja.
2. Haga clic en el color de Fondo y defina el color y la opacidad.

### Leyendas, filtros, marcadores y parámetros transparentes flotantes

Para conectar filtros, parámetros y marcadores visualmente con datos relacionados, coloque esos elementos en modo flotante, que de forma predeterminada son transparentes. El texto siempre permanece completamente opaco, manteniendo la legibilidad.

![Una caja de filtro con fondo transparente.](/tableau/current/es-es/pro/desktop/es-es/Img/format_transparent_example.png)

Si un objeto flotante continúa mostrando un color, verifique las configuraciones de nivel del objeto y de la hoja de trabajo:

- Seleccione el objeto y, en la pestaña Disposición, haga clic en color de Fondo y seleccione Ninguno.
- Haga clic en el menú Formato y, a continuación, seleccione Leyendas, Filtros, Marcadores o Parámetros. A continuación, en el panel Formato en el lado izquierdo, seleccione Sombreado > Ninguno.
    
    ![Opciones de formato para el color de fondo.](/tableau/current/es-es/pro/desktop/es-es/Img/format_transparent_shading.png)

Para obtener más información, consulte [Dar formato en el nivel de la hoja de trabajo](https://help.tableau.com/current/pro/desktop/es-es/formatting_worksheet.htm).

## Otros artículos de esta sección