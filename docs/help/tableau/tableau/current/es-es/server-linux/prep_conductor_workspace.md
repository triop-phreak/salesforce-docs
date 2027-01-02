---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14e7d11dd1af3a8126c9a09087396be26e6c11d9d6c4591523cab05b9369d6ad
title: Acerca del espacio de trabajo del flujo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/prep_conductor_workspace.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/prep_conductor_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 282b13ccede62a7b50ec0b4fcc8e6af2da5e4f61b7d4dbebd41c79d2b252bbfd
description: Understand the flow workspace pages for managing flows on the web.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Acerca del espacio de trabajo del flujo

Después de publicar el flujo, puede programar tareas o tareas vinculadas (versión 2021.3 y posteriores) en Tableau Server para ejecutar automáticamente los flujos de forma regular y mantener así actualizados los datos de salida. También puede ejecutar sus flujos de forma manual en cualquier momento (sin necesidad de Data Management).

Tableau Prep Conductor aprovecha gran parte de la misma funcionalidad para administrar flujos que puede ver al administrar libros de trabajo o fuentes de datos de Tableau Desktop en Tableau Server. Por ejemplo, al igual que las actualizaciones de extracción, las tareas de flujo programadas y las ejecuciones de flujo bajo demanda se ponen en cola como tareas en segundo plano. Pero cuando se trata de trabajar con flujos, existen algunas diferencias.

## Página Descripción general del flujo

La página Descripción general del flujo es la página de inicio principal donde puede ver datos sobre el flujo y el programa, así como supervisar y mantener el flujo. Si no cuenta con Data Management, tendrá diferentes opciones.

Abra la página Descripción general del flujo haciendo clic en un flujo de su lista. Puede navegar allí desde Contenido > Explorar > Todos los flujos o abriendo el proyecto que contiene sus flujos.

![La página Descripción general del flujo de Tableau Prep.](/tableau/current/es-es/server-linux/es-es/Img/prep_parameters_flow_overview.png)

1. El encabezado indica el nombre del flujo, el propietario del flujo y la fecha en que se modificó por última vez. A partir de la versión 2020.4, haga clic en Editar para editar los flujos existentes.
    
    Agregue un flujo a sus favoritos, o desde el menú Más acciones (![La opción de menú Más opciones representada por 3 puntos.](/tableau/current/es-es/server-linux/es-es/Img/prep_server_rmoremenu.png)), donde también puede editar, ejecutar, descargar el flujo, establecer permisos, cambiar el propietario del flujo, restaurar versiones anteriores del flujo y más.
