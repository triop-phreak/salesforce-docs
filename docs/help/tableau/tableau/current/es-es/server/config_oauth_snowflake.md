---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d00c568b7ebac235079ef802a9faa2b074d4ca980812bb25fece3247519246bf
title: Configurar OAuth para conexiones de Snowflake en Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/config_oauth_snowflake.md
canonical_url: https://help.tableau.com/current/server/es-es/config_oauth_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24ce9f41262c8902a1dd45dd44de61495f4b811ceeef01e65df5dc8209f116e4
description: Configure OAuth for Snowflake connections on Tableau Server using TSM or per site.
products:
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Configurar OAuth para conexiones de Snowflake en Tableau Server

Hay varias formas de configurar OAuth para conexiones Snowflake, según la versión de Tableau Server que esté utilizando y cuántos sitios esté actualizando. Este tema cubre la configuración de cada opción disponible.

- Para todas las versiones de Tableau hasta la versión 2024.1 (incluida), el conector de Tableau Snowflake utiliza de forma predeterminada un proxy OAuth alojado en AWS (GALOP), que utiliza un ID de cliente y un secreto comunes. Opcionalmente, puede configurar Tableau Server para utilizar un nuevo servicio OAuth que se ejecute en la misma ubicación que esa instancia de Tableau. Esto requiere proporcionar su propio ID de cliente y secreto, lo que se conoce como OAuth personalizado y se puede configurar usando las siguientes instrucciones.
- A partir de 2024.2, el proxy GALOP quedará obsoleto y las instrucciones siguientes para configurar OAuth personalizado serán **obligatorias**, ya que ahora utilizará el servicio OAuth local para la autenticación.
- Para Tableau Desktop y Tableau Cloud 2024.3 y versiones posteriores, puede configurar un IdP de terceros (OAuth externo) para Snowflake. Para obtener más información, consulte [OAuth externo para Snowflake](https://help.tableau.com/current/server/es-es/snowflake_oauth_idp.htm).

Los beneficios proporcionados por OAuth personalizado incluyen:

- Seguridad mejorada
- Puede utilizar OAuth en entornos aislados que no pueden conectarse al proxy OAuth (GALOP).
- No es necesario incluir las direcciones GALOP IP en la lista de admisión para ejecutar el flujo de OAuth en VPC de AWS PrivateLink o Azure Private Link.

## Paso 1: Configurar y registrar el cliente de OAuth con Snowflake

Para utilizar una configuración de OAuth personalizado en Tableau Server, primero debe configurar y registrar su cliente de OAuth y obtener un ID y un secreto de cliente en Snowflake. Para las versiones 2024.2 y posteriores de Tableau Server, este paso es necesario, independientemente de la opción de configuración que esté utilizando. Para registrar un cliente de OAuth personalizado con Snowflake, siga los pasos descritos en [Configurar OAuth de Snowflake para clientes personalizados](https://docs.snowflake.com/en/user-guide/oauth-custom.html#configure-snowflake-oauth-for-custom-clients).  

Después de registrar su cliente OAuth en Snowflake siguiendo los pasos del artículo de Snowflake vinculado anteriormente, utilizará los siguientes parámetros de Snowflake para configurar Tableau Server:

- URL de instancia de cuenta
- Client ID (Identificador del cliente)
- Client secret (Secreto del cliente)
- URL de redireccionamiento

**Nota**: La URL de redireccionamiento es la misma cuando se usa tanto en Snowflake como en Tableau. El formato es:  
https://<url\_de\_su\_servidor\_de\_Tableau>.com/auth/add\_oauth\_token  

## Paso 2: Configurar Tableau Server para usar OAuth para Snowflake

### Opción 1: configurar OAuth para conexiones Snowflake mediante TSM

Recomendamos utilizar esta opción cuando necesite actualizar varios sitios de Tableau Server a la vez.

**Nota:** Esta opción de configuración no se puede usar en Tableau Cloud.

1. (Versión 2024.1 y anteriores) En el equipo de Tableau Server, ejecute el siguiente comando para habilitar el servicio OAuth de Snowflake:
    
    `tsm configuration set -k native_api.enable_snowflake_privatelink_on_server -v true`
    
    **Nota:** Para las versiones 2024.2 y posteriores, omita el paso 1 independientemente de si se utiliza o no una conexión privada de Snowflake.
2. Copie, pegue y personalice el siguiente comando en un editor de texto:
    
    `tsm configuration set -k oauth.snowflake.clients -v " [{\"oauth.snowflake.instance_url\":\"https://account.snowflakecomputing.com\", \"oauth.snowflake.client_id\":\"client_id_string\", \"oauth.snowflake.client_secret\":\"client_secret_string\", \"oauth.snowflake.redirect_uri\":\"http://your_server_url.com/auth/add_oauth_token\" }]"`
    
    La clave `oauth.snowflake.clients` toma una matriz de pares de claves. Cada elemento del par de claves debe enmarcarse entre comillas dobles. Las comillas dobles deben cerrarse de esta forma: `\"`.
    
    Para especificar varias URL de instancia de cuenta, separe cada cliente de OAuth adicional entre llaves ({}) con una coma (,), como en este ejemplo:
    
    `tsm configuration set -k oauth.snowflake.clients -v " [{\"oauth.snowflake.instance_url\":\"https://account.snowflakecomputing.com\",\"oauth.snowflake.client_id\":\"client_id_string1\",\"oauth.snowflake.client_secret\":\"client_secret_string1\",\"oauth.snowflake.redirect_uri\":\"http://your_server_url.com/auth/add_oauth_token\" },{\"oauth.snowflake.instance_url\":\"https://account2.snowflakecomputing.com\",\"oauth.snowflake.client_id\":\"client_id_string2\",\"oauth.snowflake.client_secret\":\"client_secret_string2\",\"oauth.snowflake.redirect_uri\":\"http://your_server_url.com/auth/add_oauth_token\" }]"`
    
    Reemplace los valores de cada clave:
    
    - URL de instancia de cuenta: `oauth.snowflake.instance_url`
    - ID del cliente: `oauth.snowflake.client_id`
    - Secreto del cliente: `oauth.snowflake.client_secret`
    - URL de redireccionamiento: `oauth.snowflake.redirect_uri`
    
    **Nota:** Antes de ejecutar el comando, compruebe la sintaxis cuidadosamente. TSM no validará esta entrada.
    
    Copie el comando en la interfaz de línea de comandos de TSM y ejecute el comando.
3. Ejecute el siguiente comando para aplicar los cambios:
    
    `tsm pending-changes apply`
    
    Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server/es-es/cli_pending-changes.htm#pending-changes-apply).

### Opción 2: configurar OAuth para conexiones Snowflake por sitio

**Nota**: Esta opción también está disponible para Tableau Cloud a partir de la versión 2024.2.

Puede configurar un cliente Snowflake OAuth personalizado a nivel de sitio mediante la interfaz de usuario de Tableau Server.

Considere la posibilidad de configurar un cliente OAuth personalizado a nivel de sitio para:

1. Anular un cliente OAuth si está configurado para el servidor
2. Habilitar la compatibilidad para conectarse de forma segura a datos que requieren clientes OAuth únicos.

Cuando se configura un cliente OAuth personalizado, la configuración a nivel de sitio tiene prioridad sobre cualquier configuración del servidor y todas las nuevas credenciales de OAuth añadidas utilizan el cliente OAuth a nivel de sitio de forma predeterminada. No se requiere ningún reinicio de Tableau Server para que las configuraciones personalizadas de Oauth a nivel de sitio surtan efecto.

**Importante:** Las credenciales de OAuth existentes establecidas antes de que se configure el cliente OAuth personalizado se pueden utilizar temporalmente, pero tanto los administradores como los usuarios de Tableau Server deben actualizar sus credenciales guardadas para ayudar a garantizar el acceso ininterrumpido a los datos.

#### Paso 1: Preparar el ID de cliente de OAuth, el secreto del cliente y la URL de redireccionamiento

Antes de que pueda configurar el cliente OAuth personalizado, necesita la información que se indica a continuación. Una vez preparada esta información, puede registrar el cliente OAuth personalizado para el sitio. Para obtener más información, consulte la sección **Paso 1: Configurar y registrar cliente OAuth con Snowflake**, arriba.

- **URL de instancia de cuenta**
- **ID de cliente de OAuth y secreto de cliente:** primero registre el cliente de OAuth con el proveedor de datos (conector) para recuperar el ID de cliente y el secreto generado para Tableau Server.
- **URL de redireccionamiento:** tenga en cuenta la URL de redireccionamiento correcta. Lo necesitará durante el proceso de registro en el **Paso 2: Agregar un cliente OAuth al sitio de Tableau Server** a continuación.
    
    https://<url\_de\_su\_servidor\_de\_Tableau>.com/auth/add\_oauth\_token

#### Paso 2: Agregar un cliente OAuth al sitio de Tableau Server

Siga el procedimiento que se describe a continuación para registrar el cliente OAuth personalizado en el sitio.

1. (Versión 2024.1 y anteriores) En el equipo de Tableau Server, ejecute los siguientes dos comandos para habilitar el servicio OAuth de Snowflake:
    
    `tsm configuration set -k native_api.enable_snowflake_privatelink_on_server -v true`
    
    `tsm pending-changes apply`
    
    **Nota:** Para las versiones 2024.2 y posteriores, omita el paso 1 independientemente de si se utiliza o no una conexión privada de Snowflake.
2. Inicie sesión en el sitio Tableau Server con las credenciales de administrador de su sitio y vaya a la página Configuración.
3. En Registro de clientes OAuth, haga clic en el botón Agregar cliente OAuth.
4. Escriba la información requerida, incluida la información del **Paso 1** anterior:
    
    1. En Tipo de conexión, seleccione uno de los conectores cuyo cliente OAuth personalizado desee configurar:
    2. Se necesita una URL de instancia de OAuth si se registran varios clientes OAuth. De lo contrario, es opcional.
    3. Para ID de cliente, Secreto de cliente y URL de redireccionamiento, escriba la información que preparó en el **Paso 1** anterior.
    4. Haga clic en el botón Agregar cliente OAuth para completar el proceso de registro.
    
    ![](/tableau/current/es-es/server/es-es/Img/oauth_custom.png)
5. Haga clic en el botón Guardar en la parte inferior o superior de la página Configuración para guardar los cambios.

#### Paso 3: Validar y actualizar las credenciales guardadas

Para ayudar a garantizar el acceso ininterrumpido a los datos, usted (y los usuarios de su sitio) deben eliminar las credenciales guardadas anteriormente y agregarlas nuevamente para usar el cliente OAuth personalizado para el sitio.

1. Vaya a la página Configuración de la cuenta.
2. En Credenciales guardadas para fuentes de datos, haga lo siguiente:
    
    1. Haga clic en Eliminar junto a las credenciales guardadas existentes para el conector cuyo cliente OAuth personalizado configuró en el **Paso 2: Agregar un cliente OAuth al sitio de Tableau Server** anterior.
    2. Junto al nombre del conector, haga clic en Agregar y siga las instrucciones para 1) conectarse al cliente OAuth personalizado configurado en el **Paso 2: Agregar un cliente OAuth al sitio de Tableau Server** anterior y 2) guardar las últimas credenciales.

#### Paso 4: Notifique a los usuarios que actualicen sus credenciales guardadas

Asegúrese de notificar a los usuarios de su sitio que actualicen sus credenciales guardadas para el conector cuyo cliente OAuth personalizado configuró en el **Paso 2: Agregar un cliente OAuth al sitio de Tableau Server** anterior. Los usuarios del sitio pueden utilizar el procedimiento descrito en [Actualizar credenciales guardadas](https://help.tableau.com/current/server/es-es/manage_stored_credentials.htm#oauth_update_credentials) para actualizar sus credenciales guardadas.

## Proxy de reenvío para la autenticación OAuth

Para obtener más información sobre cómo configurar un proxy de reenvío con autenticación OAuth para Tableau Server (solo Windows), consulte [Configurar un proxy de reenvío para la autenticación OAuth](https://help.tableau.com/current/pro/desktop/es-es/config_proxy_oauth.htm#server) en la ayuda de Tableau.