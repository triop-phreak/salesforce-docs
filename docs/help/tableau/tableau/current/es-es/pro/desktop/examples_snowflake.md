---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da984d129d105e4b60effc7995f6299a5f55f09d942fc6faa1a3819b12f69726
title: Snowflake
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_snowflake.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 933605ccdcab83964ae4ee8ba61736017f1a47009f92b98f8304c73475d2016c
description: Connect Tableau to a Snowflake data warehouse and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Snowflake

En este artículo se describe cómo conectar Tableau a un almacén de datos de Snowflake y cómo configurar la fuente de datos.

## Notas de uso: Autenticación de pares de claves con Snowflake

- Para permitir el uso de la autenticación por pares de claves con Snowflake, debe instalar un controlador ODBC de Snowflake con la versión 3.4.0 o una más reciente.
- La autenticación de pares de claves está disponible para Tableau Desktop, Tableau Prep y Tableau Cloud a partir de la versión 2024.3 y en Tableau Server en la versión 2025.1.
- Sus credenciales guardadas deben coincidir exactamente (incluido el rol) para que la opción specific-username esté disponible al publicar un libro de trabajo con una conexión OAuth de Snowflake insertada en Tableau Server. Si desarrolla un libro de trabajo con una conexión que incluye un rol, pero las credenciales guardadas en Tableau Server no incluyen el rol, la opción specific-username no estará disponible.
- La publicación y edición de libros de trabajo y fuentes de datos con autenticación de pares de claves Snowflake no es compatible con la Creación web. Debe utilizar Tableau Desktop para crear y editar los libros de trabajo o fuentes de datos, que luego se pueden publicar en su sitio.