2. Vea y edite la descripción del flujo y establezca categorías para ayudar a otros a encontrar los flujos que están buscando.
3. Vea los pasos de salida para un flujo junto con los parámetros aplicados al flujo (versión 2021.4 y posteriores), el estado de la última actualización, cualquier programa al que esté asignada la salida y cualquier error de la última ejecución del flujo. También puede hacer clic en Ejecutar (![El botón Ejecutar flujo se muestra como una flecha que apunta hacia la derecha dentro de un círculo.](/tableau/current/es-es/server-linux/es-es/Img/prep_server_run_button.png)) para ejecutar todos los pasos de salida o pasos de salida individuales bajo demanda.
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">Parámetros</span></td><td><p>Si el flujo incluye parámetros de usuario, el valor del parámetro se ejecutó por última vez en el flujo que se muestra y puede ver todas las salidas generadas en la columna <span class="uicontrol">Salida</span>. Cuando se ejecute el flujo, se le pedirá que especifique los valores del parámetro.</p><p>Los parámetros del sistema (versión 2023.2 y posteriores) se generan automáticamente en tiempo de ejecución del flujo y el tipo de parámetro del sistema se muestra en la columna <span class="uicontrol">Parámetros</span>. Para ver el último valor de parámetro del sistema aplicado al flujo, edite el flujo.</p><p>Para obtener más información sobre el uso de parámetros en flujos, , consulte <a href="https://help.tableau.com/current/prep/es-es/prep_parameters.htm" target="_blank">Crear y usar parámetros en flujos</a> en la ayuda de Tableau Prep.</p></td></tr><tr><td><span class="uicontrol">Estado</span></td><td>Una vez que un flujo se ha ejecutado correctamente, las salidas que son fuentes de datos se convierten en enlaces en los que puede hacer clic para abrir la página <span class="uicontrol">Fuente de datos</span> y ver así más información sobre la fuente de datos o editar la conexión de entrada del flujo.</td></tr><tr><td><span class="uicontrol">Programa</span></td><td><p>En el campo <span class="uicontrol">Programa</span>, vea las tareas programadas a las que está asignado el paso de salida. Se puede asignar una salida de flujo a una o más tareas.</p><p>Si aún no se ha asignado un programa, haga clic en <span class="uicontrol">Crear nueva tarea</span> para agregar el paso de salida a un programa. Para ejecutar inmediatamente el flujo con lo que actualizar un paso de salida específico, haga clic en <span class="uicontrol">Ejecutar</span> (<img src="https://help.tableau.com/current/server-linux/es-es/Img/prep_server_run_button.png" alt="El botón Ejecutar flujo se muestra como una flecha que apunta hacia la derecha dentro de un círculo.">) en el lado izquierdo de la fila.</p></td></tr><tr><td><span class="uicontrol">Errores</span></td><td><p>Si el flujo tiene errores, la ejecución del flujo fallará. Los errores de conectividad se pueden resolver directamente navegando a la pestaña <span class="uicontrol">Conexiones</span> del flujo y editando las conexiones de entrada.</p><p>Para resolver cualquier otro error de flujo; edite el flujo y luego vuelva a publicarlo e intente ejecutar el flujo nuevamente. Si está utilizando una versión anterior de Tableau Prep Builder, en el menú <span class="uicontrol">Más acciones</span> (<img src="https://help.tableau.com/current/server-linux/es-es/Img/prep_server_rmoremenu.png" alt="La opción de menú Más opciones representada por 3 puntos.">), también puede descargar y abrir el flujo en Tableau Prep Builder, luego volver a publicarlo e intentar ejecutar el flujo nuevamente.</p></td></tr></tbody></table>
4. Vea una imagen del flujo.

### Página Descripción general del flujo sin Data Management

Si no ha instalado Data Management en el servidor, aún puede publicar flujos en Tableau Server, pero verá menos opciones para administrarlo.

![Conexiones de Tableau Prep.](/tableau/current/es-es/server-linux/es-es/Img/prep_webauth_no_dm_addon.png)

## Página Conexiones del flujo

Vea las ubicaciones de entrada y salida de un flujo, tipos de conexión, configuraciones de autenticación, pasos de entrada y salida y cualquier error de conectividad. Puede establecer la configuración de autenticación al publicar un flujo. Para obtener más información, consulte [Publicar un flujo](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm).

Para los tipos de entrada de la base de datos, haga clic en el menú Más acciones (![La opción de menú Más opciones representada por 3 puntos.](/tableau/current/es-es/server-linux/es-es/Img/prep_server_rmoremenu.png)) en una conexión de entrada para editar la conexión y cambiar el nombre del servidor, el puerto, el nombre de usuario y la contraseña.

![Una tabla de tipos de conexión y sus fuentes en Tableau Prep.](/tableau/current/es-es/server-linux/es-es/Img/prep_serverconnections.png)

## Página Tareas programadas del flujo (se requiere Data Management)

