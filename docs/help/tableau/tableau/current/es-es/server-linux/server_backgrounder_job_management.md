---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bdf1611f2ccb612370d775c9629e8f38c0dc485a0bd3a8a655aab21627d9331d
title: Gestionar trabajos del procesador en segundo plano en Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ab7dd9b03e36b137df1ee282cc1aa1d464a7f630672fdd228c46aaaafe87951
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Gestionar trabajos del procesador en segundo plano en Tableau Server

En Tableau Server, los usuarios pueden programar actualizaciones de extracción, suscripciones o flujos para que se ejecuten periódicamente.Estos elementos programados se denominan **tareas**.El proceso del procesador en segundo plano inicia instancias exclusivas de dichas tareas para ejecutarlas en el momento programado.Las instancias exclusivas de las tareas que se inician como resultado se denominan **trabajos**.También se crean trabajos para ejecuciones que se inician manualmente, al seleccionar **Ejecutar ahora** en la interfaz web, de forma programada a través de la API de REST o de los comandos tabcmd.

Por ejemplo, se crea una tarea de actualización de extracción para que se ejecute diariamente a las 9:00.Es una tarea de actualización de extracción y todos los días, a las 9:00, se creará un trabajo para que el procesador en segundo plano lo ejecute.Además de los trabajos generados por el usuario, el procesador en segundo plano también realiza, como apoyo a los flujos de trabajo generales de Tableau y en nombre del usuario, otra serie de trabajos del sistema, como la generación de miniaturas.

La ejecución de todos estos trabajos puede llevar al procesador en segundo plano a utilizar muchos recursos en distintos momentos del día.Mediante la función Gestión de trabajos, los administradores de servidor y de sitio pueden obtener más detalles sobre estos trabajos que tienen lugar en el servidor o el sitio, y tomar medidas para gestionar mejor el uso de los recursos del servidor.Los trabajos del sistema solo pueden verlos los administradores de servidor y de forma predeterminada no se muestran.

