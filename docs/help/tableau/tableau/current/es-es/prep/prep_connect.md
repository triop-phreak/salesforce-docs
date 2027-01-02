---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 974f7022b028309ba23db9d47d8be404b712ddfe3216545fca0388db829c5d89
title: Conectar Tableau Prep a los datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_connect.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33f56ed5328811d7558ceb294b61aebcec5ed59da26905cf15cce2a12401ac9e
description: Connect Tableau Prep to your data using built-in, custom, and published connectors.
---
[Saltar al contenido principal](#main-content)

# Conectarse a los datos

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

Tableau Prep ayuda a limpiar y dar forma a sus datos para su análisis.El primer paso de este proceso es identificar los datos con los que trabajará.

La información de este tema se aplica a todas las plataformas, a menos que se especifique lo contrario.Para obtener más información acerca de la creación de flujos en la web, consulte [Tableau Prep en la web](https://help.tableau.com/current/server/es-es/prep_web_auth.htm) en la ayuda de Tableau Server.

Puede conectarse a sus datos utilizando cualquiera de los siguientes recursos:

- [Conectores integrados para tipos de datos populares](#AboutConnectors)
- [Conectores personalizados para otros tipos de datos](#custom-connectors)
- [Fuentes de datos publicadas](#published_datasource)
- [Extracciones de datos de Tableau](#data_extract)
- [Tableau Catalog](#catalog)

## Conectarse mediante conectores integrados para tipos de datos populares

La forma más común de conectarse a los datos es utilizar los conectores integrados en Tableau Prep Builder.Están disponibles para los tipos de datos más populares, y con frecuencia se agregan nuevos conectores con nuevas versiones de Tableau Prep Builder.Para ver la lista de conectores disponibles, abra Tableau Prep Builder o inicie un flujo en la web y haga clic en el botón Añadir conexión![Un botón para agregar una conexión de datos.](/tableau/current/es-es/prep/es-es/Img/prep_addconnection.png) para ver los conectores disponibles en el panel izquierdo, en la sección Conectar.

La mayoría de los conectores integrados funcionan igual en todas nuestras plataformas y se describen en el tema [Conectores admitidos](https://help.tableau.com/current/pro/desktop/es-es/exampleconnections_overview.htm) en la ayuda de Tableau Desktop.

**Nota**: Cuando se conecte a una fuente de datos, evite utilizar el nombre reservado "Número de registros" como nombre de campo o un campo calculado.El uso de este nombre reservado generará un error relacionado con los permisos.

### Consideraciones al usar conectores integrados

- No se admiten los tipos de datos VARBINARY o BINARY.Si se conecta a una fuente de datos que incluye este tipo de datos, estos campos no se incluirán en la lista de campos del paso de entrada.Para obtener más información, consulte [Tableau Prep Builder: columnas VARBINARY y BINARY excluidas de forma silenciosa durante la ingesta de datos](https://help.salesforce.com/s/articleView?id=005390299&type=1) en la base de conocimientos.
- Si abre un flujo en una versión en la que no se admita el conector, el flujo se puede abrir, pero podría tener errores o no ejecutarse a menos que se eliminen las conexiones de datos.
- Cuando se usa un conector basado en MySQL, el comportamiento predeterminado es que la conexión es segura cuando SSL está habilitado.Sin embargo, Tableau Prep Builder no admite conexiones SSL personalizadas basadas en certificados para conectores basados en MySQL.
- A partir de la versión 2025.1, puede conectarse a fuentes de datos locales, publicar su flujo en Tableau Cloud y ejecutarlo según un programa.A partir de la versión 2026.3.1, esto también incluye Snowflake al que se accede a través de una red privada (a partir de la versión 2026.3.1).Esto requiere un cliente de Tableau Bridge configurado en una agrupación de clientes de Bridge, con el dominio de su base de datos o servidor agregado a la Lista de admisión de redes privadas.Al conectarse en Tableau Prep Builder o en la web, asegúrese de que la URL de su servidor coincida con el dominio configurado en su grupo de clientes de Bridge.Para obtener más información, consulte la sección [Bases de datos](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm#cloud_databases) del tema Publicar un flujo en Tableau Server o Tableau Cloud.
- No se admite ejecutar Tableau Prep Conductor para actualizar flujos de Tableau Prep que se conectan a archivos planos a través de Bridge.Para habilitar las actualizaciones correctas de flujos de Prep Conductor, mueva el archivo plano a una ubicación a la que Tableau Cloud pueda acceder directamente (Google Drive, Box, Dropbox, etc.).
- Algunos conectores, que se detallan en las secciones siguientes, tienen requisitos diferentes cuando se utilizan con Tableau Prep Builder.
- A partir de la versión 2025.3, al conectarse a Tableau Server o Tableau Cloud desde Tableau Prep Builder, ahora puede seleccionar si desea autenticarse mediante el navegador integrado incluido con Tableau Prep o usar el navegador predeterminado para su equipo.Para obtener más información, consulte [Publicar un flujo en Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm#before-you-publish).
- A partir de la versión 2026.3, si tiene activada la configuración de optimización del flujo para Activar todas las funcionalidades de optimización o Permitir federar tablas dentro de la misma conexión de base de datos, Tableau Prep transfiere la mayor parte del trabajo de procesamiento posible directamente al motor de base de datos de origen en lugar de realizarlo en su sistema local o en Tableau Server mediante Hyper.Para obtener más información, consulte [Optimizar el rendimiento del flujo](https://help.tableau.com/current/prep/es-es/prep_optimize_performance.htm).
    
    - **Mantener estas opciones habilitadas cuando**: esté trabajando con tablas de base de datos indexadas y de gran tamaño y desee que Tableau Prep aproveche la indexación nativa y la potencia de cálculo de la base de datos para minimizar el uso de la memoria local y la transferencia de red.
    - **Cambiar a Personalizar o desactivar cuando**:
        
        - Experimenta tiempos de espera de consultas de base de datos o errores de sobrecarga del servidor.
        - Ve resultados de combinación inesperados o errores relacionados con la intercalación en los campos de cadena.
        - Su controlador de base de datos tiene problemas con las subconsultas SQL complejas generadas.

Conectarse a fuentes de datos en la nube con Tableau Server o Tableau Cloud

Puede conectarse a las fuentes de datos en la nube en Tableau Prep de igual forma que en Tableau Desktop. Sin embargo, si quiere publicar flujos que se conecten a fuentes de datos en la nube y ejecutarlos según un programa en su servidor, deberá establecer sus credenciales en Tableau Server o Tableau Cloud.

Puede establecer las credenciales desde la pestaña Configuración en la página Configuración de mi cuenta y se conecta a la entrada de su conector de la nube utilizando estas mismas credenciales.

#### Tableau Prep Builder

Al publicar el flujo, en el cuadro de diálogo Publicar, haga clic en Editar para editar la conexión y, en el menú desplegable Autenticación, seleccione Insertar <credenciales>.

También puede agregar credenciales directamente desde el cuadro de diálogo de publicación (Tableau Prep Builder 2020.1.1 y posteriores) al publicar el flujo y, a continuación, insertarlas automáticamente en el flujo al publicar.Para obtener más información, consulte [Publicar un flujo desde Tableau Prep Builder](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm#Publish).

Si no ha establecido unas credenciales guardadas y selecciona Avisar al usuario en el menú desplegable Autenticación, después de publicar el flujo deberá editar la conexión e introducir las credenciales en la pestaña Conexiones en Tableau Server o Tableau Cloud o el flujo no se podrá ejecutar correctamente.

#### Tableau Prep en la web

En la creación web, puede insertar credenciales desde el menú superior en Archivo > Credenciales de conexión.Para obtener más información, consulte [Publicación de flujos](https://help.tableau.com/current/server/es-es/prep_web_auth.htm#publishing-flows) en la ayuda de Tableau Server.

![El menú Archivo que muestra el submenú Credenciales de conexión, Insertar en flujo publicado para insertar sus credenciales de conexión de datos en un flujo cuando se publica.](/tableau/current/es-es/prep/es-es/Img/prep_embed_credentials.png)

En Tableau Prep Builder 2019.4.1, se agregaron los siguientes conectores de nube y también están disponibles al crear o editar flujos en la web:

- Box
- DropBox
- Google Drive
- OneDrive

Para obtener más información sobre cómo conectarse a sus datos con estos conectores, consulte la entrada de ayuda [conectores](https://help.tableau.com/current/pro/desktop/es-es/exampleconnections_overview.htm) de las páginas de ayuda de Tableau Desktop.

Conectarse a datos de Salesforce

_Compatible con Tableau Prep Builder versión 2020.2.1 y versiones posteriores y al crear flujos en la web a partir de la versión 2020.4 de Tableau Server y Tableau Cloud._

Tableau Prep Builder admite conectarse a los datos mediante el conector de Salesforce, igual que Tableau Desktop, pero con algunas diferencias.

- Tableau Prep Builder admite cualquier tipo de unión de columnas que desee realizar.
- El SQL personalizado se puede crear en Tableau Prep Builder 2022.1.1 o posterior.Los flujos que usan SQL personalizado se pueden ejecutar y los pasos existentes se pueden editar en 2020.2.1 o posterior.
- Actualmente no se admite el uso de una conexión estándar para crear su propia conexión personalizada.
- No puede cambiar el nombre predeterminado de la fuente de datos para que sea algo único o personalizado.
- Si tiene previsto publicar flujos en Tableau Server y desea utilizar las credenciales guardadas, el administrador del servidor deberá configurar Tableau Server con un ID de cliente de OAuth y un secreto en el conector.Para obtener más información, consulte [Cambiar OAuth de Salesforce.com a Credenciales guardadas](https://help.tableau.com/current/server/es-es/config_oauth_sfdc.htm) en la ayuda deTableau Server.
- Para ejecutar la actualización incremental en entradas de flujo que utilizan el conector de Salesforce, debe usar Tableau Prep Builder 2021.1.2 o posterior.Para obtener más información sobre cómo usar la actualización incremental, consulte [Actualizar datos de flujo mediante la actualización incremental](https://help.tableau.com/current/prep/es-es/prep_incremental_refresh.htm).

Tableau Prep importa los datos mediante la creación de una extracción.Actualmente solo se admiten extracciones para Salesforce.La extracción inicial puede tomar algún tiempo en cargar según la cantidad de datos que se incluyan.Verá un temporizador en el paso de entrada mientras se cargan los datos.

Para obtener información general sobre cómo usar el conector de Salesforce, consulte [Salesforce](https://help.tableau.com/current/pro/desktop/es-es/examples_salesforce.htm) en la ayuda de Tableau Desktop y de la creación web.

Conectarse a Salesforce Data Cloud

Puede conectarse a datos que utilizan Salesforce Data Cloud mediante el conector de Salesforce Data Cloud (lanzado en Tableau Cloud en octubre de 2023).Para obtener más información, consulte [Conectar la creación web de Tableau Cloud a Salesforce Data Cloud](https://help.tableau.com/current/online/es-es/config_oauth_sfdc_cdp_online.htm).

Para conectarse a los datos de Salesforce Data Cloud, utilice el conector de Salesforce Data Cloud.El conector de Salesforce Data Cloud reconoce espacios de datos, presenta etiquetas de objetos más claras y funciona con consultas aceleradas.

1. En el panel Conexiones seleccione Salesforce Data Cloud de la lista de conectores del servidor.
2. En cuadro de diálogo Salesforce Data Cloud, haga clic en Iniciar sesión.
3. Inicie sesión en Salesforce usando su nombre de usuario y contraseña.
4. Seleccione Permitir.
5. Cierre el panel Navegador.
6. En Tableau Prep, seleccione un espacio de datos para ver tablas.
7. Seleccione una tabla.

Conectarse a datos de Google BigQuery

Tableau Prep Builder puede conectarse a los datos usando Google BigQuery al igual que Tableau Desktop.

Debe configurar las credenciales para permitir que Tableau Prep se comunique con Google BigQuery.Si planea publicar flujos en Tableau Server o Tableau Cloud, las conexiones de OAuth también deben estar configuradas para esas aplicaciones.

**Nota**: Tableau Prep no es compatible en la actualidad con los atributos de personalización de Google BigQuery.

- [Configurar OAuth para Google](https://help.tableau.com/current/server/es-es/config_oauth_google.htm): Configurar las conexiones de OAuth para Tableau Server.
- [Conexiones de OAuth](https://help.tableau.com/current/online/es-es/protected_auth.htm): configure las conexiones de OAuth para Tableau Cloud.

#### Configure SSL para conectarse a Google BigQuery (solo MacOS)

Si utiliza Tableau Prep Builder en Mac y utiliza un proxy para conectarse a Big Query, deberá modificar la configuración SSL para conectarse a Google BigQuery

**Nota**: No se requiere ningún paso adicional para los usuarios de Windows.

Para configurar SSL para las conexiones OAuth con Google BigQuery, complete los siguientes pasos:

1. Exporte el certificado SSL de su proxy a un archivo, por ejemplo, proxy.cer.Puede encontrar su certificado en `Applications > Utilities > Keychain Access >System > Certificates (under Category)`.
2. Localice la versión de java que está utilizando para ejecutar Tableau Prep Builder.Por ejemplo: `/Applications/Tableau Prep Builder 2020.4.app/Plugins/jre/lib/security/cacerts`
3. Abra el símbolo del sistema de Terminal y ejecute el siguiente comando para su versión de Tableau Prep Builder:
    
    **Nota**: El comando keytool debe ejecutarse desde el directorio que contiene la versión de java que está utilizando para ejecutar Tableau Prep Builder.Es posible que tenga que cambiar de directorio antes de ejecutar este comando.Por ejemplo: `cd /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.1.1/Plugins/jre/bin`.Luego ejecute el comando keytool.
    
    `keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder <version>/Plugins/jre/lib/security/cacerts -storepass changeit`
    
    **Ejemplo**: `keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.4.1/Plugins/jre/lib/security/cacerts -storepass changeit`

Si obtiene una excepción de FileNotFoundException (Acceso denegado) cuando ejecute el comando keytool, intente ejecutar el comando con permisos elevados.Por ejemplo: `sudo keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.4.1/Plugins/jre/lib/security/cacerts -storepass changeit`.

#### Configure y administre sus credenciales de Google BigQuery

Las credenciales que utilice para conectarse a Google BigQuery en el paso de entrada deben coincidir con las configuradas en la pestaña Configuración de la página Configuración de la cuenta para Google BigQuery en Tableau Server o Tableau Cloud.

Si selecciona unas credenciales diferentes o ninguna en la configuración de autenticación al publicar el flujo, este ocasionará un error de autenticación hasta que edite la conexión para el flujo en Tableau Server o en Tableau Cloud.

Para editar las credenciales, haga lo siguiente:

1. En Tableau Server o Tableau Cloud, en la pestaña Conexiones, en la conexión de Google BigQuery, haga clic en Más acciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) .
2. Seleccione Editar conexión.
3. Seleccione las credenciales guardadas que se configuran en la pestaña Configuración de la cuenta en la página Mi cuenta.

#### Iniciar sesión con un archivo de cuenta de servicio (JSON)

_Compatible con Tableau Prep Builder 2021.3.1 y versiones posterioresEl acceso a la cuenta de servicio no está disponible al crear flujos en la web_.

1. Agregue una cuenta de servicio como una credencial guardada.Para obtener más información, consulte [Cambiar OAuth de Google a credenciales guardadas](https://help.tableau.com/current/server/es-es/config_oauth_google.htm).
2. Inicie sesión en Google BigQuery con su correo electrónico o teléfono y luego seleccione Siguiente.
3. En Autenticación, seleccione Iniciar sesión con el archivo de cuenta de servicio (JSON).
4. Indique la ruta del archivo o use el botón Examinar para buscarlo.
5. Haga clic en Iniciar sesión.
6. Especifique su contraseña para continuar.
7. Seleccione Aceptar para que Tableau pueda acceder a sus datos de Google BigQuery.Se le pedirá que cierre el navegador.

#### Iniciar sesión con OAuth

_Compatible con Tableau Prep Builder versión 2020.2.1 y versiones posteriores y al crear flujos en la web a partir de la versión 2020.4 de Tableau Server y Tableau Cloud._

1. Inicie sesión en Google BigQuery con su correo electrónico o teléfono y luego seleccione Siguiente.
2. En Autenticación, seleccione Iniciar sesión con OAuth.
3. Haga clic en Iniciar sesión.
4. Especifique su contraseña para continuar.
5. Seleccione Aceptar para que Tableau pueda acceder a sus datos de Google BigQuery.Se le pedirá que cierre el navegador.

Para obtener más información sobre la configuración y administración de credenciales, consulte:

[Administrar la configuración de su cuenta](https://help.tableau.com/current/pro/desktop/es-es/useracct.htm) en la ayuda de Tableau Desktop y de la creación web.

[Publicar un flujo desde Tableau Prep Builder](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm#Publish) para obtener información sobre la configuración de las opciones de autenticación al publicar un flujo.

[Ver y resolver errores](https://help.tableau.com/current/server/es-es/prep_conductor_monitor_flow.htm#view-and-resolve-errors) para saber cómo resolver errores de conexión en Tableau Server o Tableau Cloud.

Conectarse a Snowflake

_Es compatible con Tableau Prep Builder y Tableau Cloud a partir de la versión 2026.3.1._

Tableau Prep admite la conexión a instancias de Snowflake en redes privadas o que usan Private Link.Al ejecutar flujos de Prep en Tableau Cloud, las consultas se enrutan de forma segura a través de su grupo de clientes de Tableau Bridge en lugar de pasar por internet.

#### Requisitos previos

1. Asegúrese de que el cliente de Tableau Bridge esté configurado para utilizar una agrupación de clientes de Bridge (no la agrupación predeterminada) en Tableau Cloud, en Configuración > Bridge.
2. Añada la dirección del servidor de Snowflake (por ejemplo: privatelink.snowflakecomputing.com) a la Lista de admisión de redes privadas para su agrupación de clientes de Tableau Bridge con nombre.

Para obtener más información, consulte [Configurar agrupaciones](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm).

#### Conectarse y publicar

1. En Tableau Prep Builder, inicie sesión en Tableau Cloud (Servidor > Iniciar sesión).
2. En el panel Conexiones, seleccione Snowflake.A continuación, escriba sus credenciales del servidor y seleccione su base de datos y esquema.
3. Cree el flujo y, a continuación, en el paso de salida, seleccione Guardar salida en como Fuente de datos publicada.
4. En el menú superior, seleccione Servidor > Publicar flujo.
5. En el cuadro de diálogo Publicar flujo, en la sección Conexiones, seleccione Editar.
6. Seleccione la casilla de verificación Conexión directa, inserte sus credenciales y publique el flujo.
7. Abra el flujo en Tableau Cloud y, a continuación, ejecute el flujo.

Conectarse a datos de SAP HANA

_Compatible con Tableau Prep Builder versión 2019.2.1 y versiones posteriores y al crear flujos en la web a partir de la versión 2020.4 de Tableau Server y Tableau Cloud._

Tableau Prep Builder, Tableau Server y Tableau Cloud admiten conectarse a los datos mediante SAP HANA, igual que Tableau Desktop, pero con algunas diferencias.

Conéctese a la base de datos de la misma forma que lo haría en Tableau Desktop.Para obtener más información, consulte [SAP HANA](https://help.tableau.com/current/pro/desktop/es-es/examples_saphana.htm).Después de conectarse y buscar la tabla, arrastre la tabla al lienzo para comenzar a crear su flujo.

**Nota**: Este conector requiere Tableau Server 2019.2 o versiones posteriores para ejecutar el flujo según un programa.Si está utilizando una versión de Server anterior, puede actualizar los datos de flujo mediante la interfaz de línea de comandos.Para obtener más información sobre cómo ejecutar flujos desde la línea de comandos, consulte [Actualizar los archivos de salida del flujo desde la línea de comandos](https://help.tableau.com/current/prep/es-es/prep_run_commandline.htm).Para obtener más información sobre la compatibilidad de las versiones, consulte la sección sobre [Compatibilidad de versiones con Tableau Prep](https://help.tableau.com/current/prep/es-es/prep_conductor_compatibility.htm).

- Si la base de datos de SAP HANA incluye variables y parámetros, deberá establecer estos valores en la sección Variables y parámetros de la pestaña Configuración del paso de entrada.Para versiones anteriores de Tableau Prep (2026.1 y anteriores), vaya a la pestaña Variables y parámetros en el paso de entrada.
- La conexión a fuentes de datos de SAP HANA que utilizan valores de variables y parámetros solo se admite para fuentes de datos en tiempo real.Esta opción no es compatible con las fuentes de datos publicadas de SAP HANA.
- A partir de la versión 2026.2 de Tableau Cloud, puede conectarse a fuentes de datos de SAP HANA locales que incluyan variables y parámetros a través de Tableau Bridge.
- A partir de la versión 2019.2.2 de Tableau Prep Builder y en la web a partir de la versión 2020.4.1, puede usar SQL inicial para consultar su conexión.Si tiene varios valores para una variable, puede seleccionar el valor que necesita de una lista desplegable.

**Introducir variables y parámetros**

1. Conectarse a su fuente de datos de SAP HANA.
2. En el panel Entrada, en la pestaña Configuración, seleccione las variables y los operandos que desea usar.
    
    ![Entrada de SAP HANA para parámetros y variables](/tableau/current/es-es/prep/es-es/Img/prep_SAPHANA_262.png)
    
    En versiones anteriores (2026.1 y anteriores), seleccione la pestaña Variables y parámetros y, a continuación, seleccione las variables y los operandos que desee utilizar.
    
    ![Si tiene varios valores para una variable, puede seleccionar el valor que necesita de una lista desplegable.](/tableau/current/es-es/prep/es-es/Img/prep_SAPHANA.png)
3. Seleccione entre una lista de valores preestablecidos o introduzca valores personalizados para consultar su base de datos y devolver los valores que necesite, o añadir variables adicionales.Para añadir variables, haga clic en el botón ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) de la sección Variables y seleccione una variable y un operando y, a continuación, introduzca un valor personalizado.
    
    ![Agregar valores adicionales haciendo clic en el signo Más en la sección Variables y seleccionar una variable, un operando y escribiendo un valor personalizado.](/tableau/current/es-es/prep/es-es/Img/prep_SAPHANA2.png)

Conectarse a archivos espaciales y bases de datos

_Compatible con Tableau Prep Builder versión 2020.4.1 y versiones posteriores y al crear flujos en la web a partir de la versión 2020.4 de Tableau Server y Tableau Cloud._

Puede conectarse a archivos espaciales y fuentes de datos espaciales en Tableau Prep Builder o al crear o editar flujos en la web.

**Nota**: Actualmente no se admiten tipos de archivo .shp en la web.Si necesita conectarse a este tipo de archivo, conéctelo en Tableau Prep Builder y, a continuación, publique el flujo en el servidor.

Tableau Prep admite los siguientes tipos de conexión:

- Formatos de archivos espaciales
    - Tableau Prep Builder: archivos de forma Esri, bases de datos geográficas de archivos Esri, KML, TopoJSON, GeoJSON, extracciones, MapInfo MID/MIF, TAB y archivos de forma comprimidos.
    - Tableau Server y Tableau Cloud: archivos de forma comprimidos, KML, TopoJSON, GeoJSON, bases de datos geográficas de archivos Esri y extracciones.
- Bases de datos espaciales (Amazon Redshift, Microsoft SQL Server, Oracle y PostgreSQL).

A partir de la versión 2026.1, puede crear campos calculados mediante funciones espaciales y unir datos espaciales en el paso de unión de columnas a través del operador de intersección.Para obtener más información, consulte [Crear cálculos espaciales y uniones](https://help.tableau.com/current/prep/es-es/prep_spatial_calculations_and_joins.htm).

También puede combinar tablas espaciales con tablas no espaciales utilizando una unión de columnas estándar y datos espaciales de salida en un archivo de extracción (.hyper).Actualmente no se pueden visualizar datos espaciales en una vista de mapa en Tableau Prep.

#### Operaciones de limpieza admitidas

Cuando se trabaja con datos de archivos espaciales, no se admiten algunas operaciones de limpieza.Solo las siguientes operaciones de limpieza están disponibles en Tableau Prep cuando se trabaja con datos de archivos de forma.

- Filtros: solo para eliminar valores nulos o desconocidos
- Cambiar nombre del campo
- Duplicar campo
- Mantener solamente el campo
- Eliminar campo
- Crear campo calculado

#### Antes de conectarse

Antes de conectarse a archivos espaciales, asegúrese de que los siguientes archivos se encuentran en el mismo directorio:

- **Archivos de forma Esri**: la carpeta debe contener archivos .shp, .shx, .dbf, and .prj además de archivos .zip del archivo de forma Esri.
- **Bases de datos geográficos de archivos ESRI**: la carpeta debe contener la base de datos geográficos de archivos .gdb o el .zip de la base de datos geográficos de archivos .gdb.
- **Archivos KML**: la carpeta debe contener el archivo .kml.(No se necesita ningún otro archivo).
- **Archivos GeoJSON**: la carpeta debe contener el archivo .geojson (no se necesita ningún otro archivo).
- **Archivos TopoJSON**: la carpeta debe contener el archivo .json o .topojson.(No se necesita ningún otro archivo).

#### Conectarse a archivos espaciales

1. Aplique una de las siguientes opciones:
    
    - Abra Tableau Prep Builder y haga clic en el botón Añadir conexión![Un botón para agregar una conexión de datos.](/tableau/current/es-es/prep/es-es/Img/prep_addconnection.png).
    - Abra Tableau Server o Tableau Cloud.En el menú Explorar, haga clic en Nuevo > Flujo.
2. En la lista de conectores, seleccione Archivo espacial.
    
    A los campos espaciales se les asigna el tipo de datos espaciales y no se pueden cambiar.Si los campos proceden de un archivo espacial, al campo se le asigna un nombre de campo predeterminado de "Geometría".Si los campos proceden de una base de datos espacial, se muestran los nombres de campo de base de datos.Si Tableau no puede determinar el tipo de datos, el campo se muestra como "Nulo".
    
    ![Tableau Prep con datos espaciales.](/tableau/current/es-es/prep/es-es/Img/prep_spatial.png)

Conectarse mediante ODBC

_Compatible con Tableau Prep Builder 2019.2.2 y versiones posteriores.Este tipo de conector aún no se admite al crear flujos en la web._

Si necesita conectarse a fuentes de datos que no aparecen en el panel Conexiones, puede hacerlo a cualquier fuente de datos mediante el conector Otras bases de datos (ODBC) que admite el estándar SQL e implementa la API ODBC.La conexión a los datos usando el conector Otras Bases de Datos (ODBC) funciona de manera similar a en Tableau Desktop, sin embargo, hay algunas diferencias:

- Solo puede conectarse utilizando la opción DSN (nombre de la fuente de datos).
- Para publicar y ejecutar su flujo en Tableau Server, el servidor debe estar configurado usando un DSN compatible.
    
    **Nota**: Actualmente no se admiten los flujos que se ejecutan desde la línea de comandos que incluyen el conector Otras bases de datos (ODBC).
- Existe una única experiencia de conexión tanto para Windows como para MacOS.No se admite la solicitud de atributos de conexión para controladores ODBC (Windows).
- Tableau Prep Builder solo admite controladores de 64 bits.

#### Antes de conectarse

Para conectarse a sus datos utilizando el conector Otras bases de datos (ODBC), debe instalar el controlador de la base de datos y configurar su DSN (nombre de la fuente de datos).Para publicar y ejecutar flujos en el Tableau Server, el servidor también debe estar configurado con el DSN correspondiente.

> [!IMPORTANT]
> 
> **Importante**: Tableau Prep Builder solo admite controladores de 64 bits.Si ya tiene un controlador de 32 bits configurado, es posible que tenga que desinstalarlo y luego instalar la versión de 64 bits si el controlador no permite que ambas versiones se instalen al mismo tiempo.

1. Cree un DSN utilizando el Administrador de fuentes de datos ODBC (64 bits) (Windows) o la utilidad Administrador ODBC (MacOS).
    
    Si no tiene la utilidad instalada en su Mac, puede descargar una desde ([www.odbcmanager.net](http://www.odbcmanager.net/), por ejemplo) o bien editar manualmente el archivo odbc.ini.
2. En el Administrador de fuentes de datos ODBC (64 bits) (Windows) o en la utilidad ODBC Manager (MacOS), añada una nueva fuente de datos, seleccione el controlador para la fuente de datos y haga clic en Finalizar.
    
    ![Lista de controladores para configurar una nueva fuente de datos en Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_odbc_driver_setup.png)
3. En el cuadro de diálogo Configuración del controlador ODBC, introduzca la información de configuración, como el nombre del servidor, el puerto, el nombre de usuario y la contraseña.Haga clic en Probar (si su cuadro de diálogo tiene esa opción) para verificar que su conexión está configurada correctamente y, a continuación, guarde la configuración.
    
    **Nota**: Tableau Prep Builder no admite la solicitud de atributos de conexión, por lo que debe configurar esta información al configurar el DNS.
    
    Este ejemplo muestra el diálogo de configuración para un conector MySQL.
    
    ![Ventana de configuración de fuente de datos del conector MySQL.](/tableau/current/es-es/prep/es-es/Img/prep_odbc_driver_setup2.png)

#### Conectarse usando otras bases de datos (ODBC)

1. Abra Tableau Prep Builder y haga clic en el botón Añadir conexión![Un botón para agregar una conexión de datos.](/tableau/current/es-es/prep/es-es/Img/prep_addconnection.png).
2. En la lista de conectores, seleccione Otras bases de datos (ODBC).
3. En el cuadro de diálogo Otras bases de datos (ODBC), seleccione un DSN de la lista desplegable e introduzca el nombre de usuario y la contraseña.A continuación, haga clic en Iniciar sesión.
    
    ![Ventana de inicio de sesión en otras bases de datos.](/tableau/current/es-es/prep/es-es/Img/prep_ODBC_signin.png)
4. En el panel Conexiones, seleccione su base de datos de la lista desplegable.
    
    ![Lista de conexiones de otras bases de datos de Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_ODBC_connection.png)

Conectarse a los datos de Microsoft Excel y limpiarlos con el intérprete de datos

_Compatible solo con conexiones directas de Microsoft Excel.El intérprete de datos no está disponible actualmente para archivos de Excel almacenados en unidades en la nube._

**Nota**: No se admite la ejecución de Tableau Prep Conductor para actualizar flujos de Tableau Prep que se conectan a archivos planos a través de Bridge.Para habilitar las actualizaciones correctas de flujos de Prep Conductor, mueva el archivo plano a una ubicación a la que Tableau Cloud pueda acceder directamente (Google Drive, Box, Dropbox, etc.).

Si trabaja con archivos de Microsoft Excel, puede usar el intérprete de datos para detectar subtablas en sus datos y eliminar información superflua para ayudarle a preparar los datos para su análisis.Al activarse, el intérprete de datos detecta estas subtablas y las muestra como nuevas tablas en la sección Tablas del panel Conexiones.A continuación, puede arrastrarlas al panel de flujo.

Si desactiva el intérprete de datos, estas tablas se eliminan del panel Conexiones.Si estas tablas ya están listas para usarse en el flujo, se producirá un error en el flujo debido a los datos que faltan.

**Nota**: Actualmente, el intérprete de datos únicamente detecta subtablas en hojas de cálculo de Excel y no admite la especificación de la fila inicial para archivos de texto y hojas de cálculo.Además, las tablas que el intérprete de datos detectó no se incluyen en los resultados de búsqueda de la Unión de caracteres comodín.

El ejemplo siguiente muestra los resultados de usar el intérprete de datos en una hoja de cálculo de Excel en el panel Conexiones.El intérprete de datos ha detectado dos subtablas adicionales.

<table><tbody><tr><th>Antes del intérprete de datos</th><th>Después del intérprete de datos</th></tr><tr><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_DIbefore.png" alt="La casilla de verificación Usar intérprete de datos en el panel Conexiones en Tableau Prep."></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_DIafter.png" alt="Los resultados del Intérprete de datos se muestran en la sección Tablas del panel Conexiones en Tableau Prep, mostrando una lista de subtablas encontradas."></td></tr></tbody></table>

Para usar el intérprete de datos, siga estos pasos:

1. Seleccione Conectarse a datos y elija Microsoft Excel.
2. Seleccione el archivo y haga clic en Abrir.
3. Active la casilla de verificación Usar el intérprete de datos.
4. Arrastre la nueva tabla al panel **de flujo** para incluirlo en el flujo.Para eliminar la tabla antigua, haga clic con el botón derecho en el paso de entrada de la tabla antigua y seleccione Eliminar.

## Conectarse usando conectores personalizados

Cuando Tableau Prep no proporciona un conector integrado para sus datos basados en ODBC y JDBC, puede usar un conector personalizado.Puede:

- Utilizar un conector creado por socios.Para obtener más información sobre los conectores de Exchange, consulte [Utilizar conectores creados por socios](#partner_connect).
- Utilizar un conector personalizado creado con el SDK de Tableau ConnectorEl SDK de Connector proporciona herramientas para crear un conector personalizado para datos basados en ODBC o JDBC.Para obtener más información, consulte [Conectores creados con el SDK de Tableau Connector](https://help.tableau.com/current/pro/desktop/es-es/examples_connector_sdk.htm) en la ayuda de Tableau Desktop.

Los conectores personalizados para datos basados en ODBC y JDBC son compatibles con la versión 2020.4.1 y posteriores de Tableau Prep Builder.

Para obtener más información sobre el desarrollo de conectores, consulte [Ejecutar su conector (en inglés)](https://tableau.github.io/connector-plugin-sdk/docs/run-taco).

Algunos conectores personalizados requieren la instalación de un controlador adicional.Si se le solicita durante el proceso de conexión, siga las indicaciones para descargar e instalar el controlador necesario.Actualmente, los conectores personalizados no se pueden utilizar con Tableau Cloud.

#### Utilizar conectores creados por socios

Los conectores creados por socios u otros conectores personalizados están disponibles en el panel Conectar.Estos conectores se enumeran en Conexiones adicionales y también están disponibles en la página [Conectores de Tableau Exchange](https://extensiongallery.tableau.com/connectors).

1. Haga clic en Conexiones en el panel izquierdo.
2. Desde la sección Conectores adicionales del panel Conectar, haga clic en el conector que desea utilizar.
3. Haga clic en Instalar y reiniciar Tableau.
    
    Después de instalar el conector, aparece en la sección **A un servidor** del panel Conectar.

**Nota**: Si recibe una advertencia de que los conectores no se pueden cargar, instale el archivo .taco que necesita desde la página [Conectores de Tableau Exchange](https://extensiongallery.tableau.com/connectors).Si se le solicita que instale los controladores, vaya a [Tableau Exchange](https://extensiongallery.tableau.com/connectors) para obtener instrucciones y ubicaciones de descarga de controladores.

## Conectarse a fuentes de datos publicadas

Las fuentes de datos publicadas son aquellas que puede compartir con otros.Cuando desee que una fuente de datos esté disponible para otros usuarios, puede publicarla desde Tableau Prep Builder (versión 2019.3.1 y posteriores) a Tableau Server o Tableau Cloud, o como resultado de su flujo.

Puede usar una fuente de datos publicada como fuente de datos de entrada para su flujo, ya sea que esté trabajando en Tableau Prep Builder o en la web.

**Nota**: Cuando se publica un flujo que incluye una fuente de datos publicada como entrada, se asigna al editor como propietario predeterminado del flujo.Cuando el flujo se ejecuta, utiliza al propietario del mismo para la cuenta Ejecutar como .Para obtener más información sobre la cuenta Ejecutar como, consulte [Ejecutar como cuenta de servicio](https://help.tableau.com/current/server/es-es/runas.htm).Solo el Administrador del sitio o del servidor puede cambiar el propietario del flujo en Tableau Server o Tableau Cloud y solo a sí mismos.

Tableau Prep Builder admite:

- Fuentes de datos publicadas que incluyen funciones o filtros de usuario a partir de Tableau Prep Builder 2021.1.3.
- Conexiones a un solo servidor y sitio.No se admite iniciar sesión en un servidor diferente o en el mismo servidor y un sitio diferente.Debe utilizar el mismo servidor o la misma conexión de sitio para hacer lo siguiente:
    
    - Conéctese a la fuente de datos publicada.
    - Publique la salida de flujo en Tableau Server o Tableau Cloud.
    - Programe el flujo para que se ejecute en Tableau Server o Tableau Cloud.
    
    Si su flujo usa fuentes de datos publicadas y cierra sesión en el servidor, esto interrumpe la conexión del flujo.El flujo tendrá un estado de error y no podrá ver los datos de la fuente de datos publicada en el panel de perfil o la cuadrícula de datos.

**Nota:** Tableau Prep Builder no admite fuentes de datos publicadas que incluyan datos multidimensionales (cubos), conexiones de varios servidores o fuentes de datos publicadas con tablas relacionadas.

Tableau Server Y Tableau Cloud admiten:

- Fuentes de datos publicadas con filtros de usuario o funciones a partir de Tableau Server y Tableau Cloud 2021.2.
- Crear o editar un flujo en la web usando una fuente de datos publicada (Tableau Server o Tableau Cloud 2020.4 y posteriores)
- Conectarse a fuentes de datos publicadas (Tableau Server y Tableau Cloud 2019.3 y posteriores)
    
    **Nota:** Es posible que las versiones anteriores de Tableau Server no admitan todas las funciones de la fuente de datos publicada.

#### Acerca de las credenciales y los permisos:

- Debe tener asignada una función de Explorer o superior en el sitio de Server en el que ha iniciado sesión para conectarse a las fuentes de datos publicadas.Solo los usuarios Creator pueden crear o editar flujos en la web.Para obtener más información acerca de los roles de sitio, consulte [Establecer los roles de sitio del usuario](https://help.tableau.com/current/server/es-es/users_site_roles.htm) en la ayuda de Tableau Server.
- En Tableau Prep Builder, el acceso a la fuente de datos está autorizado según la identidad del usuario que inició sesión en el servidor.Verá solo los datos a los que tiene acceso.
- En la creación web de Prep (Tableau Server y Tableau Cloud), el acceso a la fuente de datos también está autorizado según la identidad del usuario que inició sesión en el servidor.Verá solo los datos a los que tiene acceso.
    
    Sin embargo, cuando ejecuta el flujo manualmente o mediante un programa, el acceso a la fuente de datos se autoriza en función de la identidad del propietario del flujo.El último usuario en publicar un flujo se convierte en el nuevo propietario del flujo.
- Los administradores del sitio y del servidor pueden cambiar el propietario del flujo, pero solo para ellos mismos.
- Las credenciales deben estar insertadas para conectarse a la fuente de datos publicada.
    
    **Consejo:** Si las credenciales no están insertadas en la fuente de datos, actualice la fuente de datos para incluir las credenciales insertadas.

### Usar fuentes de datos publicadas en su flujo

Para conectarse a una fuente de datos publicada y usarla en su flujo, siga las instrucciones que correspondan a su versión de Tableau Prep:

Tableau Prep Builder 2020.2.2 y versiones posteriores y en la web

Puede conectarse a fuentes de datos publicadas, etc. que se almacenan en Tableau Server o Tableau Cloud directamente desde el panel Conectar.Si tiene habilitado [Data Management](https://www.tableau.com/es-es/products/add-ons/data-management) de Tableau Catalog, también puede buscar y conectarse a bases de datos y tablas y ver o filtrar por metadatos sobre las fuentes de datos, como descripciones, advertencias de calidad de datos y certificaciones.

(Para obtener más información sobre Tableau Catalog, consulte "Acerca de Tableau Catalog" en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm)).

1. Abra Tableau Prep Builder y haga clic en el botón Añadir conexión![Un botón para agregar una conexión de datos.](/tableau/current/es-es/prep/es-es/Img/prep_addconnection.png).
    
    En la creación web, en la página de inicio, haga clic en Crear > Flujo o en la página Explorar, haga clic en Nuevo > Flujo.Después, haga clic en Conectar a datos.
2. En el panel Conectar, en Buscar por datos, seleccione Tableau Server.
    
    ![Conexión de Tableau Prep a Tableau Server.](/tableau/current/es-es/prep/es-es/Img/prep_SearchDataCatalog.png)
3. Inicie sesión para conectarse a su servidor o sitio.
    
    En la creación web, se abre el cuadro de diálogo Buscar datos del servidor en el que ha iniciado sesión.A partir de la versión 2025.3, también puede seleccionar el método de autenticación del servidor (navegador integrado o navegador predeterminado).Para obtener más información, consulte [Publicar un flujo en Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm#before-you-publish).
4. En el cuadro de diálogo Buscar, encuentre una lista de las fuentes de datos publicadas disponibles.Utilice la opción de filtro para filtrar por tipo de conexión y fuentes de datos certificadas.
5. Seleccione la fuente de dtos que desea utilizar y, a continuación, haga clic en Conectar.
    
    Si no tiene permiso para conectarse a una fuente de datos , la fila y el botón Conectar aparecen atenuados.
    
    **Nota:** El menú desplegable Tipo de contenido no se muestra si no tiene habilitado Data Management con Tableau Catalog.Solo las fuentes de datos publicadas se muestran en la lista.
    
    ![Panel Buscar datos con el tipo de contenido de fuentes de datos seleccionado.](/tableau/current/es-es/prep/es-es/Img/prep_SearchDataCatalog2.png)
6. La fuente de datos se añade al panel de flujo.En el panel Conexiones, puede seleccionar fuentes de datos adicionales o utilizar la opción de búsqueda para encontrar la fuente de datos que necesita y arrastrarla hasta el panel de flujo para crear su flujo.La pestaña Tableau Server del panel de entrada muestra detalles sobre la fuente de datos publicada.
    
    ![Un flujo de Tableau Prep que muestra una lista de fuentes de datos que se pueden buscar en el panel Conexiones.](/tableau/current/es-es/prep/es-es/Img/prep_dai_metadata.png)
7. (Opcional) Si tiene habilitado Data Management con Tableau Catalog, utilice el menú desplegable Tipo de contenido para buscar bases de datos y tablas.
    
    ![Panel Buscar datos con el tipo de contenido de fuentes de datos seleccionado.](/tableau/current/es-es/prep/es-es/Img/prep_SearchDataCatalog3.png)
    
    Puede usar la opción de filtro en la esquina superior derecha para filtrar los resultados por tipo de conexión, advertencias de calidad de datos y certificaciones.
    
    ![Una barra de búsqueda con filtros para el tipo de conexión, advertencias de calidad de los datos y certificación.](/tableau/current/es-es/prep/es-es/Img/prep_connectto_filter.png)

Tableau Prep Builder 2020.2.1 y anteriores

1. Abra Tableau Prep Builder y haga clic en el botón Añadir conexión![Un botón para agregar una conexión de datos.](/tableau/current/es-es/prep/es-es/Img/prep_addconnection.png).
2. En la lista de conectores, seleccione Tableau Server.
    
    ![El panel Tableau Prep Connect que muestra la conexión de Tableau Server resaltada.](/tableau/current/es-es/prep/es-es/Img/prep_connect_dai.png)
3. Inicie sesión para conectarse a su servidor o sitio.
4. Seleccione su fuente de datos o utilice la opción de búsqueda para encontrar su fuente de datos y arrástrela al panel de flujo para iniciar el flujo.La pestaña Tableau Server del panel de entrada muestra detalles sobre la fuente de datos publicada.
    
    ![Un flujo de Tableau Prep que muestra una lista de fuentes de datos que se pueden buscar en el panel Conexiones.](/tableau/current/es-es/prep/es-es/Img/prep_dai_metadata.png)

## Conectarse a conexiones virtuales

_Compatible con Tableau Prep Builder 2021.4.1 y posteriores y en Tableau Server y Tableau Cloud versión 2021.4 y posteriores.Data Management es necesario para utilizar esta función._

Puede conectarse a los datos mediante conexiones virtuales para sus flujos.Las conexiones virtuales son un recurso que se puede compartir y que proporciona un punto de acceso central a los datos.

#### Consideraciones al conectarse a conexiones virtuales:

- Las credenciales de la base de datos están integradas en la conexión virtual.Solo necesita iniciar sesión en su servidor para acceder a las tablas en la conexión virtual.
- Las directivas de datos que aplican seguridad a nivel de fila se pueden incluir en la conexión virtual.Solo se muestran las tablas, los campos y los valores a los que tiene acceso cuando trabaja con sus flujos y los ejecuta.
- La seguridad de nivel de fila en conexiones virtuales no se aplica a la salida de flujo.Todos los usuarios con acceso a la salida de flujo ven los mismos datos.
- No se admiten SQL personalizado ni SQL inicial.
- Los parámetros no son compatibles.Para obtener más información sobre el uso de parámetros en su flujo, consulte [Crear y usar parámetros en flujos](https://help.tableau.com/current/prep/es-es/prep_parameters.htm).

Para obtener más información sobre las conexiones virtuales y las pol´tiicas de datos, consulte la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/dm_vconn_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/dm_vconn_overview.htm).

1. Abra Tableau Prep Builder y haga clic en el botón Añadir conexión![Un botón para agregar una conexión de datos.](/tableau/current/es-es/prep/es-es/Img/prep_addconnection.png).
    
    En la creación web, en la página de inicio, haga clic en Crear > Flujo o en la página Explorar, haga clic en Nuevo > Flujo.Después, haga clic en Conectar a datos.
2. En el panel Conectar, en Buscar por datos, seleccione Tableau Server.
    
    ![Conexión de Tableau Prep a Tableau Server.](/tableau/current/es-es/prep/es-es/Img/prep_SearchDataCatalog.png)
3. Inicie sesión para conectarse a su servidor o sitio.
    
    En la creación web, se abre el cuadro de diálogo Buscar datos del servidor en el que ha iniciado sesión.
4. Haga clic en Escribir todo.
    
    ![](/tableau/current/es-es/prep/es-es/Img/prep_search_vconn.png)
5. Seleccione Conexiones virtuales.
    
    ![](/tableau/current/es-es/prep/es-es/Img/prep_select_vconn.png)
6. Seleccione la fuente de dtos que desea utilizar y, a continuación, haga clic en Conectar.
7. La fuente de datos se añade al panel de flujo.En el panel Conexiones, puede seleccionar de la lista de tablas incluidas en la conexión virtual y arrastrarlas al panel de flujo para comenzar su flujo.
    
    ![Vista previa de tablas y datos de Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_virtual_connections3.png)

**Nota**: Si ve operaciones de Cambio de nombre en el panel Cambios cuando se conecta a una conexión virtual, no las elimine.Tableau Prep genera automáticamente estas operaciones para asignar y mostrar el nombre fácil de usar del campo.

## Conectarse a extracciones de datos de Tableau

Puede conectarse a una extracción de datos como entrada a su flujo de datos.Las extracciones son subconjuntos de datos guardados que puede crear mediante el uso de filtros y la configuración de otros límites.Las extracciones se guardan como archivos .hyper.

Para obtener más información sobre el uso de extracciones con Tableau Prep Builder, consulte [Guardar y compartir el trabajo](https://help.tableau.com/current/prep/es-es/prep_save_share.htm).

## Conectarse a los datos a través de Tableau Catalog

Ahora, si tiene habilitado [Data Management](https://www.tableau.com/es-es/products/add-ons/data-management) con Tableau Catalog, también puede buscar y conectarse a bases de datos y tablas almacenadas en Tableau Server o Tableau Cloud.

Para obtener más información sobre Tableau Catalog, consulte "Acerca de Tableau Catalog" en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm).

## Otras opciones de conexión

Cuando se conecta, también puede ver las siguientes opciones, según la conexión que elija.

### Usar SQL personalizado para conectarse a datos

Si conoce exactamente la información que necesita de una base de datos y sabe cómo escribir consultas SQL, puede usar consultas SQL personalizadas para conectarse a datos como en Tableau Desktop.Puede utilizar SQL personalizado para unir en filas los datos en todas las tablas, redistribuir los campos para efectuar uniones entre bases de datos, reestructurar o reducir el tamaño de los datos para llevar a cabo análisis, etc.

1. Conéctese a la fuente de datos y, en el panel Conexiones, en el campo Base de datos, seleccione una base de datos.
2. Haga clic en el vínculo SQL personalizado para abrir la pestaña SQL personalizado.
    
    ![La pestaña SQL personalizada en un paso de entrada de flujo de Tableau Prep donde puede escribir una consulta SQL para conectarse a los datos.](/tableau/current/es-es/prep/es-es/Img/prep_custom_sql.png)
3. Escriba o pegue la consulta en el cuadro de texto y, a continuación, haga clic en Ejecutar para ejecutar la consulta.
    
    ![La pestaña SQL personalizado en un paso de entrada de flujo de Tableau Prep que muestra un ejemplo de consulta SQL.](/tableau/current/es-es/prep/es-es/Img/prep_custom_SQL2.png)
4. Agregue un paso de limpieza en el panel de flujo para ver que solo se agregan campos relevantes de la consulta SQL personalizada al flujo.

### Usar SQL inicial para consultar sus conexiones

_Compatible con Tableau Prep Builder versión 2019.2.2 y versiones posteriores y al crear flujos en la web a partir de la versión 2020.4.1._

Puede especificar un comando SQL inicial que se ejecutará cuando se establezca una conexión compatible con una base de datos.Por ejemplo, al conectarse a Amazon Redshift, puede introducir una instrucción SQL para aplicar un filtro al conectarse a la base de datos, igual que si añadiera filtros en el paso de entrada.El comando SQL se aplicará antes de que los datos se muestren y carguen en Tableau Prep.

A partir de la versión 2020.1.3 de Tableau Prep Builder y en la web, también puede incluir parámetros para pasar los datos de nombre de la aplicación, versión y nombre del flujo para incluir los datos de seguimiento cuando consulte su fuente de datos.

### Ejecutar el SQL inicial

Para actualizar sus datos y ejecutar el comando SQL inicial, realice una de las siguientes acciones:

- Cambie el comando SQL inicial y actualice el paso de entrada restableciendo la conexión.
- Ejecute el flujo.El comando SQL inicial se ejecuta antes de procesar todos los datos.
- Ejecute el flujo en Tableau Server o Tableau Cloud.El SQL inicial se ejecuta cada vez que se ejecuta el flujo, como parte de la experiencia de carga de datos.

**Nota**: [Data Management](https://www.tableau.com/es-es/products/add-ons/data-management) es necesario para ejecutar su flujo siguiendo un programa en Tableau Server o Tableau Cloud.Para obtener más información sobre Data Management, consulte [Acerca de Data Management](https://help.tableau.com/current/server/es-es/dm_overview.htm).

![Un formulario para conectarse a Amazon Redshift.](/tableau/current/es-es/prep/es-es/Img/prep_initialSQL.png)

1. En el panel Conexiones, seleccione un conector de la lista que admita SQL inicial.
2. Haga clic en el enlace Mostrar SQL inicial para ampliar el cuadro de diálogo e introducir las instrucciones SQL.

### Incluir parámetros en una declaración de SQL inicial

_Compatible con Tableau Prep Builder versión 2020.1.3 y versiones posteriores y al crear flujos en la web a partir de la versión 2020.4.1._

Puede pasar los siguientes parámetros a su fuente de datos para añadir detalles adicionales sobre su aplicación, versión y nombre de flujo de Tableau Prep.Los parámetros TableauServerUser y TableauServerUserFull no se admiten actualmente.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Parámetro</th><th>Descripción</th><th>Valor devuelto</th></tr><tr><td>TableauApp</td><td>La aplicación que se utiliza para acceder a su fuente de datos.</td><td><p>Prep Builder</p><p>Prep Conductor</p></td></tr><tr><td>TableauVersion</td><td>El número de versión de la aplicación.</td><td><p><span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>: Devuelve la versión exacta.Por ejemplo: 2020.4.1.</p><p>Tableau Prep Conductor: devuelve la versión principal del servidor donde está habilitado Tableau Prep Conductor.Por ejemplo: 2020.4</p></td></tr><tr><td>FlowName</td><td>El nombre del archivo .tfl en <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span></td><td>Ejemplo: Entertainment Data_Cleaned</td></tr></tbody></table>

## Otros artículos de esta sección