---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5247c245d8ecaa8d03a4aa8ea6dbb8d4b4b8f8dd7f5ee67efc7ddc597ecb2ce
title: Programar tareas de flujo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/prep_conductor_schedule_flow_task.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/prep_conductor_schedule_flow_task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3268d53d439d86b17e611d66090d3d5a2364f8f0f223672f348c77f933cbab19
description: Schedule flow tasks and linked tasks on Tableau Cloud or Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Programar tareas de flujo

**Nota**:Los flujos se pueden programar para que se ejecuten en Tableau Cloud o Tableau Server con Tableau Prep Conductor. La licencia de Prep Conductor se concede mediante Data Management basándose en las implementaciones. Después de comprar y obtener la licencia de Data Management, debe habilitar Prep Conductor en Tableau Online.  
A partir de la versión 2020.4.1, ya no se necesita licencia de Data Management para publicar flujos en la web. Con una licencia de Creator, también puede crear y editar flujos directamente en su servidor. Para obtener más información sobre los flujos de creación en la web, consulte [Tableau Prep en la web](https://help.tableau.com/current/server-linux/es-es/prep_web_auth.htm).  

> [!IMPORTANT]
> 
> **Nota**: A partir de la versión 2024.1, se introdujeron cambios en los programas de flujo de Tableau Cloud. Se eliminó la pestaña Programas del panel de navegación izquierdo, y los usuarios con permisos para programar tareas de flujo ahora pueden crear programas personalizados directamente desde la pestaña Tareas programadas de los flujos.

Si desea programar los flujos de modo que se ejecuten a una hora específica o de forma periódica, puede crear tareas programadas. Las tareas programadas se basan en programas preconfigurados. Los programas los crea el administrador del sistema. Para obtener información sobre cómo crear programas en Tableau Server, consulte [Paso 3: Crear programas para tareas de flujo](https://help.tableau.com/current/server/es-es/prep_conductor_create_schedule_definitions.htm) en la ayuda de Tableau Server. Las tareas programadas se ejecutan en función de la prioridad especificada en el programa. Solo los administradores pueden cambiar la prioridad de un programa. Para obtener más información, consulte [Cómo se priorizan los trabajos de servidor programados](https://help.tableau.com/current/server/es-es/task_prioritization.htm).

A partir de la versión 2021.3, puede vincular las ejecuciones de flujo al programar tareas para ejecutar flujos uno tras otro. Para obtener más información, consulte [Programar tareas vinculadas](#linked_tasks) en este tema.

A partir de la versión 2022.1, también puede ejecutar tareas vinculadas mediante la API de REST con los nuevos métodos de flujo Consultar tareas vinculadas, Consultar tareas vinculadas individuales y Ejecutar tarea vinculada ahora. Para obtener más información, consulte [Métodos de flujo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm) en la ayuda de la API de REST de Tableau.

**Ejecutar flujos que incluyen parámetros**

A partir de la versión 2021.4, puede incluir parámetros de usuario en sus flujos para hacerlos más dinámicos. Cuando se ejecuta el flujo, se le solicita que especifique los valores de sus parámetros. Al configurar flujos en un programa, especifica los valores de los parámetros en ese momento.

Debe especificar los valores de los parámetros para cualquier parámetro requerido. Para parámetros opcionales, también puede especificar esos valores o aceptar el valor actual (predeterminado) para el parámetro. Para obtener más información sobre la ejecución de flujos con parámetros, consulte [Ejecutar flujos según un programa](https://help.tableau.com/current/prep/es-es/prep_parameters.htm#run-flow-schedule) en la ayuda de Tableau Prep.

A partir de Tableau Prep Builder y Tableau Cloud versión 2023.2, puede aplicar parámetros del sistema de fecha u hora a los nombres de salida de flujo para tipos de salida de fuente de datos publicados y de archivos. La hora de inicio se agrega automáticamente al nombre de salida del flujo.

**Nota**: su administrador debe habilitar el servidor Parámetro de flujo y la configuración del sitio en su servidor antes de que pueda ejecutar flujos que incluyan parámetros en Tableau Server o Tableau Cloud. Para obtener más información, consulte **Crear flujos e interactuar con ellos en Internet** en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/web_author_flows.htm#flow-parameters) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/web_author_flows.htm#flow-parameters).

## Programar una tarea de flujo

1. Aplique una de las siguientes opciones:
    - (versión 2022.1 y posteriores) En la página Explorar, en la vista Lista, en el menú Acciones, seleccione Flujo de programa > Tarea única. Si selecciona un flujo en la lista, también puede usar el menú superior Acciones.
        
        ![Programar un flujo para una sola tarea en la pestaña Explorar.](/tableau/current/es-es/server-linux/es-es/Img/prep_schedule_tasks_explore.jpg)
    - En la página Descripción general del flujo, en la pestaña **Tareas programadas**, haga clic en **Nueva tarea** o en el menú desplegable y seleccione Tarea única.
        
        ![Programar un flujo para una sola tarea en la pestaña Tareas programadas.](/tableau/current/es-es/server-linux/es-es/Img/prep_schedule_tasks_overview.jpg)
        
        Si el paso de salida no está asignado a una tarea, también puede crear una nueva tarea desde la página Descripción general. En esa página, en el campo Programas, haga clic en Crear nueva tarea.
2. En el cuadro de diálogo **Nueva tarea** de la pestaña Tarea única (Nueva tarea en versiones anteriores), seleccione un programa de la lista desplegable.
    
    ![Un menú desplegable de opciones de programación para una nueva tarea.](/tableau/current/es-es/server-linux/es-es/Img/prep_server_newtask2.png)
3. Seleccione una de las siguientes opciones:
    
    - Incluir automáticamente todos los pasos de salida para este flujo: (predeterminado) seleccione esta opción para incluir todos los pasos de salida actuales y futuros para este flujo en la tarea programada. A medida que se agregan al flujo nuevos pasos de salida a lo largo del tiempo, se los incluye automáticamente en el programa cuando este se ejecuta.
    - Seleccione los pasos de salida que quiere incluir en esta tarea: elija esta opción y seleccione manualmente los pasos de salida que se van a incluir en esta tarea programada. 
        
        Para incluir todos los pasos de salida en la tarea de flujo, active la casilla de verificación junto a Pasos de salida. No se puede editar esta área si se elige el botón de selección Incluir automáticamente todos los pasos de salida para este flujo. Elija el otro botón de selección para activar esta sección.
    
    ![Un formulario para crear una tarea que enumera los pasos de salida, los nombres, las ubicaciones y los tipos de actualización.](/tableau/current/es-es/server-linux/es-es/Img/prep_server_newtask.png)
4. (versión 2020.2.1 y posteriores) Seleccione un tipo de actualización. Para obtener más información sobre esta configuración, consulte [Actualizar datos de flujo mediante actualización incremental](https://help.tableau.com/current/prep/es-es/prep_incremental_refresh.htm).
    
    **Nota**: a partir de la versión 2020.2.1 y posteriores, si una entrada está configurada para utilizar la actualización incremental y está asociada a varias salidas, esas salidas deben ejecutarse juntas y deben usar el mismo tipo de actualización. De lo contrario, se producirá un error en el flujo.
    
    - Actualización completa (predeterminada): actualice todos los datos y cree o anexe datos a su tabla en función de la configuración de salida del flujo.
    - Actualización incremental: actualice solo las filas nuevas y cree o anexe datos a su tabla en función de la configuración de salida del flujo. La opción de actualización incremental solo está disponible cuando el flujo está configurado para usar este tipo de actualización.
        
        **Nota:** Tableau Prep Conductor ejecuta una actualización completa de todas las salidas, independientemente de la opción de ejecución que seleccione si no se encuentra ninguna salida existente. Las ejecuciones de flujo posteriores usarán el proceso de actualización incremental y recuperarán y procesarán solo las nuevas filas a menos que falten datos de configuración de actualización incremental o se quite la salida actual.
        
        ![Nuevo menú de tarea con Actualización completa seleccionada en el menú desplegable Tipo de actualización. ](/tableau/current/es-es/server-linux/es-es/Img/prep_incremental_server_task.png)
5. (opcional) Si es el propietario del flujo, seleccione Enviar correo electrónico cuando haya terminado para notificar a los usuarios cuando el flujo tenga éxito. Para obtener más información sobre cómo enviar notificaciones por correo electrónico sobre ejecuciones de flujo, consulte [Notifique a los usuarios sobre ejecuciones de flujo exitosas](https://help.tableau.com/current/server-linux/es-es/prep_conductor_subscribe_to_flow.htm).
6. (versión 2021.4 y posteriores) Si sus flujos incluyen parámetros, indique cualquier valor de parámetro obligatorio u opcional. Debe especificar los valores necesarios para que se ejecute el flujo.
    
    ![El cuadro de diálogo Nueva tarea está abierto y se están seleccionando los parámetros obligatorios.](/tableau/current/es-es/server-linux/es-es/Img/prep_parameters_schedule_task.png)
7. Haga clic en **Crear tarea** para crear la tarea programada.

## Programar tareas vinculadas

_Compatible con Tableau Server y Tableau Cloud versión 2021.3.0 y posteriores._

**Nota**: a partir de la versión 2022.1, la funcionalidad de tareas vinculadas está habilitada de forma predeterminada. Los administradores del servidor y del sitio pueden desactivar esta funcionalidad en la página Configuración y en los programas de flujo en el cuadro de diálogo Programas. En versiones anteriores, los administradores del servidor primero deben habilitar esta funcionalidad para usarla y administrarla. Para obtener más información, consulte el [Paso 2: Configurar las opciones de flujo de Tableau Server](https://help.tableau.com/current/server-linux/es-es/prep_conductor_configure_server_site_settings.htm) y el [Paso 3: Crear programas para tareas de flujo](https://help.tableau.com/current/server-linux/es-es/prep_conductor_create_schedule_definitions.htm).

Utilice la opción Tareas vinculadas para programar hasta 50 flujos para que se ejecuten secuencialmente, uno tras otro. Configure fácilmente su lista de flujo seleccionando su programa y, después, seleccione los flujos descendentes para que se ejecuten en el orden que elija.

Los flujos se ejecutan en el orden especificado en la lista. Utilice el menú para mover los flujos en su lista o agregar nuevos flujos ascendentes o descendentes a la lista en cualquier momento.

Seleccione las salidas que desea incluir en la ejecución del flujo y configure los ajustes para indicarle a Tableau qué hacer con los flujos restantes en la programación cuando falla la ejecución del flujo anterior.

![La pestaña Tareas vinculadas para programar y automatizar ejecuciones de flujo de Tableau Prep.](/tableau/current/es-es/server-linux/es-es/Img/prep_linked_tasks2.png)

1. Aplique una de las siguientes opciones:
    - (versión 2022.1 y posteriores) En la página Explorar, en la vista Lista, en el menú Acciones, seleccione Flujo de programa > Tarea vinculada. Si selecciona varios flujos en la lista, también puede usar el menú superior Acciones.
        
        ![Programar un flujo para una sola tarea en la pestaña Explorar.](/tableau/current/es-es/server-linux/es-es/Img/prep_schedule_tasks_explore.jpg)
    - En la página Descripción general del flujo, en la pestaña **Tareas programadas**, haga clic en **Nueva tarea** y seleccione la pestaña Tarea vinculada, o haga clic en el menú desplegable y seleccione Tarea vinculada.
        
        ![Programar un flujo para una sola tarea en la pestaña Tareas programadas.](/tableau/current/es-es/server-linux/es-es/Img/prep_schedule_tasks_overview.jpg)
        
        Si el paso de salida no está asignado a una tarea, también puede crear una nueva tarea desde la página Descripción general. En esa página, en el campo Programas, haga clic en Crear nueva tarea.
2. En el cuadro de diálogo **Nueva tarea** de la pestaña Tareas vinculadas, seleccione un programa de la lista desplegable. Solo se muestran los horarios que están habilitados para tareas vinculadas.
    
    ![Una lista de posibles programas para tareas.](/tableau/current/es-es/server-linux/es-es/Img/prep_linked_tasks_schedule.png)
3. Haga clic en el menú desplegable Seleccionar pasos de salida para elegir las salidas de flujo que se ejecutarán. De forma predeterminada, se incluyen todas las salidas de flujo. Para seleccionar salidas específicas, desactive la casilla de verificación Incluir todos los pasos de salida actuales y futuros para este flujo.
    
    El flujo en el que se inicia la tarea se establece automáticamente como el primer flujo que se ejecutará, pero puede usar el menú para cambiar el orden de ejecución después de agregar otros flujos a su lista.
    
    ![La pestaña Tareas vinculadas que muestra cómo puede reordenar las ejecuciones de su flujo y configurar su tipo de actualización.](/tableau/current/es-es/server-linux/es-es/Img/prep_linked_tasks3.png)
4. Seleccione su tipo de actualización de las siguientes opciones:
    
    **Nota**: Si una entrada está configurada para utilizar la actualización incremental y está asociada a varias salidas, esas salidas deben ejecutarse juntas y deben usar el mismo tipo de actualización. De lo contrario, se producirá un error en el flujo.
    
    - Actualización completa (predeterminada): actualice todos los datos y cree o anexe datos a su tabla en función de la configuración de salida del flujo.
    - Actualización incremental: actualice solo las filas nuevas y cree o anexe datos a su tabla en función de la configuración de salida del flujo. La opción de actualización incremental solo está disponible cuando el flujo está configurado para usar este tipo de actualización. Para obtener más información, consulte [Actualizar datos de flujo mediante actualización incremental](https://help.tableau.com/current/prep/es-es/prep_incremental_refresh.htm).
        
        **Nota:** Tableau Prep Conductor ejecuta una actualización completa de todas las salidas, independientemente de la opción de ejecución que seleccione si no se encuentra ninguna salida existente. Las ejecuciones de flujo posteriores usarán el proceso de actualización incremental y recuperarán y procesarán solo las nuevas filas a menos que falten datos de configuración de actualización incremental o se quite la salida actual.
5. (opcional) Si es el propietario del flujo, seleccione Enviar correo electrónico cuando haya terminado para notificar a los usuarios cuando el flujo tenga éxito. Para obtener más información sobre cómo enviar notificaciones por correo electrónico sobre ejecuciones de flujo, consulte [Notifique a los usuarios sobre ejecuciones de flujo exitosas](https://help.tableau.com/current/server-linux/es-es/prep_conductor_subscribe_to_flow.htm).
6. Añadir una advertencia de calidad de los datos. Puede activar o desactivar la supervisión de la ejecución de flujo en el nivel de flujo para generar una advertencia de calidad de los datos que se muestre en el flujo si falla la ejecución del flujo. Para obtener más información sobre cómo activar las advertencias de calidad de los datos, consulte [Activar una advertencia de calidad de supervisión](https://help.tableau.com/current/online/es-es/dm_dqw.htm?source=productlink#how-to-turn-on-a-monitoring-quality-warning).
    
    - En el menú Más acciones ![Icono del menú Más acciones.](/tableau/current/es-es/server-linux/es-es/Img/prep_moreoptions_icon.png "prep"), junto al nombre del flujo, seleccione Etiquetas de datos > Supervisión de ejecución de flujo.
    - En el cuadro de diálogo Supervisión de ejecución de flujo, active o desactive la supervisión de ejecución de flujo y, opcionalmente, escriba un mensaje de advertencia para que los usuarios de los datos estén al tanto de los problemas. El mensaje permanece hasta que el flujo se ejecuta correctamente.
    
    ![Menú para configurar una advertencia de calidad de los datos](/tableau/current/es-es/server-linux/es-es/Img/prep_linked_tasks_dqw_menu.png)
    
    ![Cuadro de diálogo de supervisión de la ejecución de flujos.](/tableau/current/es-es/server-linux/es-es/Img/prep_linked_tasks_dqw_flow_run_monitoring_page.png)
7. Configure las opciones de error de flujo restantes:
    - Detener las tareas restantes : Seleccione esta opción para evitar que las tareas posteriores de la lista se pongan en cola para ejecutarse.
    - Enviarme un correo electrónico : Las notificaciones por correo electrónico se envían automáticamente al propietario del flujo y al creador de la tarea cuando el flujo falla, se suspende o se cancela.
8. (versión 2021.4 y posteriores) Si sus flujos incluyen parámetros, indique cualquier valor de parámetro obligatorio u opcional. Debe especificar los valores necesarios para que se ejecute el flujo.
    
    ![El cuadro de diálogo "Nueva tarea" con la pestaña "Tarea vinculada" seleccionada. La opción "Parámetro requerido" está abierta.](/tableau/current/es-es/server-linux/es-es/Img/prep_parameters_linked_tasks.png)
9. Haga clic en el menú desplegable de la segunda tarea para agregar su próximo flujo. Los flujos que utilizan los resultados del flujo anterior se muestran automáticamente; de lo contrario, haga clic en Ver todos los flujos para ver los flujos disponibles.
    
    Seleccione uno o más flujos y haga clic en Añadir o en Añadir siguiente tarea para añadir más tareas de ejecución de flujo a su lista.
    
    ![La pestaña Tareas vinculadas que muestra cómo puede agregar más flujos a las tareas vinculadas.](/tableau/current/es-es/server-linux/es-es/Img/prep_linked_tasks4.png)
    
    Si no tiene permiso para ejecutar el flujo, debe comunicarse con el propietario del flujo para otorgar permisos antes de añadir el flujo a su lista.
    
    ![Una ventana de creación de tareas vinculadas con un mensaje de error que indica que se necesita permiso del propietario del flujo para ejecutar el flujo seleccionado.](/tableau/current/es-es/server-linux/es-es/Img/prep_linked_tasks_no_permission.png)
10. Repita los pasos 3 a 5 para configurar sus opciones de ejecución de flujo.
    
    **Nota**: en la versión 2021.4 y anteriores, haga clic en el icono Editar![Icono de lápiz que representa la función Editar.](/tableau/current/es-es/server-linux/es-es/Img/prep_linked_tasks_edit_icon.png) junto a su nuevo flujo para expandir el panel Opciones.
11. (Opcional) Haga clic en el menú desplegable junto a cualquier tarea numerada para abrir el menú y cambiar el orden de sus tareas de flujo o insertar nuevas tareas entre las tareas existentes.
    
    ![Un menú desplegable con opciones para reordenar sus tareas.](/tableau/current/es-es/server-linux/es-es/Img/prep_linked_tasks_move_menu.png)
12. Haga clic en **Crear tareas** para crear las tareas programadas.

### ¿Quién puede hacer esto?

- El administrador de servidor puede hacerlo en todos los sitios del servidor. El administrador de sitio puede hacerlo en los sitios a los que tiene acceso si la configuración de sitio que permite a los usuarios publicar y programar tareas está habilitada.
- En el caso de las tareas vinculadas, el administrador del servidor puede hacer esto en todos los sitios donde está habilitada la configuración del servidor para permitir a los usuarios programar tareas vinculadas. El administrador de sitio puede hacerlo en los sitios a los que tiene acceso si la configuración de sitio que permite a los usuarios programar tareas vinculadas está habilitada.
- Los propietarios de flujos y los jefes de proyecto con el rol en el sitio Creator pueden crear tareas de flujo para sus flujos y proyectos, respectivamente.

Los administradores del sitio, los propietarios de flujos y los jefes de proyecto pueden crear tareas de flujo para sus flujos y proyectos, respectivamente. Solo el rol en el sitio Creator o superior pueden crear o editar una tarea de flujo.

Para obtener más información, consulte [Establecer los roles de sitio de los usuarios](https://help.tableau.com/current/online/es-es/users_site_roles.htm) y [Propiedad y permisos del contenido](https://help.tableau.com/current/online/es-es/permissions.htm)