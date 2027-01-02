---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e3880394336e02d778ad0c541dca61d1e369caba6535076c4926b3c39e23a34
title: Capacidad establecida en el sitio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/cloud_manager_capacity_site.md
canonical_url: https://help.tableau.com/current/online/es-es/cloud_manager_capacity_site.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9f3702927ebd2668024e0029b000051738ac32171dcc1f298628891d6a9f4ad
description: Understand the fixed site-level capacity limits for storage, extracts, flows, and visualizations.
---
[Saltar al contenido principal](#main-content)

# Capacidad establecida en el sitio

Su sitio de Tableau se crea con límites de capacidad para optimizar el almacenamiento, la representación de la visualización y la capacidad de respuesta del sistema.

Este tema cubre las capacidades que se fijan a nivel de sitio.Las capacidades cubiertas no son exhaustivas de todos los límites del producto.Para conocer las capacidades a nivel de inquilino que se pueden asignar en los sitios del inquilino, consulte [Capacidad administrada en Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_capacity.htm).

## Capacidad establecida en el nivel de sitio

Los siguientes tipos de capacidades se fijan a nivel de sitio:

- [Almacenamiento](#storage)
- [Extracciones: uso diario, de tiempo de ejecución y de memoria](#extracts)
- [Suscripciones: tiempo de ejecución y tamaño del correo electrónico](#subscriptions)
- [Flujos: solicitudes de usuario, diarios, tiempo de ejecución y uso de memoria](#flows)
- [Visualizaciones: tiempo de espera, tasa de solicitudes y uso de memoria](#visualizations)
- [API adicionales y llamadas a la línea de comandos](#apis)

### Almacenamiento

Un sitio incluye capacidades de almacenamiento de sitio y contenido individual.

- **Almacenamiento del sitio:** cada sitio viene con 1 TB de capacidad de almacenamiento.Los libros de trabajo, las fuentes de datos publicadas y los flujos cuentan para esta capacidad de almacenamiento.
    
    **Notas:**
    
    - Los sitios con Enterprise Edition, Tableau+ Edition o el complemento Advanced Management obtienen 5 TB de almacenamiento en el sitio.
    - Las extracciones generadas por Tableau Bridge afectan a la capacidad de almacenamiento del sitio.Para obtener más información sobre qué tipos de capacidad se ven afectados por Tableau Bridge, consulte [Capacidad del sitio de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_site_capacity.htm).
- **Libro de trabajo individual, fuente de datos publicada y tamaño del flujo:** un libro de trabajo individual, una fuente de datos publicada (en tiempo real o extracción) o un flujo publicado en su sitio pueden tener un tamaño máximo de 25 GB.El contenido no debe superar ese tamaño para obtener un rendimiento óptimo y evitar otras restricciones, como el uso de consultas y los límites de tiempo de ejecución.
    
    **Notas:**
    
    - Si la fuente de datos de la extracción supera los 10 GB, recomendamos que utilice una conexión en tiempo real a la base de datos, que agregue los datos de la extracción para reducir su tamaño o que use extracciones incrementales.La reedición o actualización frecuente de grandes extracciones completas puede llevar mucho tiempo y, por lo general, indica que se deben usar estrategias más eficaces para la actualización de los datos.
    - Las extracciones generadas por Tableau Bridge están sujetas al límite de tamaño.Para obtener más información sobre qué tipos de capacidad se ven afectados por Tableau Bridge, consulte [Capacidad del sitio de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_site_capacity.htm)

### Extracciones: uso diario, de tiempo de ejecución y de memoria

Un sitio incluye una capacidad designada para la actualización de extracción, los trabajos diarios, el tiempo de ejecución y el uso de memoria.

**Nota:** Las actualizaciones de Tableau Bridge de extracciones insertadas y conexiones virtuales afectan la extracción diaria, el tiempo de ejecución y la capacidad de uso de memoria de un sitio.Para obtener más información sobre qué tipos de capacidad se ven afectados por Tableau Bridge, consulte [Capacidad del sitio de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_site_capacity.htm).

- **Trabajos diarios:** La capacidad de trabajos diarios es el número de horas compartidas que cada sitio puede pasar por licencia Creator al día para realizar todos los trabajos en el sitio.Un proceso de servidor, denominado procesador en segundo plano, inicia y realiza estos trabajos.Un sitio con más licencias de Creator obtiene más capacidad diaria total (procesador en segundo plano) para satisfacer las necesidades de una población de sitios más grande.
    
    Por ejemplo:
    
    | Si su sitio tiene... | multiplicado por el tiempo predeterminado | Capacidad de trabajos diarios |
    | --- | --- | --- |
    | 10 licencias de Creator | 8 horas | Hasta **80 horas/día** |
    | 50 licencias de Creator | 8 horas | Hasta **400 horas/día** |
    
    La capacidad de actualización diaria se restablece todos los días a las 24:00:00 UTC (hora universal coordinada).
    
    #### Acerca de las actualizaciones de extracción
    
    Los trabajos de actualización que cuentan para la capacidad diaria incluyen actualizaciones completas e incrementales y creación de extracciones, que se pueden iniciar mediante actualizaciones programadas, actualizaciones manuales y llamadas a la línea de comandos o a la API.
    
    **Notas:**
    
    - Siempre que a su sitio le quede tiempo en su capacidad de actualización diaria, se iniciará un trabajo de actualización.
    - Los administradores del sitio reciben notificaciones por correo electrónico cuando un sitio alcanza el 70 %, el 90 % y el 100 % de su capacidad de actualización diaria.
    - Si un sitio agota su capacidad de actualización diaria, se cancelan las actualizaciones de extracción futuras y se envían notificaciones por correo electrónico a los propietarios de contenido que les alertan de la cancelación de la actualización.
- **Tiempo de ejecución del trabajo:** Cada trabajo de actualización de las métricas tiene un tiempo de ejecución máximo de dos horas (120 minutos o 7200 segundos).Si un trabajos de actualización alcanza su tiempo de ejecución máximo, aparece un error de tiempo de espera.Para obtener más información sobre el error y las formas en que se pueden modificar extracciones para mantener los trabajos de actualización dentro de la capacidad de tiempo de ejecución, consulte [Límite de tiempo para actualizaciones de extracciones](https://help.tableau.com/current/online/es-es/schedule_add.htm#timeout).
- **Uso de memoria de actualización:** Un sitio tiene capacidad para usar no más de 20 GB de memoria para actualizar una extracción.La cantidad de memoria necesaria para actualizar las extracciones puede variar según el tamaño de la extracción y más factores.

#### Consejos para optimizar la capacidad de actualización de extracciones

Si tiene un entorno con exceso de extracciones, Tableau recomienda seguir algunas de las prácticas recomendadas para hacer el uso más eficiente de la capacidad de actualización de extracciones.

- **Dejar de actualizar las extracciones que no utilice**.Una de las mejores maneras de recuperar la capacidad de su sitio es detener las actualizaciones automáticas, ya sea a través de programas en Tableau Cloud o a través de scripts, de las extracciones que no use.Para obtener más información sobre cómo eliminar una programación de actualización, consulte [Administrar tareas](https://help.tableau.com/current/online/es-es/task.htm).
- **Reduzca la frecuencia de las actualizaciones**.Otro método para recuperar la capacidad de su sitio es reducir la frecuencia de las actualizaciones de extracciones.Por ejemplo, en lugar de actualizar una extracción cada hora, hágalo diariamente o solo durante las horas hábiles, cuando los datos actualizados sean más útiles.Para obtener más información sobre cómo cambiar una programación de actualización, consulte [Administrar tareas](https://help.tableau.com/current/online/es-es/task.htm).
- **Usar actualizaciones incrementales en lugar de actualizaciones completas**.Para reducir la cantidad de tiempo que tarda en actualizar una extracción, realice una actualización incremental de la extracción en lugar de una actualización completa.Para obtener más información, consulte [Programar actualizaciones en Tableau Cloud](https://help.tableau.com/current/online/es-es/schedule_add.htm).
    
    **Nota:** Puede cambiar de una actualización completa a una incremental desde Tableau Cloud solo si la extracción se configuró para actualización incremental en Tableau Desktop antes de publicarse.Para obtener más información sobre las actualizaciones incrementales, consulte [Configurar una actualización incremental de extracciones](https://help.tableau.com/current/pro/desktop/es-es/extracting_refresh.htm#incremental) en la ayuda de Tableau.
- **Utilizar conexiones en tiempo real en lugar de conexiones de extracción**.Para vistas, dashboards y libros de trabajo cuyos datos deben actualizarse con frecuencia, configure la fuente de datos para que utilice una conexión en tiempo real en lugar de una conexión de extracción.
- **Optimizar los datos de la extracción**.Mejorar el rendimiento de una extracción también puede ayudar a reducir la cantidad de tiempo que tarda en actualizarse.Hay una serie de cambios que se pueden realizar en los datos de la extracción para ayudar a su rendimiento general, como la eliminación de campos no utilizados, el uso de filtros para eliminar filas no utilizadas y el cambio de intervalos de fechas.

### Suscripciones: tiempo de ejecución y tamaño del correo electrónico

Un sitio incluye una capacidad designada para el tiempo de ejecución de la suscripción y el tamaño del correo electrónico.

- **Tiempo de ejecución del trabajo:** Las suscripciones o la aceleración de vistas tienen un tiempo de ejecución máximo de 30 minutos (1800 segundos).
- **Tamaño del correo electrónico:** Un correo electrónico de suscripción puede tener un tamaño máximo de 2 MB.

### Flujos: solicitudes de usuario, diarios, tiempo de ejecución y uso de memoria

Un sitio incluye una capacidad designada para las solicitudes de los usuarios de flujo, el tiempo de ejecución y el uso de la memoria.

- **Tasa de solicitud de usuario:** Cada usuario puede tener un máximo de 4 sesiones de edición web de flujo activo a la vez.Si se abren más sesiones, se cerrará la sesión más antigua.
- **Trabajos diarios:** Los usuarios pueden ejecutar flujos durante un máximo de 24 horas por día por bloque de recursos.Cada bloque de recursos representa el número de trabajos de flujo simultáneos que se pueden ejecutar a la vez en el sitio.Se puede adquirir capacidad adicional para trabajos de flujo simultáneos.Para obtener más información, consulte [Bloques de recursos](https://help.tableau.com/current/online/es-es/to_resource_blocks.htm).Para obtener más información sobre cómo se mide la capacidad de flujo, consulte [Concurrencia de flujos](https://help.tableau.com/current/online/es-es/cloud_manager_capacity.htm#flows).
- **Tiempo de ejecución del trabajo**: además de la asignación diaria del sitio, el tiempo de ejecución de cualquier trabajo de flujo individual tiene un límite máximo de 6 horas.Si la ejecución de un flujo individual supera este umbral de 6 horas, el trabajo expirará automáticamente y generará un error.
- **Uso de memoria de flujo:** Un sitio tiene capacidad para usar no más de 19,5 GB de memoria para un trabajo de flujo.

### Visualizaciones: tiempo de espera, tasa de solicitudes y uso de memoria

Cada sitio viene con una capacidad designada para consultar visualizaciones individuales, también conocidas como vistas.Puede encontrar más información sobre cada tipo de capacidad a continuación.

- **Tiempo de inactividad:** si el usuario no ha interactuado ni editado una vista durante 120 minutos consecutivos, debe recargar (por ejemplo, actualizar la página o hacer clic enReconectar si aparece un banner) la vista o el borrador guardado para interactuar con ellos nuevamente.
- **Tasa de solicitud de usuario:** Cada usuario de un sitio tiene la capacidad de realizar hasta 600 solicitudes por hora para cargar y actualizar vistas.Cuando se alcanza esta capacidad, el usuario no puede interactuar, editar ni guardar la vista.Después de una hora, la vista se puede actualizar y se pueden cargar nuevas vistas.
    
    **Notas:**
    
    - Si el número acumulado de solicitudes de usuarios excede la tasa de solicitudes a nivel de sitio, los usuarios no podrán interactuar con las vistas, editarlas ni guardarlas.
    - Si bien la tasa de solicitud por usuario se aplica a todos los tipos de licencia, el modelo basado en la capacidad agrega una capacidad de tasa de solicitud para todo el inquilino que se puede configurar en Tableau Cloud Manager (TCM).Para obtener más información, consulte [Visualizaciones](https://help.tableau.com/current/online/es-es/cloud_manager_capacity.htm#visualizations).
- **Tamaño de uso de la memoria de consulta:** un sitio tiene capacidad para usar no más de 40 GB de memoria para consultar una vista que usa una fuente de datos de extracción.La cantidad de memoria necesaria para consultar una vista puede variar en función de la complejidad de las manipulaciones de datos que Tableau necesita realizar para generar las marcas en la vista.

Las vistas que superan estos tipos de capacidad se pueden cancelar para asegurar que haya suficientes recursos de sistema disponibles para que otras vistas del sitio puedan cargarse.

#### Consejos para optimizar la capacidad de visualización

Las vistas que superan la capacidad de visualización pueden indicar que las consultas que Tableau debe realizar para generar la vista quizá sean demasiado complejas.En tales casos, puede utilizar los siguientes consejos para optimizar las consultas y minimizar así el tiempo que se tarda en cargar las vistas en Tableau Cloud.La mayoría de los consejos requieren que edite la fuente de datos o el libro de trabajo y vuelva a publicarlo en Tableau Cloud para que los cambios surtan efecto.

Para obtener más consejos, consulte [Rendimiento de libros de trabajo](https://help.tableau.com/current/pro/desktop/es-es/performance_tips.htm) en la ayuda de Tableau.

- **Usar filtros de fuente de datos**: cuando añade un filtro a una fuente de datos, reduce la cantidad de datos que se deben generar en la vista.Reducir la cantidad de datos puede ayudar a minimizar los tiempos de carga de las vistas.Para obtener más información, consulte [Filtrar datos desde fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/filtering_datasource.htm) en la ayuda de Tableau.
- **Usar filtros de contexto**: al igual que los filtros de fuente de datos, los filtros de contexto reducen los datos en la fuente de datos pero a nivel de la hoja.Los filtros de contexto funcionan independientemente de otros filtros y pueden reducir significativamente la cantidad de datos que deben generarse en la vista.Reducir la cantidad de datos puede ayudar a minimizar los tiempos de carga de las vistas.Para obtener más información, consulte [Mejorar el rendimiento de las vistas con filtros de contexto](https://help.tableau.com/current/pro/desktop/es-es/filtering_context.htm) en la ayuda de Tableau.
- **Reducir los rangos de fechas**: por regla general, las fechas requieren más capacidades de computación que otros tipos de datos como los números y los valores booleanos.Si la vista contiene filtros de fecha, se pueden reducir los intervalos de fechas o el número de fechas que deben generarse para ayudar a minimizar los tiempos de carga de las vistas.
- **Reducir las marcas**: debido a que Tableau debe calcular las marcas para generar la vista, el número de marcas puede afectar a la rapidez con que se carga la vista.Hay varias maneras de reducir las marcas, incluido el uso de algunos de los filtros mencionados anteriormente o el uso de conjuntos de filtros, SQL personalizado para agregar datos, etc.Para más obtener más información, consulte [Reducir el número de marcas de la vista](https://help.tableau.com/current/pro/desktop/es-es/perf_visualization.htm#reduce-the-number-of-marks-on-the-view).

### API adicionales y llamadas a la línea de comandos

Un sitio incluye capacidad designada para llamadas a la línea de comandos y a la API.El recinto está dotado de capacidad para:

- **[Consultar trabajo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#query_job) y [cancelar trabajo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#cancel_job) (API de REST de Tableau) y biblioteca de cliente de [Tableau (Python):](https://tableau.github.io/server-client-python/docs/)** Un sitio permite 20 000 llamadas cada 24 horas.
- [Obtener usuarios en el sitio](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_users_and_groups.htm#get_users_on_site) **(API de REST de Tableau):** un sitio permite 5000 llamadas por minuto.
- [Eliminar usuario del sitio](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site) **(API de REST de Tableau):** un sitio permite 1600 llamadas por minuto.

**Nota:** Si el número de llamadas supera la línea de comandos o las llamadas API descritas anteriormente, verá uno de los siguientes errores: _Unknown 429_ or _ApiCallError: 429000: Too Many Requests – Too many requests for <job type> ‘api.rest.refresh\_extracts’.Please retry after 146 second(s)_.

## Capacidad de supervisión

Como administrador de sitio, hay algunas capacidades que puede usar para ayudarle a supervisar la capacidad de su sitio.

### Herramientas de administración

Hay varias herramientas de administración que le ayudan a supervisar la actividad de diferentes tipos en su sitio.Puede encontrar más información sobre el uso de la capacidad según las funciones que se enumeran a continuación.

- **Almacenamiento:** puede controlar la capacidad de almacenamiento de su sitio y comprobar qué libros de trabajo, fuentes de datos y flujos ocupan más espacio en su sitio utilizando el dashboard “Estadísticas de uso del espacio” de Información de administración.Seleccione Explorar > Información de administración > Conceptos básicos de Información de administración > Estadísticas de uso del espacio.
    
    Para obtener más información acerca de Información de administración, consulte [Utilizar Información de administración para crear vistas personalizadas](https://help.tableau.com/current/online/es-es/adminview_insights.htm).
- **Flujos:** puede supervisar el rendimiento de las ejecuciones de flujo.Seleccione Estado del sitio > Historial de rendimiento de flujo.En el dashboard, en Historial de flujos, haga clic en una marca para ver los detalles sobre el trabajo de flujos.
    
    Para obtener más información acerca de esta vista de administración, consulte [Vistas administrativas para flujos](https://help.tableau.com/current/online/es-es/prep_conductor_admin_views.htm).
- **Métricas:** puede supervisar los trabajos de las métricas de su sitio mediante la vista administrativa “Tareas de fondo que no son extracciones”.Seleccione Estado del sitio > Tareas en segundo plano para no extracciones y, a continuación, en la casilla de verificación Filtro de tareas, seleccione Actualizar todas las métricas de una vista.
    
    Para obtener más información acerca de esta vista de administración, consulte [Tareas de fondo para no extractos](https://help.tableau.com/current/online/es-es/adminview_backgrnd_nonextract.htm).

### Registros de actividad

Para sitios con el complemento Advanced Management, puede usar el Registro de actividad para capturar datos de eventos y realizar un seguimiento de acciones específicas, como tiempos de carga de vistas, que afectan su visualización y la capacidad de los trabajos.

Para obtener más información, consulte [Registro de actividad](https://help.tableau.com/current/online/es-es/activity_log_overview.htm).