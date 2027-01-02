---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3538fbc72c18295b76c2d5a06f24e0b8a9ab9f18f343c5734fa38391a5c13795
title: Programar actualizaciones en Tableau Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/schedule_add.md
canonical_url: https://help.tableau.com/current/online/es-es/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5746926a96810c14f3ee5a1e431bbe5311b4426599ac895788a4dd57c8d0d57e
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Programar actualizaciones en Tableau Cloud

Puede programar las tareas de actualización directamente en Tableau Cloud para obtener extracciones de datos hospedados en la nube.Se incluyen los extracciones de los siguientes tipos de datos:

- Salesforce.com o Google Analytics.
- Google BigQuery o Amazon Redshift, si no quiere usar una conexión en tiempo real.Para Redshift local, debe usar Tableau Bridge.
- Basada en SQL u otros datos hospedados en plataformas en la nube, como Amazon RDS, Microsoft Azure o Google Cloud Platform, si no quiere usar una conexión en tiempo real o si la conexión en tiempo real no es compatible con esa fuente de datos.
    
    Si quiere ver una lista de fuentes de datos admitidas, consulte [Permitir conexiones en tiempo real a datos hospedados en una plataforma en la nube](https://help.tableau.com/current/online/es-es/to_connect_live_sql.htm).

Los programas también están disponibles al crear la actualización de extracciones con Tableau Bridge.Para obtener más información, consulte [Configurar un programa de actualización de red privada](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm).

**Notas:**

- Para obtener información sobre la actualización de extracciones de Microsoft Excel, SQL Server u otros datos a los que Tableau Cloud no puede acceder directamente, consulte [Conectividad con Bridge](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm).
- Su sitio de Tableau Cloud tiene la capacidad de soportar todas las necesidades analíticas de sus usuarios.La capacidad de un sitio incluye la capacidad de almacenamiento y las tareas que deben realizarse en el sitio incluyen las extracciones.Para obtener más información, consulte [Capacidad de Tableau Cloud](https://help.tableau.com/current/online/es-es/to_site_capacity.htm).

## Crear una programación de actualización

¡Importante!

- La opción **Ejecutar ahora** ya no está disponible en el cuadro de diálogo **Crear una actualización de extracción**.La opción **Ejecutar ahora** aparece en el menú desplegable **Acciones**.
- No puede configurar tareas para que se ejecuten secuencialmente (en serie).En su lugar, es posible que desee escalonar la hora de inicio de las actualizaciones de extracciones, por lo que las tareas se ejecutan una tras otra.
- Si migra las tareas existentes a programas personalizados, tenga en cuenta que, a menos que cambie las horas de inicio de estas tareas, se ejecutarán en paralelo y es posible que esto no sea lo que desea hacer.
- Si programa más de una actualización de extracción para el mismo libro de trabajo o fuente de datos publicada, los trabajos se ejecutan en serie y uno espera a que finalice el anterior.

1. Cuando haya iniciado sesión en Tableau Cloud, seleccione Explorar en el panel de navegación izquierdo y, en función del tipo de contenido que desee actualizar, seleccione Todos los libros de trabajo o Todas las fuentes de datos en el menú desplegable.
2. Active la casilla de verificación del libro de trabajo o la fuente de datos que desee actualizar y, a continuación, seleccione **Acciones > Actualizar extracciones**.
3. En el cuadro de diálogo Actualizar extracciones, seleccione Programar una actualización y complete estos pasos:
    
    ![Un formulario para configurar una actualización de datos, con opciones para configurar la frecuencia, la hora y el día.](/tableau/current/es-es/online/es-es/Img/online-custom-extract-refresh-dialog.png)
    
    - **Tipo de actualización**: seleccione el tipo de actualización que desee.Se realiza una actualización completa de forma predeterminada.La actualización incremental solo está disponible si se configuró en Tableau Desktop o en la creación web en Tableau Cloud antes de publicar la extracción.Si selecciona uno o varios libros de trabajo o fuentes de datos configurados para realizar actualizaciones completas, la opción para seleccionar la actualización incremental estará deshabilitada.Para obtener más información, consulte [Actualización de extracciones en la Ayuda de Tableau](https://help.tableau.com/current/pro/desktop/es-es/extracting_refresh.htm).
    - **Frecuencia de actualización:** configure la frecuencia para que se ejecuten las actualizaciones de extracciones.Puede configurar la frecuencia de ejecución como horaria, diaria, semanal o mensual.Los intervalos de tiempo y día dependen de la frecuencia de repetición que seleccione como se describe a continuación:
        
        - **Horaria:** la frecuencia disponible es cada hora desde una hora específica hasta una hora determinada.Esto significa que la tarea se ejecutará cada hora durante el tiempo especificado.
        - **Diaria:** las frecuencias disponibles son cada dos, cuatro, seis, ocho o doce horas, o solo una vez al día.También puede elegir uno o más días de la semana, además de las horas de inicio y finalización.Esto significa que puede ejecutar una tarea en todos o algunos días de la semana a intervalos horarios específicos o una vez al día.
        - **Semanal:** la frecuencia disponible es de un día a la semana a una hora específica.Esto significa que puede ejecutar la tarea en cierto día de la semana, una vez a la semana a una hora determinada.
        - **Mensual:** se puede configurar de dos maneras diferentes:
            
            1. Puede seleccionar **Día** como el intervalo de frecuencia que le permite seleccionar fechas específicas del mes. Por ejemplo, puede seleccionar la tarea que se ejecutará en los días 2, 15 y 28 de cada mes a las 14:45.
            2. También puede elegir el primer, segundo, tercero, cuarto, quinto y el último día de la semana a una hora específica.Por ejemplo, puede elegir ejecutar la tarea cada segundo miércoles del mes a las 14:45.

## Actualizar un programa existente

Al realizar cambios en un programa existente, ya no elegirá entre una lista de programas existentes, sino que cambiará directamente la periodicidad en el programa.

## Límite de tiempo para actualizaciones de extracciones

Para garantizar que las tareas de actualización de larga ejecución no ocupen todos los recursos del sistema y no eviten las actualizaciones de otros extracciones en el sitio , Tableau Cloud impone un límite de tiempo, que también se conoce como límite de tiempo de espera, de 7200 segundos (120 minutos o dos horas) para las tareas de actualización.El límite de tiempo de espera es el tiempo de más largo permisible para que una sola extracción complete una actualización antes que se cancele.El límite de tiempo de espera no es configurable.

### Permanecer dentro del límite de tiempo de espera

A pesar de que el límite de tiempo de espera no es común, si está trabajando en un entorno con uso intenso de extracciones, hay algunas modificaciones que puede realizar a las extracciones para evitar llegar al límite de tiempo de espera.

- [Programar actualizaciones en Tableau Cloud](#hyper)
- [Configurar actualizaciones incrementales](#incremental)
- [Disminuir el tamaño de las extracciones](#size)
- [Usar un método alternativo para actualizar extracciones](#altmethod)
- [Programar actualizaciones en una hora diferente](#difftime)

#### Configurar actualizaciones incrementales

Considere configurar sus extracciones para que se actualicen de forma incremental en lugar de actualizarlas completamente cada vez que se realiza una tarea de actualización.

De forma predeterminada, las extracciones están configuradas para actualizarse de forma completa.A pesar de que una actualización completa le proporciona una copia exacta de los datos, puede llevar mucho tiempo en completarse.Para reducir el tiempo que lleva realizar la actualización de una extracción, considere configurar actualizaciones de forma incremental de sus extracciones en su lugar.Para obtener más información, consulte [Configurar una actualización incremental de extracción](https://help.tableau.com/current/pro/desktop/es-es/extracting_refresh.htm#incremental) en la ayuda de Tableau.

**Nota:** Debe configurar la actualización de forma incremental antes de publicar la extracción en Tableau Cloud.Después de la publicación, podrá seleccionar la opción Actualización incremental en el cuadro de diálogo Crear actualización de extracción.

#### Disminuir el tamaño de las extracciones

Puede ayudar a que las tareas de actualización se completen más rápido disminuyendo el tamaño de las extracciones.

Hay dos métodos comunes para disminuir el tamaño de las extracciones: ocultar todos los campos no utilizados y usar los filtros de la fuente de datos.

- **Ocultar todos los campos no utilizados:** los campos en los cuales oculta su fuente de datos se excluyen a la hora de crear la extracción.Para ocultar campos al crear la extracción, consulte [Crear una extracción](https://help.tableau.com/current/pro/desktop/es-es/extracting_data.htm#extract) en la ayuda de Tableau.
- **Agregar filtros de la fuente de datos:** puede reducir el número de filas en su extracción añadiendo un filtro de la fuente de datos.Para obtener más información, consulte [Filtrar datos desde fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/filtering_datasource.htm) en la ayuda de Tableau.

**Nota:** Debe ocultar todos los campos que no se utilicen o añadir filtros de fuente de datos antes de publicar la extracción en Tableau Cloud.

#### Usar un método alternativo para actualizar extracciones

De ser posible, considere actualizar las extracciones fuera de Tableau Cloud.

- **Tableau Desktop:** Puede actualizar de forma manual las extracciones publicadas de Tableau Desktop.Para obtener más información, consulte [Actualizar extracciones publicadas desde Tableau Desktop](https://help.tableau.com/current/online/es-es/to_refresh_desktop.htm).
- **Tableau Bridge:** En función de la fuente de datos, puede utilizar Tableau Bridge para configurar y actualizar las extracciones publicadas en un programa.Para obtener más información, consulte [Usar Bridge para mantener los datos actualizados](https://help.tableau.com/current/online/es-es/qs_refresh_local_data.htm).
- **Utilidad de línea de comando de extracción de datos de Tableau (obsoleta):** en función de la fuente de datos, puede utilizar la utilidad de línea de comando que viene con Tableau Desktop para actualizar de forma programada las extracciones publicadas.Para obtener más información, consulte [Automatizar tareas de actualización de extractos desde la línea de comando](https://help.tableau.com/current/online/es-es/to_refresh_extract_commandline.htm).
    
    **Obsoleta en octubre de 2022:** esta utilidad no está disponible en versiones posteriores.Para actualizar las fuentes de datos o datos de conexiones virtuales a las que Tableau Cloud no puede acceder directamente, use [Tableau Bridge](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm).Para iniciar trabajos de actualización usando un script, use tabcmd [refreshextracts](https://help.tableau.com/current/server/es-es/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename) o la API de REST [Ejecutar tarea de actualización de extracción](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#run_extract_refresh_task).

#### Programar actualizaciones en una hora diferente

Considere cambiar la hora en la cual se realizan las tareas de actualización.Para obtener más información, consulte [Administrar tareas](https://help.tableau.com/current/online/es-es/task.htm).

### Errores cuando las tareas de actualización alcanzan el límite de tiempo

Si una tarea de actualización alcanza el límite de tiempo de espera, es posible que usted u otros usuarios vean uno de los errores que se muestran a continuación.Si publicó la extracción o es el propietario de la extracción, es posible que vea uno de los siguientes errores en una notificación de correo electrónico.Si es un administrador de un sitio, es posible que vea uno de los siguientes errores en la vista administrativa acerca de [Tareas de fondo para extracciones](https://help.tableau.com/current/online/es-es/adminview_backgrnd.htm).

- _The query time resource limit (7200 seconds) was exceeded (Se ha superado el límite del recurso de hora de consulta \[7200 segundos\])._
- _com.tableau.nativeapi.dll.TableauCancelException: Operation cancelled (Operación cancelada)._
- _The query time resource limit (8100 seconds) was exceeded (Se ha superado el límite del recurso de hora de consulta \[8100 segundos\])._

Para ayudar a resolver y evitar estos errores en el futuro, consulte la sección anterior, [Permanecer dentro del límite de tiempo de espera](#timeout_avoid).