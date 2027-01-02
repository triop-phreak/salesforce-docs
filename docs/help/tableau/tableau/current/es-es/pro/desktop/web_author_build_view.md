---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ddee388e9b02bfb3ba71f520d268388a415b99145dc65a8de28b3c3e0cf912c
title: Editar vistas de Tableau en Internet
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/web_author_build_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/web_author_build_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8580db9a5ea38d1b059a5635d68763828d9f6f848974c4476c4da77c2984bb09
description: Edit and create Tableau views on the web.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Editar vistas de Tableau en Internet

Si ve el botón Editar en una vista de Tableau Cloud o Tableau Server, puede realizar cambios en ella. En función de su nivel de acceso y permisos, puede:

- Editar un libro de trabajo existente y añadir hojas de trabajo para vistas, dashboards e historias.
- Crear y editar un nuevo libro de trabajo basado en una fuente de datos publicada.
- Editar un libro de trabajo existente y agregar hojas de trabajo en el navegador o abriendo el libro de trabajo en Tableau Desktop.
- Conectarse a diversas fuentes de datos publicadas durante la edición. Para obtener más información, consulte [Conectarse a fuentes de datos publicadas durante la edición web](https://help.tableau.com/current/pro/desktop/es-es/examples_tableauserver.htm#Connect).

Para obtener más información sobre cómo crear diferentes tipos de gráficos y vistas en Tableau, consulte [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm).

**Nota:** No se admite la edición de una vista en un dispositivo móvil, ya sea con un navegador web móvil o la aplicación Tableau Mobile. Debe utilizar un navegador web de escritorio.

## Editar una vista publicada

1. Inicie sesión en un sitio y, a continuación, abra el libro de trabajo que contiene la vista que desea editar o haga que se muestren Todas las vistas desde la página Explorar.
2. Abra la vista.
3. Haga clic en Editar en la barra de herramientas de la vista.
    
    ![La barra de herramientas de vista.](/tableau/current/es-es/pro/desktop/es-es/Img/web_author_who1.png)
    
    Si hace clic en Editar, la vista se abre en el modo de creación web.
    
    ![La vista se abrió en el modo de creación web después de seleccionar Editar en la barra de herramientas de vista.](/tableau/current/es-es/pro/desktop/es-es/Img/web_author_who1b.png)
    
    Ahora puede editar la vista.
    
    **Nota:** Si tiene Tableau Desktop 2021.2 o una versión posterior, también puede abrir el libro de trabajo en Tableau Desktop y editarlo allí. Seleccione el icono Editar en Desktop ![Un icono del escritorio.](/tableau/current/es-es/pro/desktop/es-es/Img/open_desktop_icon.png) en la barra de herramientas de creación para abrir el menú de edición. Cuando haya terminado, publique el libro de trabajo en el sitio.
    
    Para aprender a crear un gráfico o un dashboard, consulte el **Paso 4** en [Creadores: introducción a la creación web](https://help.tableau.com/current/pro/desktop/es-es/getstarted_web_authoring.htm) y [Explorar y analizar datos en una vista](https://help.tableau.com/current/pro/desktop/es-es/data_explore_analyze_interact.htm).
4. Las opciones de guardado disponibles pueden variar en función de los permisos establecidos por su administrador de sitio de Tableau.
    
    - Para cerrar la vista sin guardar los cambios, haga clic en Archivo > Cerrar.
    - Para guardar su trabajo en el libro de trabajo actual, seleccione Archivo > Publicar.
    - Para guardar su trabajo como un nuevo libro de trabajo, seleccione Archivo > Publicar como. Los usuarios Creator pueden seleccionar una ubicación para guardar el libro de trabajo, ya sea en un proyecto o en su espacio personal privado. Los Explorer solo pueden guardarlo en su espacio personal. Para obtener más información sobre el espacio personal, consulte [Crear y editar contenido privado en el espacio personal](https://help.tableau.com/current/pro/desktop/es-es/personal_space.htm).
    
    **Nota:** Si ha editado un libro de trabajo en Tableau Desktop y desea publicar sus cambios, seleccione Servidor> Publicar libro de trabajo y seleccione Publicar. La ubicación y el nombre del libro de trabajo se completarán en el cuadro de diálogo Publicar.

## Crear un nuevo libro de trabajo en la web a partir de una fuente de datos publicada

1. Inicie sesión en un sitio en Tableau Cloud o Tableau Server.
2. Abra el proyecto que contiene la fuente de datos que desea usar o haga que se muestren Todas las fuentes de datos.
3. Haga clic en … junto al nombre de la fuente de datos para abrir el menú de acciones y, a continuación, haga clic en Nuevo libro de trabajo.
    
    ![Botón Nuevo libro de trabajo](/tableau/current/es-es/pro/desktop/es-es/Img/web_author_workbook.png)
    
    Se abrirá un nuevo libro de trabajo en blanco en el entorno de edición web de Tableau Server.