La configuración de **Ejecutar ahora** en la página **Configuración general** también le permite administrar sus recursos permitiendo o bloqueando a los usuarios para que no ejecuten trabajos manualmente.De forma predeterminada, esta opción está seleccionada para permitir a los usuarios ejecutar trabajos manualmente.Desactive la casilla de verificación para impedir que los usuarios ejecuten trabajos manualmente.Para obtener más información sobre la administración de los recursos del procesador en segundo plano, consulte [Proceso del procesador en segundo plano de Tableau Server](https://help.tableau.com/current/server-linux/es-es/server_process_backgrounder.htm).

Se puede acceder a la página Trabajos, que contiene información sobre estos, yendo al menú **Tareas existentes** del menú de navegación izquierdo.

**Nota:** La información sobre trabajos solo pueden verla los administradores del servidor y del sitio.

## Descripción general

Este tema describe cómo ver y comprender la información que se muestra en la página Trabajos.

En la parte superior de la página aparecen estadísticas de alto nivel para el número de trabajos **Fallidos**, **Completados** y **Cancelados** en las últimas 24 horas.Para los administradores de servidor, también se incluyen los trabajos del sistema.La aplicación de filtros no cambia estos valores.

![Casilla de verificación Mostrar trabajos del sistema en las opciones de filtro de trabajos.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_management.png)

Cada trabajo generado tiene un ID de trabajo, su estado, la prioridad, el tipo de tarea desde la que se generó el trabajo, el contenido asociado al trabajo y el tiempo de ejecución actual (si el trabajo está en curso) o el tiempo de espera en cola, actual y promedio (si está en cola), así como el de ejecución.

Seleccione un nombre en la columna **Contenido** para ir a la página de ese contenido.Si se ha eliminado el contenido, la columna **Contenido** no muestra ningún nombre ni enlace.Los trabajos que no están asociados al contenido, como los trabajos del sistema, muestran un guion (-).

Tableau registra los tiempos de ejecución y de espera históricos para calcular el tiempo de ejecución medio y el tiempo de espera medio.Tanto los tiempos de ejecución promedio como los tiempos de espera promedio se calculan como promedios ponderados utilizando la siguiente fórmula: ((tiempo de ejecución actual o promedio de tiempo de espera x 4) + tiempo de ejecución o tiempo de espera más reciente)/5.

Para obtener más información sobre un trabajo y su tarea, seleccione el ID del trabajo para abrir la página Detalles de la tarea.También puede usar el ID del trabajo para encontrar el trabajo en las vistas administrativas o para consultar la [base de datos de grupos de trabajo](https://tableau.github.io/tableau-data-dictionary/2019.4/data_dictionary.htm).

> [!IMPORTANT]
> 
> **Importante:** Los trabajos que creados 24 horas o más antes de una actualización a Tableau Server 2019.4 no tendrán datos de **Tiempo de espera medio**, **Tiempo de ejecución medio**, **Último tiempo de ejecución correcto**y **Creador de trabajos** en la página **Trabajos**.

### Detalles de la tarea

A partir de la versión 2026.3.0, la página **Detalles de la tarea** muestra información sobre la tarea de un trabajo y el historial de ejecuciones de los últimos 30 días.Úselo para confirmar que una tarea se está ejecutando como se esperaba.Si algo sale mal, puede averiguar por qué falló un trabajo y quién es el propietario del contenido, o detectar patrones como fallos repetidos o tiempos de cola más largos.

Puede abrir la página **Detalles de la tarea** desde la página Trabajos de dos maneras:

- Seleccione un ID de trabajo.
- Seleccione los puntos suspensivos junto al ID de trabajo y, a continuación, seleccione **Ver detalles**.

**Nota:** Si se ha eliminado el contenido asociado a un trabajo, al seleccionar el ID del trabajo se abre un cuadro de diálogo en lugar de la página Detalles de la tarea.

![Una página Detalles de la tarea que muestra la configuración de la tarea y una tabla con el historial de ejecución de trabajos.](/tableau/current/es-es/server-linux/es-es/Img/task_details.png)

En la parte superior de la página, puede ver información sobre la tarea:

- **Contenido**: el contenido asociado a la tarea.Seleccione el nombre para ir a la página del contenido.
- **Propietario del contenido**: el usuario que posee el contenido.
- **Proyecto**: el proyecto que contiene el contenido.
- **Sitio**: el sitio que contiene el contenido.
- **Última ejecución correcta**: la fecha y hora en que se ejecutó la tarea correctamente por última vez.
- **Fecha y hora de la próxima ejecución**: la fecha y hora en que está programada la próxima ejecución de la tarea.
- **Tiempo de ejecución promedio**: el tiempo promedio que tardan en ejecutarse los trabajos de la tarea, calculado como un promedio ponderado de sus trabajos recientes.
- **Tiempo medio de cola**: el tiempo medio que los trabajos de la tarea esperan en la cola antes de comenzar, calculado de la misma manera que el tiempo medio de ejecución.
- **Tipo de tarea**: el tipo de tarea, como una actualización de extracción, una suscripción o un flujo.
- **Programación**: frecuencia con la que se ejecuta la tarea, incluida la hora y la zona horaria.
- **Prioridad**: la prioridad de la tarea.Los números más bajos tienen mayor prioridad.
- **Creador de la tarea**: el usuario que creó la tarea.

La sección **Historial de ejecución de trabajos** enumera cada trabajo que la tarea generó en los últimos 30 días, con el trabajo más reciente primero.Desplácese hacia abajo para cargar trabajos más antiguos.Para cada trabajo, puede ver:

- **ID de trabajo**: el número de ID del trabajo.Úselo para encontrar el trabajo en las vistas administrativas.
- **LUID de trabajo**: el identificador único del trabajo.Úselo para hacer referencia al trabajo en la API de REST.
- **Estado**: el estado del trabajo, como Completado, Fallido o Cancelado.
- **Detalles**: mensajes sobre el trabajo.Por ejemplo, un trabajo de suscripción muestra cuántas vistas se enviaron correctamente.Otros mensajes incluyen un motivo de error, un mensaje de retraso o el motivo por el que se canceló el trabajo.
- **Programado el**: la fecha y hora en que se programó la ejecución del trabajo.
- **Iniciado el**: la fecha y hora en que comenzó a ejecutarse el trabajo.
- **Completado el**: fecha y hora en que finalizó el trabajo.
- **Tiempo de cola**: el tiempo que el trabajo esperó en la cola antes de comenzar.
- **Tiempo de ejecución**: el tiempo que tardó en ejecutarse el trabajo.

### Tipos de tareas

Hay varios tipos de tareas:

- Extracciones: incluye la creación de extracciones, las actualizaciones de extracciones incrementales y las actualizaciones de extracciones completas.Las extracciones se pueden ejecutar según un programa o manualmente con **Ejecutar ahora**.Para obtener más información sobre las actualizaciones de extracción, consulte [Inicio rápido: actualizar extracciones siguiendo un programa](https://help.tableau.com/current/server-linux/es-es/qs_refresh_extracts.htm).
- Suscripciones: incluye suscripciones para libros de trabajo y vistas.Las suscripciones se pueden ejecutar según un programa o cuando se actualizan los datos.Para obtener más información, consulte [Configurar un sitio para suscripciones](https://help.tableau.com/current/server-linux/es-es/subscribe.htm).
- Flujo: incluye flujos programados y ejecuciones de flujo manual.Consulte [Capacidad de tiempo de ejecución de los trabajos](https://help.tableau.com/current/online/es-es/to_site_capacity.htm) para obtener más información sobre el tiempo de ejecución máximo de los flujos y [Capacidad de trabajos simultáneos](https://help.tableau.com/current/online/es-es/to_site_capacity.htm) para familiarizarse con los límites de capacidad al ejecutar trabajos de flujo simultáneos.Programar un número de flujos superior al número de bloques de recursos de los que dispone puede generar un error.Consulte el artículo de la base de conocimientos [Trabajo de flujo pendiente](https://kb.tableau.com/articles/Issue/flow-job-pending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=es-es) para obtener más información.
- Cifrado: Incluye lo siguiente:
    
    - Extraer cifrado y descifrado
    - Cifrado y descifrado de flujos
    - Volver a introducir las extracciones y los flujos
- Sistema: incluye todos los trabajos del sistema que el procesador en segundo plano gestiona entre bastidores el soporte de Tableau Server.

### Filtros

Puede filtrar para ver solo ciertos trabajos.Se puede filtrar por Estado de trabajo, Tipo de tarea e Intervalo de tiempo.Para el filtro Intervalo de tiempo puede elegir entre la última y las últimas 24 horas, en incrementos de cuatro horas.La opción de filtrar por Trabajos del sistema está disponible si es administrador de servidor.

## Cancelación de trabajos

Los trabajos de actualización de extracciones, de suscripciones y de ejecución de flujos se pueden cancelar.Solo se puede cancelar un trabajo a la vez y no es posible seleccionar varios trabajos a la vez para su cancelación.

Al cancelar un trabajo, se envía un correo electrónico a los destinatarios seleccionados en el cuadro de diálogo **Cancelar trabajo** con la hora en que se canceló el trabajo, el contenido afectado y la hora en que se ejecutó el trabajo antes de cancelarse.Además, puede añadir sus notas personalizadas para que se incluyan en el correo electrónico.

Si no selecciona ningún destinatario, el trabajo se cancelará, pero no se enviará ningún correo electrónico.

Para cancelar un trabajo, seleccione los tres puntos junto al ID del trabajo y, a continuación, utilice el cuadro de diálogo para cancelarlo:

![Botón Cancelar.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_cancel.png)

![Cuadro de diálogo Cancelar trabajo con la casilla de verificación para enviar un correo electrónico a los administradores del sitio sobre trabajos cancelados resaltada.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_cancel_dialog.png)

## Estado

Lo trabajos pueden tener uno de siete tipos de estado posibles. Si sitúa el cursor sobre cada estado se mostrará información más relevante.

- **Completado**: este trabajo se muestra como **Completado con éxito** y en la descripción emergente que aparece cuando se sitúa el cursor sobre el estado puede verse la hora a la que se completó.
    
    ![Aparece una marca de verificación verde junto a la palabra "Completado".](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_completed.png)
    
    ![Un mensaje indica que un trabajo se completó exitosamente el 13 de junio de 2019 a las 10:23 a. m.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_completed_tootip.png)
- **En progreso**: este trabajo se muestra como **En progreso**.En la descripción emergente que aparece cuando se sitúa el cursor sobre el estado puede verse el tiempo que lleva en ejecución.
    
    ![Icono En progreso.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_inprogress.png)
    
    ![Una descripción emergente que muestra el tiempo de ejecución del trabajo en progreso.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_inprogress_tooltip.png)
- **En progreso**: este trabajo está **En progreso**, pero está **retrasado**.Tableau mantiene un registro de los tiempos de ejecución promedio para el mismo trabajo y, si el tiempo de ejecución actual es mayor que el promedio, considera que el trabajo lleva retraso.En la descripción emergente que aparece cuando se sitúa el cursor sobre el estado se muestra cuánto tiempo por encima del promedio lleva el trabajo en ejecución.
    
    ![Icono En progreso que indica un tiempo de ejecución del trabajo más largo que las ejecuciones anteriores.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_late.png)
    
    ![Una descripción emergente que muestra el tiempo de ejecución del trabajo en progreso que excede los tiempos de ejecución anteriores.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_late_tooltip.png)
- **Pendiente**: este trabajo está **pendiente** en este momento, a la espera de ejecutarse cuando haya capacidad disponible en el procesador en segundo plano.En la descripción emergente que aparece cuando se sitúa el cursor sobre el estado se indica cuánto tiempo lleva el trabajo en cola.
    
    ![Icono de Trabajo en cola.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_queued.png)
    
    ![Una descripción emergente que muestra el tiempo de cola en progreso.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_queued_tooltip.png)
- **Pendiente:** el flujo no se puede ejecutar porque el número de bloques de recursos es el inferior al número de flujos programados y el sitio ha alcanzado el límite de concurrencia.
    
    ![Icono de Trabajo en cola.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_queued.png)
    
    ![Una notificación que indica que un trabajo en cola no se puede ejecutar porque el sitio ha alcanzado su límite de concurrencia de actualizaciones de extracción.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_pending_flow.png)
- **Pendiente**: este trabajo está **pendiente** en ese momento, pero va **retrasado**.Tableau mantiene un registro de los tiempos de cola promedio para el mismo trabajo y, si el tiempo en cola actual es mayor que el promedio, considera que el trabajo lleva retraso.En la descripción emergente que aparece cuando se sitúa el cursor sobre el estado se muestra cuánto tiempo por encima del promedio lleva el trabajo en cola.
    
    ![Icono de trabajo en cola que indica un tiempo de cola más largo que las ejecuciones anteriores.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_queued_late.png)
    
    ![Una descripción emergente que muestra el tiempo de cola en progreso que excede los tiempos de cola anteriores.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_queued_late_toolip.png)
- **Cancelado**: este trabajo fue **cancelado** por un administrador de servidor o de sitio.En la descripción emergente que aparece cuando se sitúa el cursor sobre el estado se indica la hora a la que fue cancelado y cuánto tiempo llevaba en ejecución antes de la cancelación.
    
    ![Un signo de exclamación amarillo y la palabra "Cancelado".](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_canceled.png)
    
    ![Un mensaje indica que un trabajo fue cancelado el 11 de junio de 2019 a las 9:55 p. m. después de ejecutarse durante 29,5 minutos.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_canceled_tooltip.png)
- **Fallido**: este trabajo se muestra como **fallido**.En la descripción emergente que aparece cuando se sitúa el cursor sobre el estado se indica la hora en la que el proyecto falló, cuánto tiempo llevaba entonces en ejecución y cuál fue el motivo del fallo.
    
    ![Un signo de exclamación rojo junto a la palabra "Falló".](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_failed.png)
    
    ![El mensaje indica que un trabajo falló el 11 de junio de 2019 a las 4:23 a. m. después de ejecutarse durante 51,6 minutos debido a credenciales no válidas.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_failed_tooltip.png)
- **Suspendido:** este trabajo se muestra como **Fallido** con un icono de pausa.Si el trabajo falla 5 veces consecutivas, el trabajo se suspenderá.Las tareas suspendidas siguen estando disponibles, pero el procesador en segundo plano no creará trabajos para estas tareas hasta que el usuario las reanude.
    
    ![Icono de Trabajo suspendido.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_suspended.png)
    
    ![Una descripción emergente que explica que los trabajos no pueden ejecutarse para las tareas suspendidas.](/tableau/current/es-es/server-linux/es-es/Img/backgrounder_job_suspended_details.png)