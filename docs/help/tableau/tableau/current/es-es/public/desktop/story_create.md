---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af308220117a86587b083771de9524c5bf5a941f48447d02b789508e3dd8c38c
title: Creación de historias
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/story_create.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/story_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b5355c6cea1312cb429f4122f304b45a89599564ac963480e3bd33ce050509f
description: Create a story and add story points in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Crear una historia

Use historias para que su caso sea más convincente mostrando cómo se conectan los hechos y cómo se relacionan las decisiones con los resultados.Luego puede publicar la historia en Internet o presentarla a una audiencia.

Cada punto de la historia se puede basar en una vista o dashboard distinto, o bien toda la historia se puede basar en la misma visualización, pero vista en diferentes fases, con distintos filtros y anotaciones.

## Crear un punto de la historia

1. Haga clic en la pestaña Historia nueva.
    
    ![Icono de nueva historia.](/tableau/current/es-es/public/desktop/es-es/Img/story_new_story.png)
    
    Tableau abrirá una historia nueva como punto de partida:
    
    ![Pantalla Nueva historia.](/tableau/current/es-es/public/desktop/es-es/Img/story_new_screen.png)
2. En la esquina inferior izquierda de la pantalla, elija un tamaño para la historia.Especifique uno de los tamaños predefinidos o establezca un tamaño personalizado en píxeles:
    
    ![Establecer un tamaño de historia fijo.](/tableau/current/es-es/public/desktop/es-es/Img/story_size.png)
    
    **Nota:** Elija el tamaño de la historia que se verá, no el tamaño que vaya a crear.
3. De forma predeterminada, la historia recibe el título a partir del nombre de la hoja.Para editarlo, haga clic con el botón derecho en la pestaña de la hoja y seleccione Cambiar nombre de la hoja.
    
    Si utiliza Tableau Desktop, también puede cambiar el nombre de una historia haciendo doble clic en el título.
4. Para comenzar a crear su historia, haga doble clic en una hoja a la izquierda para añadirla a un punto de la historia.
    
    En Tableau Desktop, también puede arrastrar y colocar hojas en un punto de la historia.
    
    ![Se arrastra una línea de tiempo de área hacia el lienzo de la historia.](/tableau/current/es-es/public/desktop/es-es/Img/story_first_point.png)
    
    Al añadir una hoja a un punto de la historia, esa hoja permanece conectada a la hoja original.Si modifica la hoja original, los cambios se reflejarán automáticamente en los puntos de la historia donde se usen.
    
    Si usa Tableau Cloud para realizar creaciones en la web y la hoja original tiene habilitado Detener las actualizaciones automáticas, la hoja de la historia estará en blanco hasta que se reanuden las actualizaciones automáticas.
5. Haga clic en Agregar un subtítulo para resumir el punto de la historia.
    
    En Tableau Desktop, para resaltar un punto de referencia importante para los usuarios, arrastre un objeto de texto a la hoja de trabajo de la historia y escriba un comentario.
6. Para resaltar aún más la idea principal de este punto de la historia, puede cambiar un filtro u ordenar por un campo de la vista.A continuación, guarde los cambios haciendo clic en Actualizar en la barra de herramientas de la historia sobre el cuadro del navegador:
    
    ![Icono de actualización de historia.](/tableau/current/es-es/public/desktop/es-es/Img/story_update_or_revert.png)
7. Para añadir otro punto de la historia, siga uno de estos procedimientos:
    - Haga clic en Blanco para usar una nueva hoja para el siguiente punto de la historia.
        
        ![Proceso para crear un nuevo punto de la historia.](/tableau/current/es-es/public/desktop/es-es/Img/story_new_blank_point.png)
    - Comience a personalizar un punto de la historia y haga clic en **Guardar como nuevo** en la barra de herramientas sobre el cuadro del navegador.
        
        ![Icono Guardar como nueva historia.](/tableau/current/es-es/public/desktop/es-es/Img/story_update_saveasnew.png)
    - Haga clic en Duplicar para usar el punto de la historia actual como punto de partida para uno nuevo.

