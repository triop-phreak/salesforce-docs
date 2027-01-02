---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 172c1a1a1717a2ba8ba98c20e5788248ebf15069ddfdf0046f1d41fe7a69640f
title: SAP HANA
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_saphana.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_saphana.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb78b7b2532cbe8271ba6204981e5fab971121f2a0fed21f04b1631cf809813f
description: Connect Tableau to an SAP HANA database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# SAP HANA

En este artículo se describe cómo conectar Tableau a una base de datos de SAP HANA y cómo configurar la fuente de datos.

**Nota:** Este conector utiliza controladores JDBC para Mac, Linux y Windows.Utilice la versión 2.7.15 o posterior del controlador JDBC para evitar problemas de conexión.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- ¿Va a establecer una conexión de un solo nodo o de varios nodos?
    - SingleNode: nombre del servidor de la base de datos y número de puerto.
    - Multinodo: nombre del servidor de base de datos, nombre de host y números de puerto.

- Autenticación:
    - Autenticación de Windows (solo Windows)
    - Kerberos (solo Mac)
    - Nombre de usuario y contraseña
    - OAuth 2.0/OIDC.Para obtener más información sobre cómo configurar esto, consulte [Configurar OAuth externo para SAP HANA](https://help.tableau.com/current/pro/desktop/es-es/config_oauth_hana.htm).
- ¿Va a conectarse a un servidor SSL?
- (Opcional) Ejecutar instrucción SQL inicial cada vez que Tableau se conecta

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione SAP HANA.
    
    1. Seleccione el tipo de conexión:
        
        - Nodo único: escriba el nombre del servidor donde se aloja la base de datos a la que desea conectarse y el número de puerto si usa un puerto no predeterminado.
        - Varios nodos: escriba el nombre de host y el número de puerto de cada servidor, separados por una coma.Por ejemplo:
            
            `host1:30015,host2:30015,host3:30015`
    2. Seleccione cómo iniciar sesión en el servidor:
        
        **Windows**:
        
        - Seleccione Usar autenticación de Windows si su entorno es compatible con el inicio de sesión único (SSO).
        - Seleccione Usar un nombre de usuario y contraseña específicos si el servidor está protegido mediante contraseña y no se encuentra en un entorno Kerberos, deberá especificar el nombre de usuario y la contraseña.
        - Seleccione Iniciar sesión con OAuth para usar OAuth 2.0/OIDC para federar la identidad de un IdP externo a HANA y seleccione la opción Proveedor de OAuth que usted configuró.Para obtener más información sobre cómo configurar esto, consulte [Configurar OAuth externo para SAP HANA](https://help.tableau.com/current/pro/desktop/es-es/config_oauth_hana.htm).
        
        **Mac:**
        
        - Seleccione Kerberos
        - Seleccione Usar un nombre de usuario y una contraseña específicos.
        - Seleccione Iniciar sesión con OAuth para usar OAuth 2.0/OIDC para federar la identidad de un IdP externo a HANA y seleccione la opción Proveedor de OAuth que usted configuró.Para obtener más información sobre cómo configurar esto, consulte [Configurar OAuth externo para SAP HANA](https://help.tableau.com/current/pro/desktop/es-es/config_oauth_hana.htm).
    3. Seleccione la opción Requerir SSL al conectarse a un servidor SSL.
    4. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
    5. Seleccione Iniciar sesión.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En la lista desplegable Esquema, seleccione el icono de búsqueda o bien escriba el nombre del esquema en el cuadro de texto, seleccione el icono de búsqueda y, luego, seleccione el esquema.
    3. En el cuadro de texto Tabla, seleccione el icono de búsqueda, o bien escriba el nombre de la tabla, seleccione el icono de búsqueda y, luego, seleccione la tabla.
        
        Tableau Desktop también admite la conexión a funciones de tabla de SAP HANA, esta opción aparece en Procedimientos almacenados en el panel izquierdo de la página de fuente de datos.
    4. Arrastre la tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.
        
        La visualización predeterminada son las etiquetas de columna.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).
        
        Nota: Al crear una combinación automática con una vista analítica, si una de las tablas contiene variables asegúrese de que se sitúe a la izquierda.De lo contrario, es posible que la combinación no devuelva los resultados esperados.

## Iniciar sesión en un equipo Mac

Al usar Tableau Desktop en un Mac, cuando especifique el nombre de servidor para conectarse, use un nombre de dominio completamente calificado, como por ejemplo, mydb.test.ourdomain.lan, en lugar de un nombre de dominio relativo, como por ejemplo, mydb o mydb.test.

Como alternativa, puede añadir el dominio a la lista de dominios de búsqueda del equipo Mac para que, cuando se conecte, solo tenga que proporcionar el nombre del servidor. Para actualizar la lista de dominios de búsqueda, vaya a Preferencias del sistema > Red > Avanzada y, a continuación, abra la pestaña DNS.

## Convertir una jerarquía de niveles de SAP HANA en una jerarquía de usuarios

Cuando crea una fuente de datos o un libro de trabajo de SAP HANA, se puede crear una jerarquía propia para uso exclusivo de Tableau.Tableau admite jerarquías de niveles creadas en SAP HANA a partir de la versión 2019.4.Cuando se conecta Tableau a una vista de cálculo de SAP HANA con una jerarquía de niveles, la estructura de la jerarquía de niveles de SAP HANA aparece en el panel de datos.Si desea modificar la jerarquía de niveles de SAP HANA en Tableau, debe convertir la jerarquía de niveles de SAP HANA en una jerarquía de usuarios.

> [!WARNING]
> 
> **Advertencia:** Después de convertir una jerarquía de nivel de SAP HANA en una jerarquía de usuario, el proceso no se puede anular.Si decide utilizar la jerarquía de niveles de SAP HANA en lugar de la jerarquía de usuarios, debe empezar de nuevo.

Para convertir a una jerarquía de usuario, complete estos pasos:

1. En el panel Datos, seleccione la jerarquía.
2. En el menú desplegable, seleccione Convertir en jerarquía de usuario.

![Grupo de campos de dimensión con opción de convertir a jerarquía de usuarios.](/tableau/current/es-es/pro/desktop/es-es/Img/sap_hana_hierarchy.png)

## Personalizar conexiones JDBC

En Mac y Linux, SAP HANA usa una conexión JDBC.Puede personalizar la conexión JDBC utilizando un archivo .properties.Para obtener más información, consulte [Customize JDBC Connections Using a Properties File (Personalizar conexiones de JDBC mediante un archivo .properties)](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file) en la comunidad de Tableau.

## Instalar certificados SSL de confianza en un Mac

Si desea usar SSL/TLS para cifrar comunicaciones entre Tableau Desktop y su base de datos, debe añadir certificados al almacén de certificados de confianza de Java.Esto es necesario si su base de datos utiliza certificados autofirmados.Para conectar Tableau Desktop a su base de datos mediante SSL/TLS, siga estos pasos:

1. Inicie la aplicación Terminal y navegue a su directorio de inicio de Java.Se encuentra en /Library/Internet Plug-Ins/JavaAppletPlugin.plugin/Conenidos/Inicio, a menos que haya instalado el JDK o configurado la variable de entorno JAVA\_HOME.
2. Ejecute el comando siguiente:
    
    bin/keytool -importcert -keystore cacerts -alias <certificate name>  -file <path to certificate file>

**Nota:** A partir de la versión 2020.2 de Tableau, puede importar un certificado personalizado en la cadena de claves "Sistema".Para obtener más información, consulte [SSL unidireccional para conexiones JDBC](https://help.tableau.com/current/pro/desktop/es-es/jdbc_ssl_config.htm).

## Seleccionar parámetros de entrada y variables

Si la tabla usada incluye parámetros o variables opcionales o requeridas, se abre el cuadro de diálogo Parámetros de entrada y variables.En Tableau Prep, deberá introducir esos datos en la sección Variables y parámetros de la pestaña Configuración del paso de entrada para establecer estos valores.Para obtener más información, consulte “Conectarse a datos de SAP HANA” en [Conectarse a los datos](https://help.tableau.com/current/prep/es-es/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

![Ventana para indicar valores para variables y parámetros o agregar una nueva variable.](/tableau/current/es-es/pro/desktop/es-es/Img/example_variables_input_parameters.png)

- Los parámetros y las variables requeridos muestran su valor actual o la indicación **\*Requerido**.
- Los parámetros y las variables opcionales muestran su valor actual o están en blanco.
- La solicitud de la variable cuando se abre el libro de trabajo se abre al seleccionar la casilla de verificación de la sección Solicitar.

Seleccione una variable o un parámetro y escriba o seleccione un valor.Repita el paso para todos los valores requeridos y opcionales que quiera incluir y, a continuación, seleccione **Aceptar**.

Nota: Puede usar solicitudes de SAP HANA basadas en consultas de SQL.

## Compatibilidad con inicio de sesión único (SSO) para SAP HANA

Puede acceder a datos, publicar fuentes de datos y publicar libros de trabajo en Tableau Server sin tener que volver a especificar su nombre de usuario y contraseña configurando SAP HANA para admitir el inicio de sesión único (SSO).Para usar SSO, debe publicar fuentes de datos y libros de trabajo en Tableau Server con autenticación de credenciales de Viewer.Para habilitar la autenticación de credenciales de Viewer, debe conectarse a SAP HANA mediante la Autenticación de Windows en un equipo con Windows o Kerberos en un Mac.Para obtener más información, consulte [Publicar en el servidor](#hana_publish_sso).

- Tableau Desktop requiere el controlador SAP HANA versión 1.00.85 o posterior.
- Debe configurar Tableau Server para que admita SSO en SAP HANA:Para obtener información, consulte [Configurar SAP HANA para inicio de sesión único](https://help.tableau.com/current/server/es-es/help.htm#config_sap_hana_sso.htm "SSO de SAP HANA") en la ayuda de Tableau Server.

### Iniciar sesión en el servidor

Puede iniciar sesión en el servidor SAP HANA indicando el nombre del servidor.O puede seleccionar Usar autenticación de Windows en un equipo con Windows o Kerberos en una Mac.Para finalizar, seleccione Iniciar sesión.

### Publicar en el servidor

No tiene que escribir las credenciales para acceder a una fuente de datos o un libro de trabajo si se publican en Tableau Server con el SSO habilitado.Para habilitar el SSO al publicar una fuente de datos o un libro de trabajo en Tableau Server, siga estos pasos:

1. Seleccione Servidor\> Publicar fuente de datos o bien Servidor \> Publicar libro de trabajo.
2. En **Fuentes de datos**, seleccione Editar.
3. En el cuadro de diálogo Administrar fuentes de datos, haga lo siguiente:
    
    - Seleccione el Tipo de publicación: Incrustado en el libro de trabajo o Publicado de forma independiente.
    - Seleccione Credenciales de Viewer para Autenticación.
4. Seleccione Publicar.

## Cómo actualizar extracciones de HANA cuando se usa SSO

Puede utilizar la utilidad Extracción de datos de Tableau para automatizar la tarea de actualización de extracciones.Por ejemplo, el siguiente comando actualiza una extracción de SAP HANA publicada llamada "mydatasource".Este comando especifica lo siguiente:

- Nombre de su Tableau Server
- Nombre de la fuente de datos que se va a actualizar.

`C:\Program Files\Tableau\Tableau 10.2\bin>tableau refreshextract --server https://mytableauserver --datasource mydatasource`

Para obtener más información sobre la utilidad, consulte [Utilidad de línea de comando de extracción de datos de Tableau](https://help.tableau.com/current/pro/desktop/es-es/extracting_TDE.htm).

## Consejos sobre el rendimiento

### Usar recopilación de metadatos de columna

Tableau admite la recopilación de metadatos de columnas, lo que podría mejorar los tiempos de carga de algunas vistas.

Cuando Tableau lee los metadatos de columna de una tabla o vista, utiliza una consulta preparada en la tabla de forma predeterminada.

**Nota:** La recopilación de metadatos de columna suele ser la opción más precisa, pero puede tardar más en procesarse.

Puede deshabilitar los metadatos de consulta preparados mediante un archivo TDC.Cuando selecciona la recopilación de metadatos de columna, Tableau usa la API de ODBC, SQLColumns.Aunque este método es más rápido, puede que no sea tan preciso.Utilice esta opción con cuidado y solo cuando parezca un buen enfoque para sus datos.Use las siguientes capacidades para habilitar los metadatos de columna a través de SQLColumns:

- CAP\_ODBC\_METADATA\_SUPPRESS\_EXECUTED\_QUERY
- CAP\_ODBC\_METADATA\_SUPPRESS\_PREPARED\_QUERY

**Nota:** Para aplicar estas capacidades a tablas temporales, debe instalar Tableau Server 2019.3.6 o posterior.

### Ejemplo de TDC para SAP HANA

Su archivo TDC debería parecerse al siguiente ejemplo.

<?xml version='1.0' encoding='utf-8' ?>
<connection-customization class='saphana' enabled='true' version='9.3'>
<vendor name='saphana' />
<driver name='saphana' />
<customizations>
<customization name='CAP\_ODBC\_QUERY\_USE\_PREPARE\_PARAMETER\_MARKER' value='yes' />
</customizations>
</connection-customization>

Para obtener más información sobre el uso de archivos TDC, consulte "Crear un archivo TDC" en el tema [Personalizar y ajustar conexiones ODBC](https://help.tableau.com/current/pro/desktop/es-es/odbc_customize.htm).

> [!IMPORTANT]
> 
> **Importante:** Asegúrese de que incluye enabled='true' en su línea de personalización de conexión.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.

- [Configurar OAuth externo para SAP HANA](https://help.tableau.com/current/pro/desktop/es-es/config_oauth_hana.htm): configure su conexión para utilizar un IdP externo.
- [Configurar SSL para conexiones JDBC](https://help.tableau.com/current/pro/desktop/es-es/jdbc_ssl_config.htm): información general sobre la instalación de certificados SSL de confianza para conexiones JDBC.
- [Personalice las conexiones de SAP HANA para habilitar el cifrado SAML](https://community.tableau.com/s/question/0D54T00000G54siSAB/customize-sap-hana-connections-to-enable-saml-encryption): artículo sobre cómo habilitar el cifrado mediante la creación de un archivo TDC.
- [Tableau y JDBC](https://help.tableau.com/current/pro/desktop/es-es/jdbc_tableau.htm): consejos para usar y solucionar problemas de controladores JDBC con Tableau.
- [Personalizar y ajustar una conexión](https://help.tableau.com/current/pro/desktop/es-es/connect_customize.htm): describe cómo utilizar archivos TDC y PROPERTIES para personalizar conexiones.
- [Usar un archivo TDC con Tableau Server](https://kb.tableau.com/articles/howto/using-a-tdc-file-with-tableau-server?lang=es-es): un artículo de la base de conocimientos de Tableau acerca del uso de un archivo TDC con Tableau Server.

## Otros artículos de esta sección