Vea los programas a los que está asignado el flujo, las salidas que se incluyen en esos programas y los parámetros aplicados al flujo (versión 2021.4 y posteriores). Como administrador, puede hacer clic en el enlace del programa para abrir la página Programas y ver una lista de los flujos asignados a ese programa. Para obtener más información sobre cómo asignar flujos a un programa, consulte Programar tareas de flujos en la ayuda de [Tableau Cloud](https://help.tableau.com/current/online/es-es/prep_conductor_online_schedule_flow_task.htm) o [Tableau Server](https://help.tableau.com/current/server/es-es/prep_conductor_schedule_flow_task.htm).

Para ver los resultados en un programa o las tareas asignadas a una tarea vinculada (versión 2021.3 y posteriores), haga clic en los enlaces de la columna Tipo de programa.

También puede agregar nuevas tareas o administrar las existentes desde esta página. Para realizar una acción en una tarea existente, seleccione la casilla de verificación en una tarjeta de tarea y luego haga clic en el menú desplegable Acciones para ejecutar, editar o eliminar la tarea.

Si el flujo no se ejecuta después de un número configurado de intentos consecutivos, el flujo se suspende automáticamente.

Puede ver ese estado en la pestaña Descripción general y en esta pestaña. Puede reanudar las tareas suspendidas desde este menú.

Para obtener información sobre cómo establecer el umbral para las tareas de flujo suspendidas, consulte el [Paso 5: Configuraciones opcionales del servidor](https://help.tableau.com/current/server/es-es/prep_conductor_config_server_optional.htm). Para obtener más información sobre las tareas de flujo suspendidas, consulte [Ver y resolver errores](https://help.tableau.com/current/server-linux/es-es/prep_conductor_monitor_flow.htm#View_Errors).

**Nota**: La página Tareas programadas para flujos se rediseñó en la versión 2021.3. Puede ser diferente dependiendo de la versión del servidor.

![La página Flujo con la pestaña Tareas programadas seleccionada](/tableau/current/es-es/server-linux/es-es/Img/prep_parameters_scheduled_tasks.png)

## Página Programas

En la página Programas, puede ver los flujos asignados a un programa y los detalles sobre las ejecuciones del flujo. Si el programa incluye tareas vinculadas (versión 2021.3 y posteriores), se muestra el número de flujos incluidos en las tareas vinculadas.

Puede ejecutar el programa bajo demanda y ejecutar todos los flujos asignados. También puede seleccionar uno o más flujos, luego usar el menú Acciones para cambiar el programa o la prioridad del flujo, eliminar los flujos seleccionados del programa o reanudar los flujos suspendidos.

Para obtener información sobre cómo configurar un programa, consulte [Paso 3: Crear programas para tareas de flujo](https://help.tableau.com/current/server/es-es/prep_conductor_create_schedule_definitions.htm).

![Una tabla que muestra detalles del flujo, incluida la prioridad, el estado, la última ejecución, la próxima ejecución programada y los errores.](/tableau/current/es-es/server-linux/es-es/Img/prep_server_schedules_page.png)

## Historial de ejecución de flujo (se requiere Data Management)

Vea, busque y clasifique en una lista de ejecuciones históricas de un flujo. Esta página también incluye detalles sobre la ejecución de flujo, como el tipo de ejecución, los valores de los parámetros aplicados a los flujos incluidos en cada ejecución de flujo (versión 2021.4 y posteriores), la duración y el número de filas que se generaron.

Si la salida de flujo tiene un error, coloque el cursor sobre el error para ver los mensajes. Si corresponde, haga clic en el enlace Ir a conexiones en el mensaje de error para navegar a la página Conexiones y corregir los errores de conectividad. También puede editar el flujo directamente para corregir cualquier error, o hacer clic en Descargar el flujo para descargar y corregir errores de flujo en Tableau Prep Builder, luego volver a publicar el flujo para continuar administrándolo con Tableau Prep Conductor.

**Nota**: El historial de ejecución de un flujo se conservará a menos que se elimine el flujo.

![Se selecciona la pestaña Historial de ejecución y la columna Errores muestra un mensaje sobre los errores.](/tableau/current/es-es/server-linux/es-es/Img/prep_parameters_run_history.png)

## Historial de revisiones de flujo

Si necesita revertir un flujo a una versión anterior, desde el menú Más acciones (![La opción de menú Más opciones representada por 3 puntos.](/tableau/current/es-es/server-linux/es-es/Img/prep_server_rmoremenu.png)) del flujo, seleccione Historial de revisiones. En el cuadro de diálogo Historial de revisiones, seleccione la versión de flujo de la lista a la que desea volver.

![Una tabla del historial de revisiones con la opción de restaurar una revisión.](/tableau/current/es-es/server-linux/es-es/Img/prep_server_revisionhistory.png)

## ¿Quién puede hacer esto?

Los administradores de servidor pueden activar las Data Management claves de licencia.

Los administradores del servidor pueden habilitar Tableau Prep Conductor.

Los usuarios con licencia Creator pueden crear, editar y ejecutar flujos manualmente. Si se ha instalado Data Management, los usuarios con licencia Creator pueden ejecutar flujos según un programa.