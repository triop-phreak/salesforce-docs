---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2aa084e9291a5d99ff11855e9bf03ad4ff463932af135d9df2c9837f45f364a0
title: Publicar un flujo en Tableau Server o Tableau Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_conductor_publish_flow.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e363da2a22ede3a84238b7e3b424c015edd92d0dbe9f489124569f8a669ee8e
description: Publish a flow to Tableau Server or Tableau Cloud from Tableau Prep Builder.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Publicar un flujo en Tableau Server o Tableau Cloud

> [!IMPORTANT]
> 
> **Importante:** A partir de la versión 2020.4.1, Data Management ya no es necesario para publicar los flujos en Tableau Server o Tableau Cloud o ejecute los flujos manualmente en la web. Solo es necesario (con Tableau Prep Conductor habilitado) si tiene previsto ejecutar los flujos siguiendo un programa.

Publique sus flujos en Tableau Server o Tableau Cloud para compartirlos con otros o ejecutarlos automáticamente según un programa y actualizar la salida del flujo con Tableau Prep Conductor. También puede ejecutar manualmente flujos individuales en el servidor. Los flujos creados o editados en la web (versión 2020.4 y posteriores) deben publicarse primero antes de que se puedan ejecutar.

A partir de la versión 2026.2.4 de Tableau Cloud, como Creator, también puede cargar flujos directamente en su sitio. Para obtener más información, consulte [Administrar un flujo](https://help.tableau.com/current/online/es-es/prep_conductor_manage_flow.htm).

Para obtener información sobre la publicación de flujos en la web, consulte **Publicación de flujos** en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/prep_web_auth.htm#publishing-flows) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/prep_web_auth.htm#publishing-flows). Para obtener información sobre la ejecución de flujos, consulte [Ejecutar su flujo](https://help.tableau.com/current/prep/es-es/prep_conductor_run_flow.htm) .

## Antes de publicar

Para asegurarse de que puede ejecutar el flujo, compruebe lo siguiente:

1. Compruebe que no existen errores en el flujo.
    
    Los flujos que contienen errores generarán errores cuando intente ejecutarlos en Tableau Server o Tableau Cloud. Los errores del flujo se identifican mediante un signo de exclamación rojo y un punto rojo con un indicador de errores en la esquina superior derecha del lienzo.
    
    ![Un flujo de Tableau Prep que muestra el icono de error de triángulo rojo para los pasos del flujo con errores.](/tableau/current/es-es/prep/es-es/Img/prep_flow_error.png)
2. Compruebe que el flujo no incluya conectores de entrada ni funcionalidades no compatibles con su versión de Tableau Server. Los flujos creados en la web siempre son compatibles con la versión del servidor en la que se crean.
    
    Todavía puede publicar flujos desde Tableau Prep Builder que incluyen conectores o funcionalidades que aún no son compatibles con su versión de Tableau Server, pero no puede programar su ejecución.
    
    Por ejemplo, el conector SAP HANA se introdujo en la versión 2019.1.4 de Tableau Prep Builder, pero este conector no es compatible con Tableau Server hasta la versión 2019.2 para Tableau Prep Conductor. Cuando publique el flujo, verá un mensaje similar al siguiente:
    
    ![Una notificación de que una versión obsoleta de Tableau Prep Conductor está en funcionamiento.](/tableau/current/es-es/prep/es-es/Img/prep_incompatible2.png)
    
    **Nota**: para programar flujos con el fin de que se ejecuten en Tableau Server, debe usar la versión 2019.1 de Tableau Server o una posterior y Tableau Prep Conductor debe estar habilitado.
    
    Para ejecutar el flujo en Tableau Server, debe tomar las acciones adecuadas para hacer que el flujo sea compatible. Para obtener más información sobre cómo trabajar con flujos incompatibles, consulte [Compatibilidad de versiones con Tableau Prep](https://help.tableau.com/current/prep/es-es/prep_conductor_compatibility.htm).
3. Los flujos que incluyen pasos de entrada o salida con conexiones a un recurso compartido de la red requieren una lista segura. Tableau Cloud no es compatible con esta opción y los archivos deben ser empaquetados con el flujo en el momento de la publicación.
    
    **Nota**: actualmente, los flujos que se crean en la web solo pueden generar resultados en una fuente de datos publicada o en una base de datos.
    
    **Tableau Prep Builder**
    
    Los pasos de entrada y salida del flujo que apuntan a archivos almacenados en un recurso compartido de red (ruta UNC) no se permiten a menos que el servidor pueda acceder al archivo y a la ruta y estén incluidos en la lista segura de la organización. Si publica el flujo sin añadir la ubicación del archivo a su lista segura, el flujo se publicará, pero se producirá un error cuando intente ejecutar el flujo manualmente o con un programa en Tableau Server.
    
    Si los archivos no están almacenados en una ubicación de la lista segura, aparecerá un mensaje de advertencia al publicar el flujo.
    
    ![Un mensaje de error que indica que la ubicación de salida no está en su lista de admisión y vincula la lista para agregarla a la lista.](/tableau/current/es-es/prep/es-es/Img/prep_serverfiles_safelist.png)
    
    Haga clic en el vínculo "lista" en el mensaje para ver una lista de ubicaciones permitidas. Mueva los archivos a una de las ubicaciones de la lista y asegúrese de que el flujo apunta a estas nuevas ubicaciones.
    
    ![La lista de ubicaciones de archivos de la lista de admisión.](/tableau/current/es-es/prep/es-es/Img/prep_conductor_safelist_locations.png)
    
    En Tableau Server, para configurar las rutas de red permitidas, use las opciones de comando tsm que se describen en [Paso 4: incluir las ubicaciones de entrada y salida en la lista segura](https://help.tableau.com/current/server/es-es/prep_conductor_configure_network_shares.htm) en la ayuda de Tableau Server.
    
    Si no desea mover los archivos a una ubicación de la lista segura, deberá empaquetar los archivos de entrada con el flujo y publicar el resultado del flujo en Tableau Server como fuente de datos publicada. Para obtener más información acerca de cómo configurar estas opciones, consulte [Publicar un flujo desde Tableau Prep Builder](#Publish) en este tema.
4. Si los pasos de salida de flujo (**solo Tableau Prep Builder**) se establecen en Publicar como fuente de datos, todos los pasos de salida de flujo deben apuntar al mismo servidor o sitio donde se publica el flujo. Pueden apuntar a diferentes proyectos en ese servidor o sitio, pero solo se puede seleccionar un servidor o sitio.
    
    Para establecer la ubicación de publicación de los pasos de salida, realice las siguientes acciones:
    
    1. En el panel de flujo, seleccione el paso de salida.
    2. En el panel de publicación, seleccione **Publicar como fuente de datos**.
    3. Seleccione el servidor o sitio y el proyecto en el que desea publicar el flujo. Inicie sesión en el servidor o en el sitio si es necesario.
    4. Introduzca un nombre y una descripción para cada salida.
        
        El nombre del archivo de salida debe ser lo suficientemente distintivo como para que la persona que ejecuta el flujo pueda identificar fácilmente qué archivos de salida actualizar. El nombre del archivo se muestra en la Descripción general y en la página Conexiones para el flujo en Tableau Server o Tableau Cloud.
    5. Guarde el flujo.
        
        ![El campo Guardar salida en está configurado en Fuente de datos publicada. Se muestra una tabla de datos.](/tableau/current/es-es/prep/es-es/Img/prep_publishasdatasource2.png)
        
        Para obtener más información sobre cómo configurar pasos de salida para la publicación, consulte [Crear archivos de extracción de datos y fuentes de datos publicadas](https://help.tableau.com/current/prep/es-es/prep_save_share.htm#Extract).
5. Establecer el método de autenticación del servidor (versión 2025.3 y posteriores)
    
    Para brindar una mejor compatibilidad con el inicio de sesión único (SSO) y la autenticación multifactor (MFA), cuando inicia sesión en Tableau Server o Tableau Cloud desde Tableau Prep Builder, puede optar por autenticarse usando el navegador integrado incluido con Tableau Prep o su navegador externo. La configuración predeterminada es Usar configuración del servidor.
    
    Al iniciar sesión, Tableau Prep Builder comprobará si el método de autenticación preferido del servidor está establecido en Navegador externo. Su administrador debe habilitar esta opción. Si esa configuración no está habilitada, Tableau Prep se usará de forma predeterminada en el navegador integrado. También puede seleccionar manualmente una opción diferente del menú y Tableau Prep usará el método seleccionado al realizar la autenticación.
    
    ![Menú del método de autenticación del servidor de Tableau Prep Builder.](/tableau/current/es-es/prep/es-es/Img/prep_server_authentication_method_menu.png)
    
    Para ver o cambiar su método de autenticación, siga estos pasos:
    
    1. En Tableau Prep Builder, en el menú superior, seleccione Servidor > Método de autenticación de servidor.
    2. En el menú, haga clic en una de las siguientes opciones para establecer su método de autenticación:
        
        - Usar configuración de servidor (predeterminado): use el método de autenticación preferido establecido por su administrador. Puede ser el navegador predeterminado o el navegador integrado. Para obtener más información sobre cómo configurar esto como administrador, consulte [Opciones de tsm configuration set](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#wgserverauthenticationprepbuilderexternalbrowser).
        - Navegador integrado: utilice la versión predeterminada de Chromium empaquetada con Tableau Builder.
        - Navegador predeterminado: use el navegador predeterminado configurado para su equipo, como Chrome, Edge, Firefox, Safari, etc.

## Publicar un flujo desde Tableau Prep Builder

**Nota**: Cuando publica un flujo, se le asigna automáticamente como propietario del flujo predeterminado. Si el flujo se conecta a una fuente de datos publicada, el servidor utiliza al propietario del flujo para conectarse a la fuente de datos publicada. Solo el Administrador del sitio o del servidor puede cambiar el propietario del flujo y solo a sí mismos.

1. Abra el flujo en Tableau Prep Builder.
2. En el menú superior, seleccione **Servidor** > **Publicar flujo**.
    
    ![Un menú de servidor con opción para publicar flujo.](/tableau/current/es-es/prep/es-es/Img/prep_server_publish_flow.png)
3. Rellene los campos para su plataforma. A continuación, haga clic en **Publicar**. Tableau Server o Tableau Cloud se abre automáticamente en el explorador predeterminado en la página **Descripción general** del flujo.

1. En el cuadro de diálogo Publicar en Tableau Server, complete los campos siguientes:
    - **Proyecto:** haga clic en la opción desplegable para seleccionar el proyecto en la jerarquía de proyectos. Debe ser el mismo proyecto en el que se publican los archivos de salida.
    - **Nombre:** introduzca un nombre para el flujo. Este nombre se muestra en el servidor en las páginas Flujo. Si desea sobrescribir un flujo existente, haga clic en la opción desplegable para seleccionar un nombre de la lista.
    - **Descripción (opcional):** escriba una descripción para el flujo.
    - **Categorías (opcional):** haga clic en Agregar para escribir una o más categorías para identificar el flujo de modo que los usuarios puedan encontrarlo fácilmente. Las categorías también se pueden añadir tras la publicación en las páginas de flujo en Tableau Server.
2. Haga clic en Editar en la sección Conexiones para editar la configuración de las conexiones o cambiar la autenticación.
    
    ![Un formulario para publicar un flujo en Tableau Server.](/tableau/current/es-es/prep/es-es/Img/prep_serverfiles2.png)
    
    #### Archivos
    
    Por defecto, las conexiones de entrada de archivos se empaquetan con el flujo. Los archivos empaquetados no se actualizan cuando el flujo se ejecuta en Tableau Server. Todos los archivos deben tener la misma configuración, ya sea Cargar o Conexión directa.
    
    **Conexión directa**
    
    Para recuperar los datos más actuales al actualizar los archivos de salida, seleccione Conexión directa si Tableau Server puede conectarse a la ubicación del archivo y la ubicación se incluye en la lista segura de la organización.
    
    ![Publicar el flujo en Tableau Server con botones de opción para elegir una conexión.](/tableau/current/es-es/prep/es-es/Img/prep_serverfiles.png)
    
    **Archivos almacenados en un recurso compartido de la red**
    
    Si los pasos de entrada o salida apuntan a archivos almacenados en un recurso compartido de la red (ruta UNC) y la ubicación no está incluida en la lista segura de la organización, verá un mensaje de advertencia. Haga clic en el vínculo del mensaje para ver una lista de ubicaciones seguras de la lista, mover los archivos y los pasos de entrada y salida a la nueva ubicación de archivo. Para obtener más información, consulte el paso 3 en [Antes de publicar](#pre-publish).
    
    Para obtener información sobre cómo agregar ubicaciones a la lista segura de la organización, consulte el [Paso 4: ubicaciones de entrada y salida de lista segura](https://help.tableau.com/current/server/es-es/prep_conductor_configure_network_shares.htm) en la ayuda de Tableau Server.
    
    ![Un mensaje de error que indica que la ubicación de salida no está en su lista de admisión y vincula la lista para agregarla a la lista.](/tableau/current/es-es/prep/es-es/Img/prep_serverfiles_safelist.png)
    
    **Parámetros en la ruta de archivo de entrada**
    
    A partir de la versión 2022.1.1, puede programar y ejecutar flujos en la web que incluyan parámetros en la ruta de archivo de entrada. Esto requiere una conexión de archivo directa.
    
    Si sus archivos están empaquetados con su flujo o está usando una versión anterior de Tableau Prep, todos los parámetros incluidos en las rutas de archivo se cambian al valor actual (predeterminado) y la ruta de archivo se vuelve estática. Para obtener más información sobre el uso de parámetros en los flujos, consulte [Aplicar parámetros a los pasos de entrada](https://help.tableau.com/current/prep/es-es/prep_parameters.htm#parameters_input_steps).
    
    #### Bases de datos
    
    Si el flujo se conecta a una o varias bases de datos, seleccione uno de los tipos de autenticación siguientes para conectarse a las fuentes de datos de entrada del flujo.
    
    - **Servidor Ejecutar como cuenta:** la cuenta Ejecutar como usuario del servidor autenticará a todos los usuarios.
    - **Solicitar usuario:** debe editar la conexión en Tableau Server e introducir las credenciales de la base de datos antes de ejecutar el flujo.
    - **Contraseña insertada:** las credenciales usadas para conectarse a los datos se guardarán con la conexión y las usarán cuando el flujo se ejecute de acuerdo con un programa. Si abre el flujo para editarlo, deberá volver a indicar sus credenciales.
        
        ![El cuadro de diálogo Publicar flujo en Tableau Online con configuraciones de conexión. Se ha seleccionado la contraseña insertada.](/tableau/current/es-es/prep/es-es/Img/prep_publishwithdatabase.png)
        
        **Añadir credenciales** (versión 2020.1.1 y posteriores)
        
        Si se conecta a conectores en la nube, puede añadir sus credenciales directamente desde el cuadro de diálogo Publicar flujo para insertarlas en el flujo.
        
        1. Haga clic en Editar en la sección Conexiones o haga clic en Editar credenciales en el mensaje de advertencia. A continuación, haga clic en Añadir credenciales en el menú desplegable Autenticación .
            
            ![El cuadro de diálogo Publicar flujo en Tableau Server que muestra el cuadro de diálogo Conexiones con la opción Agregar credenciales.](/tableau/current/es-es/prep/es-es/Img/prep_embed_cloud_cred2.png)
        2. En el diálogo de confirmación, haga clic en Continuar. Tableau Prep Builder abre automáticamente la página Configuración de la cuenta del servidor en el que ha iniciado sesión.
            
            ![El cuadro de diálogo Agregar credenciales a su cuenta.](/tableau/current/es-es/prep/es-es/Img/prep_embed_cloud_cred3.png)
        3. Añada sus credenciales y luego regrese a Tableau Prep Builder.
            
            ![La pestaña Configuración de la cuenta en el servidor muestra una lista de fuentes de datos y botones para agregar sus credenciales.](/tableau/current/es-es/prep/es-es/Img/prep_embed_cloud_cred4.png)
        4. En el cuadro de diálogo Finalizar la adición de credenciales, haga clic en Listo.
            
            ![El cuadro de diálogo Finalizar la adición de credenciales con el botón Listo.](/tableau/current/es-es/prep/es-es/Img/prep_embed_cloud_cred5.png)
        5. Haga clic en Editar en la sección Conexiones y verifique que sus credenciales se han agregado e incorporado a su flujo.
            
            ![El cuadro de diálogo Publicar flujo en Tableau Server que muestra el cuadro de diálogo Conexiones con credenciales recién agregadas.](/tableau/current/es-es/prep/es-es/Img/prep_embed_cloud_cred6.png)

1. En el cuadro de diálogo Publicar en Tableau Cloud, complete los campos siguientes:
    - **Proyecto:** haga clic en la opción desplegable para seleccionar el proyecto en la jerarquía de proyectos. Debe ser el mismo proyecto en el que se publican los archivos de salida.
    - **Nombre:** introduzca un nombre para el flujo. Este nombre se muestra en el servidor en las páginas Flujo. Si desea sobrescribir un flujo existente, haga clic en la opción desplegable para seleccionar un nombre de la lista.
    - **Descripción (opcional):** escriba una descripción para el flujo.
    - **Categorías (opcional):** haga clic en Agregar para escribir una o más categorías para identificar el flujo de modo que los usuarios puedan encontrarlo fácilmente. Las categorías también se pueden añadir tras la publicación en las páginas de flujo en Tableau Server.
2. Haga clic en Editar en la sección Conexiones para editar la configuración de las conexiones o cambiar la autenticación.
    
    ![Un formulario para publicar un flujo en Tableau Server.](/tableau/current/es-es/prep/es-es/Img/prep_serverfiles2.png)
    
    #### Archivos
    
    Tableau Cloud no es compatible con conexiones directas de archivos para los datos del paso de entrada y debe empaquetar sus archivos con el flujo. Los archivos empaquetados no se actualizan cuando el flujo se ejecuta en Tableau Cloud.
    
    No se admite ejecutar Tableau Prep Conductor para actualizar flujos de Tableau Prep que se conectan a archivos planos a través de Bridge. Para habilitar las actualizaciones correctas de flujos de Prep Conductor, mueva el archivo plano a una ubicación a la que Tableau Cloud pueda acceder directamente (Google Drive, Box, Dropbox, etc.).
    
    **Nota**: la programación y ejecución de flujos que incluyen parámetros en la ruta de archivo de entrada no es compatible actualmente con Tableau Cloud porque requiere una conexión de archivo directa. Cuando publica el flujo, todos los parámetros incluidos en las rutas de archivo se cambian al valor actual (predeterminado) y la ruta del archivo se vuelve estática.  
      
    Como alternativa, puede ejecutar flujos con parámetros en la ruta de archivo en Tableau Prep Builder o mediante la línea de comandos. Para obtener más información sobre el uso de parámetros en los flujos, consulte [Aplicar parámetros a los pasos de entrada](https://help.tableau.com/current/prep/es-es/prep_parameters.htm#parameters_input_steps).
    
    #### Bases de datos
    
    Para mantener los datos actualizados cuando se publican los flujos en Tableau Cloud, solo puede conectarse directamente a fuentes de datos alojadas en la nube. Para obtener más información acerca de las conexiones directas compatibles con Tableau Cloud, consulte [Permitir conexiones directas a datos alojados en una plataforma en nube](https://help.tableau.com/current/online/es-es/to_connect_live_sql.htm).
    
    Si se conecta a fuentes de datos locales, a partir de la versión 2025.1, puede usar un cliente de Tableau Bridge para conectarse y actualizar sus datos en Tableau Cloud. Para utilizar el cliente de Tableau Bridge:
    
    - El cliente de Tableau Bridge debe estar configurado para utilizar una agrupación de clientes de Bridge (no la agrupación predeterminada)
    - Se deben incluir uno o más clientes de Bridge conectados en el grupo y los clientes deben estar activos
    - El dominio debe especificarse a través de la Lista de admisión de red privada y configurado para ser parte de la agrupación.
    
    ![Configuración del sitio de Tableau Bridge que muestra la configuración del grupo de Bridge.](/tableau/current/es-es/prep/es-es/Img/prep_bridge_setting.png)
    
    Para obtener más información, consulte [Configurar la agrupación de clientes de Bridge](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm) en la ayuda de Tableau Cloud.
    
    **Nota**: Cuando se conecta a fuentes de datos locales de versiones anteriores de Tableau Prep, debe convertir las fuentes de datos a una fuente de datos publicada y Tableau Cloud puede usar un cliente de Tableau Bridge para conectarse a sus datos si Tableau Bridge está configurado para la fuente de datos.
    
    Para obtener más información acerca del uso de Tableau Bridge, consulte [Permitir a los editores mantener conexiones en tiempo real con datos locales](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm#clientsummary).
    
    Si su flujo se conecta a una fuente de datos basada en la nube compatible con una conexión directa, seleccione uno de los siguientes tipos de autenticación para utilizarlo y conectarse a las fuentes de datos de entrada de flujo.
    
    - **Solicitar usuario:** debe editar la conexión en Tableau Cloud e introducir las credenciales de la base de datos antes de ejecutar el flujo.
    - **Contraseña insertada:** las credenciales usadas para conectarse a los datos se guardarán con la conexión y las usarán cuando el flujo se ejecute de acuerdo con un programa. Si abre el flujo para editarlo, deberá volver a indicar sus credenciales.
    
    ![El cuadro de diálogo Publicar flujo en Tableau Online con configuraciones de conexión.](/tableau/current/es-es/prep/es-es/Img/prep_publishdatasource_online.png)
    
    - Si no está utilizando un cliente de Tableau Bridge para conectarse a su fuente de datos local, seleccione el botón de selección Publicar fuente de datos. Seleccionar esta opción convierte la conexión de entrada de la fuente de datos a una fuente de datos publicada cuando se publica el flujo en Tableau Cloud.
    
    Si Tableau Bridge está configurado para la fuente de datos y la fuente de datos es compatible con Tableau Cloud, los datos pueden actualizarse cuando se ejecuta el flujo. Consulte [Permitir conexiones directas a datos alojados en una plataforma en la nube](https://help.tableau.com/current/online/es-es/to_connect_live_sql.htm) para obtener más información.
    
    - Para sustituir las conexiones de las fuentes de datos locales para el flujo de entrada en Tableau Prep Builder por la fuente de datos publicada, seleccione Actualizar entradas de flujo para utilizar las fuentes de datos publicadas en la sección Más opciones antes de publicar el flujo.
    
    Si no selecciona la casilla de verificación, el flujo de entrada Tableau Prep Builder permanece conectado a la fuente de datos local y el flujo de entrada en Tableau Prep Builder puede no estar sincronizado con la versión publicada del flujo. Para continuar trabajando con su flujo, debe descargarlo desde Tableau Cloud para editarlo, y luego volver a publicarlo.
    
    ![El cuadro de diálogo Publicar flujo en Tableau Online con la casilla de verificación Actualizar entradas de flujo para usar fuentes de datos publicadas resaltada.](/tableau/current/es-es/prep/es-es/Img/prep_conductor_publish_online4.png)
    
    **Añadir credenciales** (versión 2020.1.1 y posteriores)
    
    Si se conecta a conectores en la nube, puede añadir sus credenciales directamente desde el cuadro de diálogo Publicar flujo para insertarlas en el flujo.
    
    1. Haga clic en Editar en la sección Conexiones o haga clic en Editar credenciales en el mensaje de advertencia. A continuación, haga clic en Añadir credenciales en el menú desplegable Autenticación .
        
        ![El cuadro de diálogo Publicar flujo en Tableau Online que muestra el cuadro de diálogo Conexiones con la opción Agregar credenciales.](/tableau/current/es-es/prep/es-es/Img/prep_embed_cloud_Online_cred2.png)
    2. En el diálogo de confirmación, haga clic en Continuar. Tableau Prep Builder abre automáticamente la página Configuración de la cuenta del servidor en el que ha iniciado sesión.
        
        ![El cuadro de diálogo Agregar credenciales a su cuenta.](/tableau/current/es-es/prep/es-es/Img/prep_embed_cloud_cred3.png)
    3. Añada sus credenciales y luego regrese a Tableau Prep Builder.
        
        ![La pestaña Configuración de la cuenta en el servidor muestra una lista de fuentes de datos y botones para agregar sus credenciales.](/tableau/current/es-es/prep/es-es/Img/prep_embed_cloud_cred4_254.png)
    4. En el cuadro de diálogo Finalizar la adición de credenciales, haga clic en Listo.
        
        ![El cuadro de diálogo Finalizar la adición de credenciales con el botón Listo.](/tableau/current/es-es/prep/es-es/Img/prep_embed_cloud_cred5.png)
    5. Haga clic en Editar en la sección Conexiones y verifique que sus credenciales se han agregado e incorporado a su flujo.
        
        ![El cuadro de diálogo Publicar flujo en Tableau Online que muestra el cuadro de diálogo Conexiones con credenciales recién agregadas.](/tableau/current/es-es/prep/es-es/Img/prep_embed_cloud_Online_cred6.png)

### ¿Quién puede hacer esto?

- Los roles Administrador del servidor, Creator del administrador de sitio y Creator tienen acceso completo de conexión y publicación.
- Con una licencia de Creator puede realizar tareas de creación web.
- Explorer (puede publicar)