## Explorar las opciones de disposición

Puede ajustar la apariencia de la historia con las opciones de la pestaña Disposición.

1. Haga clic en la pestaña Disposición.
2. Elija el estilo de navegador que mejor se adapte a su historia y muestre u oculte las flechas siguiente y anterior.
    
    ![Pestaña de diseño de historia de Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/story_layout_navigation.png)

## Aplicar formato a una historia

### Cambiar el tamaño de un subtítulo (solo Tableau Desktop)

A veces, el texto de uno o más subtítulos es demasiado largo para encajar en la altura del navegador.En este caso, se puede cambiar el tamaño de los subtítulos verticalmente y horizontalmente.

1. En el navegador, seleccione un subtítulo.
2. Arrastre el borde izquierdo o derecho para cambiar el tamaño del subtítulo horizontalmente, el borde inferior para cambiar el tamaño verticalmente, o bien seleccione una esquina y arrástrela en diagonal para cambiar el tamaño del subtítulo horizontal y verticalmente.
    
    Los subtítulos del navegador se actualizarán con el nuevo tamaño.

![Cambiar el tamaño de un subtítulo de un punto de la historia.](/tableau/current/es-es/public/desktop/es-es/Img/story_format4.png)

Al cambiar el tamaño de un subtítulo, solo se puede seleccionar el borde izquierdo, derecho o inferior del subtítulo.

### Encajar un dashboard con una historia

Puede encajar un dashboard al tamaño exacto de una historia.Por ejemplo, si su historia mide exactamente 800 por 600 píxeles, puede reducir o ampliar un dashboard para que quepa en este espacio.

Haga clic en el menú desplegable **Tamaño** y seleccione la historia en la que quiera encajar el dashboard.

![Encajar un dashboard con una historia.](/tableau/current/es-es/public/desktop/es-es/Img/story_format9.png)

### Aplicar formato al sombreado, el título y los objetos de texto de la historia (solo Tableau Desktop)

Para abrir el panel **Formatear historia**, seleccione Formato \> Historia.

![Panel Formatear historia.](/tableau/current/es-es/public/desktop/es-es/Img/story_quick5.png)

### Borrar todo el formato (solo Tableau Desktop)

- Para restablecer la configuración de formato predeterminada de una historia, haga clic en el botón Borrar de la parte inferior del panel **Formato de historia**.
- Para borrar solo una opción de formato, haga clic con el botón derecho (Windows) o presione la tecla Control y haga clic (macOS) sobre la opción de formato que quiera revertir en el panel **Formato de historia**.A continuación, seleccione Borrar.
    
    Por ejemplo, si quiere borrar la alineación del título de la historia, haga clic con el botón derecho (o presione la tecla Control y haga clic en un Mac) en **Alineación**, en la sección **Título**, y seleccione Borrar.
    
    ![Borrar todo el formato de una historia.](/tableau/current/es-es/public/desktop/es-es/Img/story_format5.png)

## Eliminar un punto de la historia

Haga clic en la X de la barra de herramientas sobre el subtítulo del punto:

![Opción para eliminar un punto de la historia.](/tableau/current/es-es/public/desktop/es-es/Img/story_delete_storypoint.png)

## Presentar la historia

1. En Tableau Desktop, haga clic en el botón Modo de presentación![Icono Presentar.](/tableau/current/es-es/public/desktop/es-es/Img/story_present_icon.png) en la barra de herramientas.O bien, [publique la historia](https://help.tableau.com/current/pro/desktop/es-es/publish_workbooks_share.htm) en Tableau Cloud o Tableau Server y, a continuación, haga clic en el botón Pantalla completa de la esquina superior derecha del navegador.
2. Para avanzar por la historia, haga clic en la flecha a la derecha de los puntos de la historia.O bien, en Tableau Desktop, use las teclas de dirección en el teclado.
3. Para salir del modo de pantalla completa o presentación, presione **Esc**.