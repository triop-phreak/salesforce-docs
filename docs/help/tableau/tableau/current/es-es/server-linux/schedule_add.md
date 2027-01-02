---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d9ab03ec97e8baaa87bae9cdad0d622be3199324b768b9a5466294a8d567855
title: Actualizar los datos de un programa
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/schedule_add.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fff533b42c9b3054cb241e5b87cfd154bb366306cd8c48d1be8494221d76dbeb
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Actualizar los datos de un programa

Puede programar tareas de actualización para las extracciones de fuentes de datos publicadas y libros de trabajo publicados que se conectan a extracciones.Los administradores de Tableau Server pueden crear nuevos programas en la página Programas.Para obtener más información, consulte [Crear o modificar un programa](https://help.tableau.com/current/server-linux/es-es/schedule_manage_create.htm).

Para obtener información acerca de cómo actualizar las salidas de flujo, consulte [](https://help.tableau.com/current/server/es-es/prep_conductor_schedule_flow_task.htm)[Programar tareas de flujo](https://help.tableau.com/current/server-linux/es-es/prep_conductor_schedule_flow_task.htm).

Para evitar actualizaciones programadas innecesarias, considere la posibilidad de otorgar a los usuarios la capacidad de permiso para actualizar una extracción bajo demanda.Para obtener más información, consulte [Actualizar extracciones](https://help.tableau.com/current/server/es-es/permissions_capabilities.htm) para libros de trabajo o fuentes de datos.

1. Cuando haya iniciado sesión en Tableau Server, seleccione Explorar en el panel de navegación izquierdo y, en función del tipo de contenido que desee actualizar, seleccione Todos los libros de trabajo o Todas las fuentes de datos en el menú desplegable.
2. Active la casilla de verificación del libro de trabajo o la fuente de datos que desee actualizar y, a continuación, seleccione Acciones > Actualización de extracciones:
3. En el cuadro de diálogo Crear extracción, seleccione la pestaña Recomendado y complete estos pasos:
    
    1. Seleccione la programación que desee.
    2. Si está disponible, especifique si quiere una actualización completa o incremental.
        
        Se realiza una actualización completa de forma predeterminada.La actualización incremental solo está disponible si se configuró en Tableau Desktop o en la creación web en Tableau Server antes de publicar la extracción.Para obtener más información, consulte [Actualización de extracciones](https://help.tableau.com/current/pro/desktop/es-es/extracting_refresh.htm) en la ayuda de Tableau.
    3. Haga clic en el botón Programar actualización.
        
        ![Un cuadro de diálogo para programar actualizaciones de extracciones.](/tableau/current/es-es/server-linux/es-es/Img/schedule_add1.png)