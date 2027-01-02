---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8ec2b3f804f9efa6a1468ccd58c1bd73ffcb13a80ac97a8a91a8528d337a7e6
title: Supervisar el estado y el rendimiento de flujos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/prep_conductor_monitor_flow.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/prep_conductor_monitor_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0339ed03032a4644981e4787d5ec9f323ed5348b575c6597939d3a77d752428e
description: Monitor flow health and performance and resolve errors after publishing.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Supervisar el estado y el rendimiento de flujos

Después de publicar flujos de Tableau Prep y programarlos para que se ejecuten periódicamente, es conveniente saber si se están ejecutando del modo esperado para resolver cualquier problema en cuanto se produzca. También es adecuado supervisar, solucionar problemas y comprender el rendimiento de los flujos.

¿Necesita ayuda para solucionar los problemas de su flujo? Consulte [Solucionar problemas de Tableau Prep Builder](https://help.tableau.com/current/prep/es-es/prep_troubleshoot.htm).

Este tema describe los diversos métodos que proporciona Tableau Server para ayudar a supervisar los flujos de Tableau Prep y solucionar sus problemas.

## Detectar problemas en cuanto se producen y resolverlos

Puede configurar Tableau Server para que envíe notificaciones por correo electrónico cuando se produzcan errores en los flujos, o bien puede buscar y revisar errores en el menú Alertas de Tableau Server o en las páginas de los flujos que le interesan. Este tipo de supervisión permite detectar problemas en cuanto se producen.

### Obtener notificaciones cuando se produzca un error en un flujo:

Puede configurar Tableau Server para enviar notificaciones sobre errores en un flujo por correo electrónico, en el sitio de Tableau o en Slack. Si desea configurar las notificaciones para Tableau Server y sus sitios, siga las instrucciones de [Paso 2: Configurar las opciones de flujo de Tableau Server](https://help.tableau.com/current/server-linux/es-es/prep_conductor_configure_server_site_settings.htm#Step_3:_Configure_Server_event_notification_for_flow_failures).

### Ver y resolver errores

**Nota:** a partir de la versión 2020.4.1, puede crear y editar flujos directamente en Tableau Server y Tableau Cloud. El contenido de esta sección se aplica a todas las plataformas, a menos que se indique específicamente lo contrario. Para obtener más información acerca de la creación de flujos en la web, consulte [Tableau Prep en la web](https://help.tableau.com/current/server-linux/es-es/prep_web_auth.htm).

Se pueden producir los siguientes errores al ejecutar un flujo:

- **Errores de conexión:** los errores de conexión generalmente ocurren cuando Tableau Server no puede conectarse a una o más entradas de datos o no puede establecer una conexión en uno o más pasos de salida.
    
    - En el caso de errores de conexión de entrada, use la opción Editar conexiones de la pestaña Conexiones para realizar cambios en los detalles de conexión y, a continuación, vuelva a ejecutar el flujo.
    - Para los errores de conexión de salida, compruebe la ubicación de salida para los pasos de salida del flujo. Si la salida del flujo va a un recurso compartido de la red, asegúrese de que los pasos de salida apuntan a una ubicación segura de la lista. Después de realizar cualquier cambio, vuelva a publicar el flujo e intente ejecutarlo de nuevo.
        
        **Nota:** para corregir errores de conexión de salida para los flujos que generan su salida a un archivo o recurso compartido de red, descargue el flujo en Tableau Prep Builder y, a continuación, vuelva a publicar el flujo en el servidor. Los flujos que generan su salida a una fuente de datos o base de datos publicadas se pueden editar directamente en la web.
- **Errores en el flujo:** si hay errores en uno o más pasos del flujo, verá un mensaje de error. Puede editar el flujo directamente en la web y volver a publicarlo. También puede descargar el flujo en Tableau Prep Builder, resolver los errores, volver a publicar el flujo en el servidor y ejecutarlo de nuevo.
- **Tareas de flujo suspendidas:** cuando una tarea de flujo programada no se ejecuta después del número de intentos configurados, se suspende. De forma predeterminada, una tarea de flujo se suspende después de 5 fallos consecutivos.
    
    Un flujo puede tener varias tareas programadas asignadas, pero solo se suspenden las tareas fallidas. Las demás tareas de flujo se seguirán ejecutando a menos que presenten errores. Para resolver una tarea suspendida, revise y resuelva los errores y, a continuación, ejecute el flujo o deje que el flujo se ejecute automáticamente según el programa asignado.
    
    **Nota:** Los administradores del servidor pueden configurar el número de intentos antes de que se suspenda una ejecución de flujo mediante la opción de tsm configuration set. Para obtener más información, consulte [Paso 5: Configuraciones opcionales del servidor](https://help.tableau.com/current/server-linux/es-es/prep_conductor_config_server_optional.htm#Step_7_AutoSuspension).

Puede ver los errores en las páginas siguientes:

#### Página Descripción general del flujo

En esta página puede ver el estado de la ejecución del flujo más reciente y los posibles errores. Sitúe el cursor sobre el texto del error para revisar los detalles del error. Si se suspende una tarea programada, aparece un icono de advertencia junto al programa. Sitúe el cursor sobre el icono para ver el estado.

Después de resolver el fallo que provocó que se produjera un error en el flujo o que la tarea se suspendiera, puede ejecutar el flujo manualmente o dejar que este se ejecute en función del programa asignado. Para tareas de flujo suspendido, haga clic en el vínculo Ir a tarea programada en la descripción emergente para que la tarea suspendida navegue hasta la página Tareas programadas y haga clic en el botón Reanudar tareas programadas para reanudar las tareas suspendidas.

![Un flujo de proceso para un conjunto de datos titulado "Tableau Prep Crane" muestra un mensaje de error: "Error en la actualización incremental en el paso 'Salida'".](/tableau/current/es-es/server-linux/es-es/Img/prep_server_overview_error.png)

#### Página Conexiones

La página **Conexiones** muestra el estado más reciente y cualquier error de conectividad relacionado. Si desea corregir errores de entrada, haga clic en el menú Más acciones![La opción de menú Más opciones representada por 3 puntos.](/tableau/current/es-es/server-linux/es-es/Img/prep_server_rmoremenu.png) de una conexión de entrada para editar la conexión y cambiar el nombre del servidor, el puerto, el nombre de usuario y la contraseña.

Si desea corregir errores de conexión de salida, edite el flujo directamente o descargue el flujo en Tableau Prep Builder, corrija la ruta de archivo y vuelva a publicar el flujo para seguir ejecutándolo.

![Detalles de conexión con un mensaje de error que indica "Nombre de usuario o contraseña incorrectos".](/tableau/current/es-es/server-linux/es-es/Img/prep_server_connections_error.png)

#### Página Tareas programadas

**Nota:** es necesario Data Management para ver esta pestaña.

Vea las tareas programadas asignadas a un flujo. Si se suspende una tarea programada, desde esta página puede ver el estado de las tareas de flujo y reanudarlas manualmente. Antes de reanudar una tarea suspendida, resuelva los errores del flujo.

Los detalles de errores no se muestran en esta página, pero puede revisarlos en las páginas Descripción general o Historial de ejecución . También puede hacer clic en los enlaces de la columna Tipo de programa para ver los detalles de lo programado y editar las tareas.

Una tarea programada suspendida se reanuda automáticamente cuando se vuelva a publicar el flujo, si se modifica una conexión del flujo o si se ejecutan manualmente las tareas de flujo. Para reanudar manualmente las tareas suspendidas, vaya a la página Tareas programadas y haga clic en Reanudar tareas programadas. De este modo se reanudan todas las tareas suspendidas del flujo.

Para reanudar tareas individuales, haga clic en el menú Más acciones![La opción de menú Más opciones representada por 3 puntos.](/tableau/current/es-es/server-linux/es-es/Img/prep_server_rmoremenu.png) de una tarea programada y seleccione Reanudar. También puede hacer clic en Ejecutar ahora para ejecutar inmediatamente todas las tareas del flujo.

![Una lista de tareas programadas para un flujo de datos con su estado.](/tableau/current/es-es/server-linux/es-es/Img/prep_linked_tasks_schedule_error.png)

#### Página Historial de ejecución

**Nota:** es necesario Data Management para ver esta pestaña.

La página Historial de ejecución muestra los detalles de todas las ejecuciones de flujo que se han completado o están en curso para cada salida. Puede ver cualquier detalle de error situando el cursor sobre los errores en la columna **Errores**. La columna duración muestra el tiempo de ejecución del flujo.

**Nota**: a partir de la versión 2020.2.1, el campo Tipo de ejecución muestra el tipo de actualización para la salida. En versiones anteriores, este campo mostraba si la salida se ejecutaba según una programación o bajo demanda. Para obtener más información sobre cómo configurar tipos de actualización de salida, consulte [Actualizar datos de flujo mediante actualización incremental](https://help.tableau.com/current/prep/es-es/prep_incremental_refresh.htm).

![Historial de ejecución de Tableau Prep.](/tableau/current/es-es/server-linux/es-es/Img/prep_server_runhistory.png)

#### Alertas

Cuando se produce un error en un flujo, el menú de alertas se rellena con los detalles del error y se ofrece la opción de volver a ejecutar el flujo o descargarlo para solucionar el problema.

**Nota**: Los propietarios del flujo, los administradores del servidor o del sitio pueden ver este menú.

![El cuadro de diálogo Alertas que muestra detalles del error y las opciones del menú de alertas para volver a ejecutar el flujo o descargarlo para solucionar problemas.](/tableau/current/es-es/server-linux/es-es/Img/prep_conductor_server_alerts.png)

### Estado del proceso de servidor de Tableau Prep Conductor

- Se puede acceder a la página de estado de Tableau Services Manager (TSM) desde TSM y pueden verla los administradores de TSM. Para ver esta página, debe poder iniciar sesión en TSM.
- La página de estado de Tableau Server se muestra en la interfaz de usuario web de Tableau Server y es accesible para los administradores de Tableau Server. Si sitúa el puntero del ratón sobre el indicador de estado de un proceso, se mostrará una descripción emergente con el nombre del nodo y el puerto donde se ejecuta el proceso. La página de estado de Tableau Server no muestra los procesos de TSM.
    
    ![La página Estado de Tableau Server que muestra el nombre del nodo y el puerto en el que se ejecuta el proceso de Tableau Prep Conductor.](/tableau/current/es-es/server-linux/es-es/Img/prep_conductor_process_status.png)
    
    Cuando Tableau Server funciona correctamente, Tableau Prep Conductor se mostrará como Activo u Ocupado:
    
    - **Active**: el proceso funciona del modo esperado.
    - **Busy**: el proceso está completando alguna tarea.
    - **Down**: el proceso está inactivo. Las implicaciones difieren en función del proceso de servidor.
    - **Status unavailable**: Tableau Server no puede determinar el estado de proceso.

### ¿Quién puede hacer esto?

- **Administradores de Tableau Server**:
    - Configurar notificaciones por correo electrónico a nivel de servidor
    - Configurar notificaciones por correo electrónico de un sitio
    - Ver errores
    - Reanudar tareas suspendidas
    - Ver alertas
    - Ver estados de los procesos
- **Administradores del sitio de Tableau**:
    - Configurar notificaciones por correo electrónico a nivel del sitio
    - Ver errores
    - Reanudar tareas suspendidas
    - Ver alertas
- **Propietarios de flujos, jefes de proyecto y cualquier usuario con permiso para ver el flujo**:
    - Ver errores
    - Reanudar tareas suspendidas
    - Ver alertas (propietarios de flujo)

## Otros artículos de esta sección