**Nota:** Snowflake eliminó el uso de la autenticación de un solo factor (nombre de usuario y contraseña) a partir de mayo de 2025.  
\- Puede encontrar más información aquí: [Snowflake requiere MFA antes de lo previsto](https://docs.snowflake.com/en/user-guide/security-mfa-rollout#requiring-mfa-ahead-of-schedule "Enlace a la documentación del usuario de Snowflake en MFA").  
\- Revise este artículo de la base de conocimientos de Tableau para tomar medidas y asegurarse de que sus conexiones de Snowflake en Tableau no se interrumpan: [Obsolescencia de la autenticación de un solo factor de Snowflake](https://help.salesforce.com/s/articleView?id=004810953&type=1 "enlace de la base de conocimientos (en inglés) ")

**Importante:** En ciertos escenarios, puede mostrarse un error:  
\[Snowflake\]\[Soporte\] (40470) Error de conversión en la columna... valor numérico fuera de rango. Código de error: A3E43C3B  
\- Revise este artículo de la base de conocimientos de Tableau para tomar medidas y asegurarse de que sus conexiones de Snowflake en Tableau no se interrumpan: [Obsolescencia de la autenticación de un solo factor de Snowflake](https://help.salesforce.com/s/articleView?id=004810953&type=1 "enlace de la base de conocimientos (en inglés) ")

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor al que desea conectarse
- Método de autenticación:
    
    - **OAuth**: utilice este método si desea habilitar la federación desde un IdP.
    - **Credenciales de cliente de OAuth**: use un ID de cliente y un secreto para habilitar los casos de uso de tipo de equipo a equipo. Para obtener más información sobre las credenciales de cliente de Snowflake, consulte [Configurar OAuth externo para Snowflake: flujo de credenciales de cliente](https://help.tableau.com/current/pro/desktop/es-es/config_oauth_snowflake_client_creds.htm). **Nota:** Esta opción se añadió en la versión 2026.2.
    - **Nombre de usuario y contraseña**: utilice este método si desea almacenar las credenciales de usuario en Snowflake.
    - **Nombre de usuario y contraseña de Okta**: utilice este método si planea utilizar Okta para administrar su autenticación.
    - Autenticación por pares de claves: utilice credenciales de pares de claves públicas y privadas para una conexión de seguridad más fuerte.
    - Token de acceso programático: consulte los [requisitos previos](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#prerequisites "Requisitos previos de Snowflake para utilizar tokens de acceso programático para la autenticación") de Snowflake para verificar que la cuenta de Snowflake que está utilizando cumple con todos los requisitos documentados para utilizar tokens de acceso mediante programación. Para obtener más información sobre cómo crear un token de acceso mediante programación de Snowflake, consulte [Generar un token de acceso programático](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#generating-a-programmatic-access-token "Creación de un token de acceso mediante programación en Snowflake").

- Las credenciales de inicio de sesión necesarias para el método de autenticación que elija.
    
    **Nota**: Si utiliza la autenticación de par de claves, debe utilizar OpenSSL versión 3.x o más reciente para crear las claves.
- (Opcional) Ejecutar instrucción SQL inicial cada vez que Tableau se conecta.
- (Opcional) Cualquier parámetro de controlador personalizado o un nuevo tamaño VARCHAR predeterminado para usar con esta conexión.

**Nota**: Para usar Tableau Cloud o Tableau Server con autenticación de par de claves, también debe guardar las credenciales en Tableau Cloud o Tableau Server antes de poder publicar libros de trabajo para compartir. Para obtener más información, consulte [Configurar Tableau para la autenticación por pares de claves de Snowflake](https://help.tableau.com/current/pro/desktop/es-es/snowflake_key_pair_auth.htm).

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

**Nota:** Para permitir el uso de la autenticación por pares de claves con Snowflake, debe instalar un controlador ODBC de Snowflake con la versión 3.4.0 o una más reciente.

## Establecer la conexión y configurar la fuente de datos

Después de seleccionar Snowflake como su conexión, aparecerá un cuadro de diálogo con 3 pestañas. Utilice la pestaña General para seleccionar el servidor, el almacén y el tipo de autenticación. Puede usar también SQL inicial para ejecutar opcionalmente un comando SQL al principio de cada conexión. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm). Por último, puede utilizar la pestaña Avanzado para agregar parámetros de controlador personalizados y un tamaño VARCHAR predeterminado.

Para obtener información sobre cómo configurar OAuth para conexiones entre Tableau y Snowflake, consulte [Configurar OAuth para conexiones de Snowflake](https://help.tableau.com/current/pro/desktop/es-es/snowflake_oauth.htm) y [OAuth externo para Snowflake](https://help.tableau.com/current/pro/desktop/es-es/snowflake_oauth_idp.htm).

### Conectar Tableau a sus datos

1. En la pantalla Conectar , debajo de A un servidor, seleccione Más y luego seleccione Snowflake.
2. En la pestaña General, escriba el nombre del servidor al que desee conectarse.
3. (Opcional) Indique el Rol y el Almacén.
4. Seleccione el método de autenticación que utilizará: Iniciar sesión con OAuth, Nombre de usuario y contraseña, Nombre de usuario y contraseña de Oktao Iniciar sesión con un par de claves.
5. (Opcional) Seleccione SQL inicial si desea ejecutar un comando SQL al principio de cada conexión. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
6. (Opcional) Para Tableau Desktop y Server, escriba cualquier parámetro personalizado en la pestaña Avanzado que desea utilizar para esta conexión. (No disponible en Tableau Cloud)
7. Complete los pasos de inicio de sesión para el método de autenticación seleccionado:
    - Inicie sesión con OAuth:
        
        1. Haga clic en Iniciar sesión.
        2. En la página web que se abre, inicie sesión en Snowflake introduciendo su nombre de usuario y contraseña, y seleccionando Iniciar sesión. O, alternativamente, seleccione Inicio de sesión único si Snowflake está configurado para admitir SSO.
        3. Haga clic en Aceptar para confirmar la autorización para acceder a sus datos de Snowflake.
    - Inicie sesión con credenciales de cliente de OAuth (esta es una opción a partir de 2026.2):
        
        1. Introduzca el ID de cliente como Nombre de usuario y el secreto del cliente como Contraseña.
        2. Introduzca la URL de solicitud de token de OAuth y Ámbito de OAuth (en la mayoría de los casos, estos son obligatorios).
        3. Haga clic en Iniciar sesión.
    - Nombre de usuario y contraseña:
        
        1. Introduzca el nombre de usuario y la contraseña opcional.
        2. Haga clic en Iniciar sesión.
    - Nombre de usuario y contraseña (con token de acceso programático):
        
        1. Introduzca el nombre de usuario asociado al token y la cadena del token en el campo Contraseña.
        2. Haga clic en Iniciar sesión.
    - Nombre de usuario y contraseña de Okta:
        
        1. Introduzca el nombre de usuario y la contraseña opcional.
        2. Indique el IdP SAML opcional (la URL de su servidor Okta).
        3. Haga clic en Iniciar sesión.
    - Iniciar sesión usando un par de claves:
        
        1. En Servidor, escriba la dirección del servidor Snowflake.
        2. Indique el Almacén y, opcionalmente, el Rol.
        3. En Autenticación, seleccione Iniciar sesión con par de claves.
        4. Especifique el Nombre de usuario asociado a estas claves.
        5. En Archivo de clave privada, busque el archivo .p8 que contiene su clave privada.
        6. (Opcional) Escriba la Contraseña del archivo de clave privada si está protegido por una.
8. A continuación, siga las instrucciones que se indican en Configurar la fuente de datos.

Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.

### Tiempo de espera del token de acceso: validar siempre el TDC del token de acceso

El token de acceso de Snowflake caduca pasados 10 minutos. En determinados procesos de actualización de extracción, se establecen nuevas conexiones en un momento posterior del trabajo en el que el token de acceso ha caducado. Para solucionar este problema, agregamos una nueva capacidad, que está habilitada de forma predeterminada a partir de Tableau 2024.2. Para habilitar esta funcionalidad en versiones anteriores, puede utilizar el siguiente TDC.

```
<connection-customization class='snowflake' enabled='true' version='10.0'>    <vendor name='snowflake' />    <driver name='snowflake' />    <customizations>        <customization name='CAP_OAUTH_VALIDATE_ALWAYS' value='yes'/>    </customizations></connection-customization>
```

Este TDC se puede utilizar con Tableau Desktop o Tableau Server incluyéndolo en la carpeta de fuentes de datos del repositorio de Tableau. Para Tableau Cloud, puede usar Bridge y configurar un TDC personalizado conectándose a través de allí. Para obtener más información, consulte [Personalizar y ajustar una conexión](https://help.tableau.com/current/pro/desktop/es-es/connect_customize.htm).

**Nota:** Los TDC insertados no son compatibles con los flujos.

### Personalizar la conexión utilizando los parámetros del controlador

Puede modificar la conexión realizada mediante el conector de Snowflake añadiendo parámetros de controlador a la cadena de conexión en la pestaña Avanzado:

**Nota:** No puede cambiar los parámetros del controlador que genera Tableau; solo puede añadir parámetros.

Por ejemplo, esta sintaxis especifica el servidor proxy que se usará cuando los valores de `no_proxy` no se cumplan e indica qué nombres de host pueden omitir el servidor proxy:

Proxy=http://proxyserver.company:80;no\_proxy=.trustedserver.com;

Para otro ejemplo de parámetros de controlador personalizados, consulte [Utilice un proxy para Snowflake](#Use).

También puede indicar un tamaño alternativo para VARCHAR en el campo Tamaño VARCHAR predeterminado (bytes). Para obtener más detalles sobre el uso de este campo y los impactos en el rendimiento, consulte la documentación de Snowflake ODBC.

**Nota:** Si desea personalizarlo sin insertarlo en la fuente de datos, puede configurar los parámetros en el registro en Windows (solo están disponibles los parámetros que están marcados como "Parámetros de configuración"). Para obtener más información sobre los parámetros de los controladores, consulte [Parámetros de conexión y configuración de ODBC](https://docs.snowflake.com/en/user-guide/odbc-parameters.html) en el sitio web de Snowflake.

### Configurar la fuente de datos

En la página de la fuente de datos, haga lo siguiente:

1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
2. En la lista desplegable Almacén, seleccione el almacén o utilice el cuadro de texto para buscar un almacén por el nombre.
    
    **Nota:** Si deja esto en blanco y no selecciona un almacén, Tableau utiliza el almacén virtual de Snowflake predeterminado.
    
    Para obtener más información, consulte [Almacenes virtuales predeterminados en Snowflake](#Default).
3. En la lista desplegable Base de datos, seleccione una base de datos o use el cuadro de texto para buscar una base de datos por el nombre.
4. En la lista desplegable Esquema, seleccione un esquema o use el cuadro de texto para buscar un esquema por el nombre.
5. En Tabla, seleccione una tabla o use el cuadro de texto para buscar una tabla por el nombre.
6. Arrastre una tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.

**Nota**: Si publica sus libros de trabajo cuando usa la autenticación de par de claves, asegúrese de seleccionar el tipo de autenticación adecuado en la sección **Administrar fuentes de datos** de la ventana **Publicar libro de trabajo**.

## Iniciar sesión en un equipo Mac

Al usar Tableau Desktop en un Mac, cuando especifique el nombre de servidor para conectarse, use un nombre de dominio completamente calificado, como por ejemplo, mydb.test.ourdomain.lan, en lugar de un nombre de dominio relativo, como por ejemplo, mydb o mydb.test.

Como alternativa, puede añadir el dominio a la lista de dominios de búsqueda del equipo Mac para que, cuando se conecte, solo tenga que proporcionar el nombre del servidor. Para actualizar la lista de dominios de búsqueda, vaya a Preferencias del sistema > Red > Avanzada y, a continuación, abra la pestaña DNS.

## Almacenes virtuales predeterminados en Snowflake

Al crear una fuente de datos de Snowflake, creará un almacén de Snowflake (para recursos informáticos) y bases de datos de Snowflake (para recursos de datos). Tanto los almacenes como las bases de datos requieren permisos para acceder a ellos. Puede usar almacenes diferentes para acceder a la misma base de datos, dependiendo de la potencia de cálculo que necesite, suponiendo que tenga permisos para cada almacén y base de datos.

Al crear una fuente de datos, tiene la opción de elegir un almacén en una lista desplegable. Si deja esto en blanco y no selecciona un almacén, Tableau utiliza su almacén virtual de Snowflake predeterminado. Si posteriormente publica esa fuente de datos o libro de trabajo, cuando un usuario se conecta, Tableau utilizará el almacén virtual de Snowflake predeterminado de esa persona.

A cada usuario se le debe asignar un almacén predeterminado para que Tableau pueda usarlo de forma predeterminada para abrir un libro de trabajo desde una fuente de datos de Snowflake.

## Utilice un proxy para Snowflake

Puede conectarse desde Tableau a través de un proxy a Snowflake. Si utiliza Tableau 2019.4 o una versión posterior, puede configurarlo con el cuadro de diálogo del conector escribiendo los parámetros necesarios en la pestaña **Avanzado**.

Por ejemplo:

`proxy=http://proxyserver.company:80`

Para obtener información sobre los parámetros que debe utilizar, consulte la [documentación de Snowflake](https://docs.snowflake.net/manuals/user-guide/odbc-parameters.html).

**Nota:** Tableau no utiliza un DSN para conectarse a Snowflake, por lo que puede ignorar las instrucciones de la documentación de Snowflake sobre el uso de un DSN.

Si utiliza una versión de Tableau anterior a la versión 2019.4, puede configurarla introduciendo los parámetros en un archivo TDC mediante `odbc-connect-string-extras`.

Por ejemplo:

Copiar

```
<connection-customization class='snowflake' enabled='true' version='19.1'>        <vendor name='snowflake' />            <driver name='snowflake' />                <customizations>                <customization name='odbc-connect-string-extras' value='proxy=http://proxyserver.company:80' />                </customizations></connection-customization>
```

Para obtener más información, consulte [Personalizar la cadena de conexión para un conector nativo](https://help.tableau.com/current/pro/desktop/es-es/connect_string_custom.htm).

## Solución de problemas

Un recurso útil es [Procedimientos recomendados para usar Tableau con Snowflake](https://resources.snowflake.com/ebooks/best-practices-for-using-tableau-with-snowflake) en el sitio web de Snowflake (es necesario registrarse).

### Rendimiento y tamaño de búsqueda

Para obtener el mejor rendimiento, especialmente para las extracciones, Tableau necesita determinar un tamaño de búsqueda óptimo. Esto se puede mejorar estableciendo límites en los campos de longitud variable.

Además, Tableau continúa agregando mejoras de rendimiento con el tamaño de búsqueda para las conexiones de Snowflake, comenzando con Tableau Desktop y Tableau Server en 2024.3, y Tableau Cloud a partir de 2025.1.

#### Determinar el tamaño actual de búsqueda

El tamaño de búsqueda utilizado se registra en los registros de tabprotosrv. Tabprotosrv es el proceso sandbox del controlador. Este es un ejemplo:

ODBCRowsetSource::ODBCRowsetSource: se intenta establecer el tamaño de búsqueda de filas en 4128 filas, con 254 bytes por fila

#### Límites de longitud de campo variable

Cuando se utilizan campos VARCHAR o VARBINARY ilimitados, el controlador devolverá el tamaño del campo como 16 MB. Esto hace que Tableau asigne memoria en función de la longitud máxima declarada, no del tamaño real de los datos. Como resultado, Tableau está utilizando un tamaño de búsqueda pequeño para mantenerse dentro de los límites de memoria, lo que está causando problemas significativos de rendimiento y memoria.

Hay varias maneras de abordar este problema:

- Agregue un límite a la definición de la columna en la base de datos, como VARCHAR(256), o envuelva la tabla en una vista que haga lo mismo.
- Utilice el campo “Tamaño VARCHAR predeterminado (bytes)” en la pestaña Avanzado al conectarse a Snowflake en Tableau Desktop. En Tableau 2024.3, este nombre cambió de "Tamaño máximo de VARCHAR", pero hace lo mismo. Establece el parámetro `default_varchar_size parameter` para el controlador ODBC, que limitará el tamaño del campo devuelto a Tableau. Para obtener más información, consulte [Configuración de ODBC y parámetros de conexión](https://docs.snowflake.com/en/developer-guide/odbc/odbc-parameters "Enlace externo a la documentación de Snowflake") en la documentación de Snowflake.

### Error:\[Snowflake\]\[Soporte\] (40470) Error de conversión en la columna... valor numérico fuera de rango. Código de error: A3E43C3B

Este error se agregó para alertar a los clientes cuando una fuente de datos de Snowflake tiene un campo de tipo de datos `NUMERIC` que contiene un valor numérico que se encuentra fuera del rango permitido `Number (Whole)` admitido por Tableau.

En las conexiones de Snowflake con Tableau, los campos de tipo de datos `NUMERIC` se recuperan como `SQL_C_SBIGINT` campos cuando se utiliza `Number (Whole)`. El rango `Number (Whole)` comprende valores desde `-9,223,372,036,854,775,808` hasta `9,223,372,036,854,775,807`. Los tipos de datos `NUMERIC` tienen una precisión máxima de 38 dígitos.

Para solucionar este problema, cambie el tipo de datos de los campos problemáticos de `Number (Whole)` a `Number (Decimal)` o `String`.

- Trabaje con su administrador de base de datos para identificar qué campo puede contener un valor que sea mayor que el rango permitido.
- Alternativamente, modifique cualquier tipo de datos `Number (Whole)` en su conexión de datos a `Number (Decimal)` o `String` uno por uno hasta que el error ya no se muestre.

Para obtener información sobre cómo cambiar el tipo de datos en Tableau, consulte [Tipos de datos](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles_datatypes.htm "Cambiar los tipos de campo en Tableau").

### Error: PROGRAMMATIC\_ACCESS\_TOKEN NO 390422 INCOMING\_REQUEST\_BLOCKED

Al abrir contenido que se conecta a Snowflake con un token de acceso programático insertado, este error indica que la dirección IP del cliente no se ha incluido en la lista blanca.

Para solucionar este problema, asegúrese de que la dirección IP del cliente incluida en el mensaje de error se agregue a la lista blanca de Snowflake. Para obtener más información, consulte la documentación de Snowflake en [uso de tokens de acceso programático para la autenticación](https://docs.snowflake.com/en/user-guide/programmatic-access-tokens#label-pat-prerequisites-network).

## Preguntas frecuentes

Obtengo un error “Este campo XXX no existe”, ¿qué debo hacer?

Este error aparece cuando usa un campo de cálculo, lo agrega a la hoja de trabajo y reemplaza la fuente de datos con los datos de Snowflake (SQL personalizado).

Utilice la función **Reemplazar referencias de campo** para resolver el error. Para obtener información adicional sobre cómo reemplazar referencias de campo, consulte [Reemplazar referencias de campo](https://help.tableau.com/current/pro/desktop/es-es/howto_connect.htm).

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.

## Otros artículos de esta sección