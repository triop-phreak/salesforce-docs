---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a34c04f354159dcb7c741a486891401b4d168907784b4a1c9170b4524a5c3426
title: Configurar un programa de actualización de red privada
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_sync_schedule.md
canonical_url: https://help.tableau.com/current/online/es-es/to_sync_schedule.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 460d2ad4f2d6fde0663d8ef5e39219cc84d2adc040170c730a9e80cbfed6f384
description: Set up a private network refresh schedule using Tableau Bridge.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Configurar un programa de actualización de red privada

En este tema se describe cómo un propietario de una fuente de datos de Tableau puede configurar y actualizar los programas de actualización para fuentes de datos que se conectan a los datos de redes privadas. Los programas de actualización de las fuentes de datos que se conectan a datos de redes privadas utilizan Tableau Bridge. Las tareas descritas en este tema suponen que Bridge se ha configurado y que lo está manteniendo el administrador del sitio. Se incluyen algunas excepciones.

Este tema no cubre la configuración de programas de actualización para conexiones virtuales. Para obtener más información sobre las conexiones virtuales, consulte [Actualizaciones de extracción programadas para una conexión virtual](https://help.tableau.com/current/online/es-es/dm_vconn_extract.htm).

**Notas:**

- Bridge admite mantener los datos actualizados para las fuentes de datos que se insertan en los libros de trabajo. Consulte [Using Embedded Data Sources](https://help.tableau.com/current/online/es-es/to_bridge_eds.htm).
- Para establecer y configurar programas de actualización para fuentes de datos privadas basados en la nube, consulte [Conectarse a los datos de la nube privada](https://help.tableau.com/current/online/es-es/to_bridge_vpc.htm).

## Programas de actualización de Bridge frente a programas de Bridge heredados

Con respecto a las fuentes de datos configuradas para usar conexiones de extracción, Bridge utiliza programas de actualización para mantener actualizados los datos.

Hay dos tipos de programas de actualización que puede configurar para que Bridge las use: 

- Programas de actualización de Bridge
- Programas de Bridge heredados: para permitir que los clientes tengan tiempo adicional para migrar de los programas heredados, la retirada de los programas de Bridge heredados se pospuso hasta la versión 2025.2. Hasta ese momento, Tableau seguirá admitiendo los programas heredados. Para obtener más información sobre cómo migrar a los programas de actualización de Bridge, consulte la sección a continuación. [Migrar desde programas de Bridge heredados a programas de actualización de Bridge](#migrate).  
    **Nota:** Los programas de Bridge heredados no admiten actualizaciones para conexiones virtuales.

El programa que utilice puede depender de un par de factores, incluidos la versión en la que se creó el programa original y el tipo de datos subyacentes a los que se conecte la fuente de datos. En resumen, los programas de actualización de Bridge están diseñados para dejar las tareas de administración de clientes en manos del administrador del sitio y le permiten realizar todas las tareas de administración de la fuente de datos directamente en Tableau Cloud.

#### Versión

A partir de Bridge 2021.4.3, las actualizaciones de extracciones para fuentes de datos publicadas basadas en archivos pueden usar programas de actualización de Bridge. Los programas de actualización de Bridge para fuentes de datos basadas en archivos requieren que el administrador del sitio configure y agregue al menos un cliente de Bridge 2021.4.3 (o posterior).

A partir de Bridge 2024.2.1, las actualizaciones de extracciones para fuentes de datos basadas en archivos pueden usar programas de actualización de Bridge. Los programas de actualización de Bridge para fuentes de datos insertadas basadas en archivos requieren que el administrador del sitio configure y agregue al menos un cliente de Bridge 2024.2.1 (o posterior) y que se añada a una agrupación con nombre.

De forma predeterminada, los programas creados para fuentes de datos basados en archivos que se crearon antes de Bridge 2021.4.3 usan programas de Bridge heredados. Los programas de Bridge heredados se pueden convertir en programas de actualización de Bridge.

### Comparar programas

En la tabla siguiente se describen las diferencias entre los programas de actualización de Bridge y los programas heredados.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">&nbsp;</td><th style="font-weight: bold;">Programa de actualización de Bridge</th><th style="font-weight: bold;">Programa de Bridge heredado</th></tr><tr><td><strong>Tipos de datos compatibles</strong></td><td><p>Datos relacionales</p><p>Datos de archivos</p><p>Datos locales</p><p>Datos de la nube privada</p></td><td><p>Datos relacionales</p><p>Datos de archivos</p><p>Datos locales</p></td></tr><tr><td><strong>Tipos de consulta compatibles</strong></td><td><p>Fuentes de datos publicadas</p><p>En tiempo real y extracción</p><p>Fuentes de datos insertadas</p><p>Conexiones virtuales</p><p>Actualización incremental</p></td><td><p>Fuentes de datos publicadas</p><p>En tiempo real y extracción</p></td></tr><tr><td><strong>Administración de programas</strong></td><td><p>página de fuente de datos</p><p>Libro de trabajo (solo conexiones en tiempo real)</p><p>Administración de programas distribuidos</p><p>Integrado con los programas de Tableau Cloud, lo que permite conseguir un mayor control y visibilidad compartida</p></td><td><p>página de fuente de datos</p><p>Solo accesible para el usuario que haya iniciado sesión en el cliente Bridge</p></td></tr><tr><td><strong>Compatibilidad con funcionalidades adicionales</strong></td><td><p>Admite agrupación para equilibrar las cargas de trabajo</p><p>Supervisión disponible: <a href="https://help.tableau.com/current/online/es-es/server_backgrounder_job_management.htm" target="_blank">Empleos</a>, <a href="https://help.tableau.com/current/online/es-es/adminview_insights.htm" target="_blank">Información de administración</a>, y <a href="https://help.tableau.com/current/online/es-es/adminview_backgrnd.htm">Vistas de administrador</a>.</p><p>API de REST:&nbsp;<a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#run_extract_refresh_task" target="_blank">Ejecutar actualización de extracción ahora</a></p><p>API de REST:<a href="https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source_now" target="_blank">Actualizar fuente de datos ahora</a></p></td><td>No es compatible</td></tr></tbody></table>

## Administrar programas

Aunque las tareas de programación son exactamente las mismas, hay dos puntos de entrada principales para configurar un programa de actualización de Bridge para una fuente de datos que se conecta a datos de redes privadas. El primer punto de entrada es durante el proceso de publicación de la fuente de datos desde Tableau Desktop. El segundo punto de entrada es en cualquier momento después del proceso de publicación de la fuente de datos.

### Configurar un programa

En la mayoría de los casos, configurará un programa cuando publique la fuente de datos desde Tableau Desktop.

**Nota**: Las extracciones programadas de fuentes de datos publicadas no admiten varios grupos. Puede que se necesiten varios grupos cuando tiene una conexión en una única fuente de datos a fuentes de datos que están ubicadas en dos o más ubicaciones de red.

1. En Tableau Desktop, cree la fuente de datos.
2. Seleccione Servidor > Publicar fuente de datos para iniciar el proceso de publicación. Si aún no ha iniciado sesión en Tableau Cloud, se le pedirá que lo haga.
3. En el cuadro de diálogo Publicar fuente de datos en Tableau Cloud, configure las opciones de su fuente de datos y haga clic en Publicar. Se abrirá una ventana del explorador con la página de Tableau Cloud.
    
    **Nota:** Dependiendo de los datos a los que esté conectada la fuente de datos o de cómo haya configurado la fuente de datos, el cuadro de diálogo publicará de forma predeterminada una extracción o le dará la opción de publicar una extracción. Si se le dan distintas opciones, seleccione la opción para publicar una extracción.
4. En el cuadro de diálogo Publicación completa, haga clic en el botón Programar una actualización de extracción.
    
    ![Un cuadro de diálogo confirma la publicación exitosa de los datos y le solicita que programe una actualización de la extracción.](/tableau/current/es-es/online/es-es/Img/bridge_online_publish_done_schedule.png)
5. En el cuadro de diálogo Crear una actualización de extracción, seleccione un programa para la actualización. Para obtener más información acerca de cómo configurar el programa, consulte [Programar actualizaciones en Tableau Cloud](https://help.tableau.com/current/online/es-es/schedule_add.htm).
    
    ![Un cuadro de diálogo para crear una extracción con la opción de seleccionar el tipo de actualización, la frecuencia y la zona horaria.](/tableau/current/es-es/online/es-es/Img/bridge_schedule_integ.png)
6. Haga clic en el botón Crear.

### Agregar o actualizar un programa actual

Por cualquier motivo por el que no pueda programar una actualización durante el proceso de publicación de la fuente de datos, puede agregar un programa nuevo o actualizar un programa en cualquier momento.

1. Inicie sesión en Tableau Cloud y vaya a su fuente de datos.
2. En la página de fuente de datos, haga clic en la pestaña Actualizaciones de extracciones.
3. Aplique una de las siguientes opciones:
    
    1. Para configurar un nuevo programa, haga clic en el botón Nueva actualización de extracción y configure un programa para la actualización.
    2. Para actualizar un programa actual, seleccione la casilla de verificación junto al programa, haga clic en el menú de acciones y seleccione Cambiar frecuencia para volver a configurar el programa de la actualización.
4. Haga clic en el botón Crear.

### Cambiar el tipo de conexión de actualización

De forma predeterminada, Tableau Cloud usa Bridge cuando una fuente de datos publicada tiene al menos una nube pública y una conexión local.

Para obtener más información sobre cómo editar el tipo de conexión, consulte [Cambiar el tipo de conexión de una actualización para usar Tableau Cloud](https://help.tableau.com/current/online/es-es/to_sync_signout_unlink.htm#use_cloud).

## Alternativa: Administrar programas de Bridge heredados

Opcionalmente, puede usar el programa de Bridge heredado para mantener los datos actualizados.

**Notas:**

- **Importante:** La compatibilidad con los programas de Bridge heredados se eliminará en la versión 2025.2. Para garantizar una transición sin problemas, le recomendamos que utilice programas de actualización de Bridge. Para obtener más información, consulte [Migrar desde programas de Bridge heredados a programas de actualización de Bridge](#migrate).
- Los programas de actualización de Bridge tienen mayor flexibilidad, admiten más tipos de fuentes de datos y ofrecen una administración mucho más sencilla de Tableau Bridge.
- Los programas de Bridge heredados solo se pueden llevar a cabo correctamente si inserta las credenciales de la base de datos en la conexión mediante el cliente de Bridge. Para obtener más información, consulte [Incrustar o actualizar las credenciales de la base de datos](https://help.tableau.com/current/online/es-es/to_sync_client_settings.htm#embed-credentials).
- Cuando se utiliza un programa de Bridge heredado, la hora que se muestra en el cliente y la hora que se muestra en Tableau Cloud corresponden a la zona horaria del equipo desde el que se ejecuta el cliente.

### Migrar desde programas de Bridge heredados a programas de actualización de Bridge

Los programas de actualización para las fuentes de datos basadas en archivos que se crearon antes de Bridge 2021.4.3 usan programas de Bridge heredados de forma predeterminada. Puede migrar los programas de Bridge heredados para usar los programas de actualización de Bridge y mantener así sus datos actualizados. Los programas de actualización de Bridge se ejecutan en clientes de Bridge administrados por el administrador del sitio y usan un grupo de clientes disponibles para realizar las actualizaciones.

1. Asegúrese de tener un grupo con nombre con al menos 1 cliente asignado. Las agrupaciones se usan para distribuir (o equilibrar la carga) de las tareas de actualización de los datos entre los clientes disponibles. Las agrupaciones también le brindan la posibilidad de dedicar clientes a mantener actualizados datos específicos y mantener la seguridad de forma centralizada.
2. En ese grupo, proporcione los dominios de las ubicaciones de red privada que desea que sean accesibles a Bridge en nombre de Tableau Cloud. Para obtener más información, consulte [Configurar la agrupación](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#configure-pooling).
3. Valide que el cliente esté configurado para ejecutarse en modo de servicio y no en modo de aplicación. (Más información: [Linux](https://help.tableau.com/current/online/es-es/to_bridge_linux_install.htm#troubleshooting) | [Windows](https://help.tableau.com/current/online/es-es/to_bridge_client.htm#application--versus-service-mode)).
4. En el programa heredado, vaya a la fuente de datos publicada y haga clic en la pestaña Actualizaciones de extracción para visualizar el Programa de Bridge (heredado).
    
    ![](/tableau/current/es-es/online/es-es/Img/bridge_legacy_convert.png)
5. Utilice el menú de acciones para eliminar todos los programas heredados.
    
    ![](/tableau/current/es-es/online/es-es/Img/bridge_extract_legacy.png)
6. En la pestaña Conexiones, haga clic en Editar conexión y luego escriba el nombre de usuario y la contraseña para la conexión.
    
    ![](/tableau/current/es-es/online/es-es/Img/bridge_edit_conn_legacy.png)
7. Para todas las fuentes de datos publicadas, las opciones Contraseña insertada en la conexión y Red privada deben estar seleccionadas.
    
    ![](/tableau/current/es-es/online/es-es/Img/bridge_embed_legacy.png)
8. En la pestaña Actualizaciones de extracciones y haga clic en Nueva actualización de extracción para programar una actualización para el grupo con nombre.
    
    ![](/tableau/current/es-es/online/es-es/Img/bridge_new_legacy.png)
9. Haga clic en Crear para agregar la actualización programada de reemplazo. El nuevo programa aparece como Programa en vez de Programa de Bridge heredado.
10. Continúe este proceso para cualquier programa heredado de Bridge que se ejecute en su sitio. Puede encontrar una lista de todos los programas heredados de Bridge actuales iniciando sesión en el cliente de Bridge en el equipo del cliente. Todos los programas heredados de Bridge activos se mostrarán en el cliente.

### Configurar un programa de Bridge heredado

**Importante:** La compatibilidad con los programas de Bridge heredados se eliminará en la versión 2025.2. Para garantizar una transición sin problemas, le recomendamos que utilice programas de actualización de Bridge. Para obtener más información, consulte [Migrar desde programas de Bridge heredados a programas de actualización de Bridge](#migrate).

Al igual que los flujos de trabajo de programas de actualización de Bridge, en la mayoría de los casos, configurará un programa de Bridge heredado cuando publique la fuente de datos desde Tableau Desktop.

1. En Tableau Desktop, cree la fuente de datos.
2. Seleccione Servidor > Publicar fuente de datos para iniciar el proceso de publicación. Si aún no ha iniciado sesión en Tableau Cloud, se le pedirá que lo haga.
3. En el cuadro de diálogo Publicar fuente de datos en Tableau Cloud, configure las opciones de su fuente de datos y haga clic en Publicar. Se abrirá una ventana del explorador con la página de Tableau Cloud.
4. En el cuadro de diálogo Publicación completa, haga clic en el botón Programar una actualización de extracción. Aparece el cuadro de diálogo Crear actualización de extracción, donde se configura el programa de Bridge heredado.
5. En el cuadro de diálogo Crear actualización de extracción, siga cada paso para configurar el programa.
    
    ![Menú desplegable de Tableau Bridge con opción para programar con Bridge.](/tableau/current/es-es/online/es-es/Img/bridge_schedule_leg_moved.png)
    
    **Notas:** 
    
    - **Para actualizar durante un periodo de tiempo específico en determinados días:** seleccione Por hora, especifique el intervalo de tiempo durante el día mediante las listas desplegables Desde y Hasta y, a continuación, seleccione los días de la semana.
        
        Para optimizar el rendimiento del servidor, las tareas de actualización están distribuidas en un periodo de tiempo de hasta cinco minutos del día que especifique. Por ejemplo, si establece un programa por horas, las coincidencias establecidas para ejecutarse a la 1:00 AM podrían ejecutarse en cualquier momento entre la 1:00 y la 1:05 AM.
    - **Actualización completa o incremental:** si es posible, especifique si quiere una actualización completa o incremental. De manera predeterminada, Tableau Cloud ejecuta una actualización completa. La actualización incremental solo está disponible si configuró la fuente de datos para una actualización incremental en Tableau Desktop antes de publicarla. Para obtener más información, consulte [Actualización de extracciones](https://help.tableau.com/current/pro/desktop/es-es/extracting_refresh.htm) en la ayuda de Tableau.
6. Haga clic en el botón Crear.

### Agregar o actualizar un programa de Bridge heredado

**Importante:** La compatibilidad con los programas de Bridge heredados se eliminará en la versión 2025.2. Para garantizar una transición sin problemas, le recomendamos que utilice programas de actualización de Bridge. Para obtener más información, consulte [Migrar desde programas de Bridge heredados a programas de actualización de Bridge](#migrate).

Si no puede programar una actualización durante el proceso de publicación de la fuente de datos, puede agregar un nuevo programa de Bridge heredado en cualquier momento. Nuevo (para sitios que se han migrado)

1. Inicie sesión en Tableau Cloud y vaya a su fuente de datos.
2. En la página de fuente de datos, haga clic en la pestaña Actualizaciones de extracciones.
3. Aplique una de las siguientes opciones:
    
    1. Para configurar un nuevo programa de Bridge (heredado), en el menú de acciones de la fuente de datos, seleccione Programar con Bridge heredado, configure el programa y, a continuación, haga clic en el botón Programar actualización.
        
        ![Un menú desplegable enumera las opciones para un producto propiedad de Neil.](/tableau/current/es-es/online/es-es/Img/bridge_schedule_leg_menu.png)
    2. Para actualizar un programa de Bridge heredado, seleccione la casilla de verificación junto al programa, haga clic en el menú de acciones y seleccione Cambiar programa. En este flujo de trabajo, no puede cambiar el cliente que realiza la actualización. Si necesita hacerlo, consulte [Cambiar el cliente que realiza el programa de Bridge heredado](#change-computer). Cuando haya terminado, haga clic en el botón Cambiar programa.

### Otras tareas de administración de programas de Bridge heredados

#### Agregar o actualizar un programa desde el cliente

Si usted no es el administrador de su sitio y está administrando los clientes "con nombre", puede agregar un nuevo programa de Bridge heredado directamente desde el cliente de Bridge.

1. Abra la bandeja del sistema de Windows y haga clic en el icono de Bridge para abrirlo.
2. Pase el cursor sobre la fuente de datos y haga clic en el icono Programa. Se abre una ventana del navegador en la que se muestra la página de la fuente de datos de Tableau Cloud.
3. Repita los pasos 2-3 de la sección anterior [Agregar o actualizar un programa de Bridge heredado](#Add) para configurar el programa.

#### Añadir un equipo nuevo (cliente) para llevar a cabo una actualización programada

Como parte del proceso de creación del programa en el diálogo del programa, debe indicar un equipo. Este será el cliente de Bridge que lleve a cabo la actualización de extracción.

El programa de Bridge heredado muestra los clientes en los que inició sesión.

![Fuente de datos de actualización de Tableau Bridge con menú desplegable para seleccionar un equipo en su red donde esté instalado un cliente Bridge.](/tableau/current/es-es/online/es-es/Img/bridge_schedule_leg_client.png)

Si el cliente que desea seleccionar no está disponible en la lista desplegable, puede deberse a estos motivos: 

- No ha iniciado sesión con el cliente.
- El cliente no está registrado correctamente o no está conectado al sitio. Vaya y abra el cliente y asegúrese de que tiene un estado verde o "Conectado".
- El administrador del sitio administra todos los clientes de la organización. Cuando se utilizan programas de Bridge heredados, el propietario de la fuente de datos y el usuario que ha iniciado sesión en el cliente deben ser los mismos. Si el administrador del sitio ha iniciado sesión en el cliente, debe reasignar la propiedad de la fuente de datos a sí mismo para programar una actualización.

#### Cancelar una actualización en curso

En algunos casos, podría tener que cancelar una actualización en progreso. Puede cancelar una actualización para una fuente de datos que solo usa el programa de Bridge heredado.

1. Abra la bandeja del sistema de Windows y haga clic en el icono de Bridge para abrirlo.
2. Haga clic en el botón Cancelar actualización. Esta operación cancelará la actualización en curso.
    
    ![Una ventana de Tableau Bridge con opciones para el sitio, pedidos y modo.](/tableau/current/es-es/online/es-es/Img/bridge_cancelrefresh.png)

**Nota:** Un cliente solo puede realizar una actualización de Bridge heredada cada vez. Si necesita ejecutar más de una actualización de Bridge heredada a la vez, contacte con su administrador del sitio y proponga configurar más clientes en equipos distintos para llevar a cabo las actualizaciones de extracción.

#### Cambiar el cliente que realiza el programa de Bridge heredado

Si va a usar un programa de Bridge heredado y desea cambiar la ubicación o el equipo que realiza la actualización, debe configurar un nuevo programa de actualización. Solo puede programar una actualización usando un cliente en el que haya iniciado sesión.

Para configurar un nuevo programa de Bridge heredado, consulte [Configurar un programa de Bridge heredado](#Set) Cuando haya terminado de configurar un nuevo programa de actualización, asegúrese de eliminar el programa anterior idéntico al nuevo programa.

**Importante:** Si la fuente de datos solicita credenciales de base de datos para acceder a los datos subyacentes, debe ir al cliente y editar la información de conexión para volver a insertar las credenciales de la base de datos. Puede utilizar la opción Probar conexión en el cliente para comprobar si la fuente de datos puede acceder a los datos subyacentes.

#### Eliminar un cliente de un sitio

Después de cambiar el cliente que realiza el programa de Bridge heredado, considere la posibilidad de quitar permanentemente el cliente del sitio si ya no se usa para ninguna otra tarea de actualización de datos.

1. Inicie sesión en Tableau Cloud.
2. En la esquina superior derecha de la ventana del navegador, haga clic en su imagen de perfil o en sus iniciales y seleccione Configuración de mi cuenta.
3. En Clientes conectados, haga clic en la opción Eliminar situada al lado del cliente que quiere eliminar del sitio.

## Comprobar una actualización anterior o próxima

Puede comprobar cuándo tuvo lugar una actualización anterior o averiguar cuándo se producirá la siguiente actualización.

1. Inicie sesión en Tableau Cloud y vaya a su fuente de datos.
2. En la página de fuente de datos, haga clic en la pestaña Actualizaciones de extracciones.
3. Junto al programa, compruebe las columnas Última actualización y Siguiente actualización.

## Eliminar un programa de actualización

1. Inicie sesión en Tableau Cloud y vaya a la fuente de datos cuyo programa de actualización desee eliminar.
2. En la página de fuente de datos, haga clic en la pestaña Actualizaciones de extracciones.
3. Marque la casilla de verificación junto al programa que quiera eliminar y seleccione Acciones > Eliminar.