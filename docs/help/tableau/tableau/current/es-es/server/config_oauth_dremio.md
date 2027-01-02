---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ea9c3b5e5736c44c4ca694bdbc206a48a2277774bdb8b2b40c7370f21e8ab1e
title: Configurar OAuth para Dremio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/config_oauth_dremio.md
canonical_url: https://help.tableau.com/current/server/es-es/config_oauth_dremio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96e1ca80ced96f8acb7ec801f6029228cfbaf4417d285efad645533e492103af
description: Set up OAuth authentication for Dremio data sources on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Configurar OAuth para Dremio

En este tema se describe cómo configurar las fuentes de datos de Dremio para la autenticación OAuth. Realice los pasos siguientes para cada instancia de Tableau Server.

La configuración de OAuth para Dremio consta de las siguientes tareas:

1. Registre un cliente OAuth con Dremio.
2. Utilice la información obtenida en el paso 1 para configurar Tableau Server para la OAuth con Dremio.
3. (Opcional) Configure OAuth específico del sitio.

## Paso 1: Registrar el cliente de OAuth en Dremio

Utilice el tema [Proveedores de identidad](https://docs.dremio.com/cloud/api/identity-providers/) en la documentación de Dremio para configurar un IdP compatible con Dremio para obtener el ID de cliente OAuth y los parámetros de configuración secretos necesarios para configurar Tableau Server para la OAuth con Dremio.

## Paso 2: Configurar Tableau Server para OAuth con Dremio

Para configurar Tableau Server para la OAuth con Dremio, utilizará los siguientes parámetros en el comando tsm que aparece a continuación.

- **ID de cliente de Dremio:** se genera a partir del procedimiento de registro del paso 1. Copie este valor `[your_client_id]` en el comando de TSM.
- **Secreto de cliente de Dremio:** se genera a partir del procedimiento del paso 1. Copie este valor `[your_client_secret]` en el comando de TSM.
- **URL de Tableau Server**: esta es su URL de Tableau Server, como `https://myco.com`. Copie este valor `[your_server_url]` en el comando de TSM.
- **ID de configuración:** este es el valor del parámetro `oauth.config.id` que utilizará en el comando tsm: `dremio`

Ejecute los siguientes comandos tsm para configurar OAuth para Dremio:

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"dremio\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

### Configuración de múltiples conectores

Si va a establecer varios conectores, debe incluirlos todos en un solo comando. Por ejemplo: 

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"dremio\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"customer_360_audience\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sql_dw\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sqldb\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

## Configurar OAuth personalizado para un sitio

Puede configurar un cliente de OAuth para Dremio personalizado para un sitio.

Considere la posibilidad de configurar un cliente OAuth personalizado para 1) anular un cliente OAuth si está configurado para el servidor o 2) habilitar la compatibilidad para conectarse de forma segura a los datos que requieren clientes OAuth únicos.

Cuando se configura un cliente OAuth personalizado, la configuración a nivel de sitio tiene prioridad sobre cualquier configuración del lado del servidor y todas las nuevas credenciales de OAuth creadas utilizan el cliente OAuth a nivel de sitio de forma predeterminada. No es necesario reiniciar Tableau Server para que las configuraciones surtan efecto.

**Importante:** Las credenciales de OAuth existentes establecidas antes de que se configure el cliente OAuth personalizado se pueden utilizar temporalmente, pero tanto los administradores del servidor como los usuarios deben actualizar sus credenciales guardadas para ayudar a garantizar el acceso ininterrumpido a los datos.

### 1: Preparar el ID de cliente de OAuth, el valor de secreto del cliente y la URL de redireccionamiento

Antes de que pueda configurar el cliente OAuth personalizado, necesita la información que se indica a continuación. Una vez preparada esta información, puede registrar el cliente OAuth personalizado para el sitio.

- **ID de cliente de OAuth y valor secreto de cliente:** primero registre el cliente de OAuth con el proveedor de datos (conector) para recuperar el ID de cliente y el valor de secreto generado para Tableau Server.
- **URL de redireccionamiento:** tenga en cuenta la URL de redireccionamiento correcta. Lo necesitará durante el proceso de registro en el **Paso 2** a continuación.
    
    https://<nombre\_del\_servidor>.com/auth/add\_oauth\_token
    
    Por ejemplo, https://example.com/auth/add\_oauth\_token

### 2: registrar el ID de cliente de OAuth y el secreto del cliente

Siga el procedimiento que se describe a continuación para registrar el cliente OAuth personalizado en el sitio.

1. Inicie sesión en el sitio Tableau Server con las credenciales de administrador de su sitio y vaya a la página Configuración.
2. En Registro de clientes OAuth, haga clic en el botón Agregar cliente OAuth.
3. Escriba la información requerida, incluida la información del **Paso 1** anterior:
    
    1. En Tipo de conexión, seleccione uno de los conectores cuyo cliente OAuth personalizado desee configurar:
    2. Se necesita una URL de instancia de OAuth si se registran varios clientes OAuth. De lo contrario, es opcional.
    3. Para ID de cliente, Secreto de cliente y URL de redireccionamiento, escriba la información que preparó en el **Paso 1** anterior.
    4. Haga clic en el botón Agregar cliente OAuth para completar el proceso de registro.
    
    ![Un formulario para la creación de un cliente OAuth, que incluye campos para el tipo de conexión, URL de instancia de OAuth, ID de cliente, secreto de cliente y URL de redireccionamiento.](/tableau/current/es-es/server/es-es/Img/oauth_custom.png)
4. (Opcional) Repita el paso 3 para todos los conectores compatibles.
5. Haga clic en el botón Guardar en la parte inferior o superior de la página Configuración para guardar los cambios.

### 3: validar y actualizar las credenciales guardadas

Para ayudar a garantizar el acceso ininterrumpido a los datos, usted (y los usuarios de su sitio) deben eliminar las credenciales guardadas anteriormente y agregarlas nuevamente para usar el cliente OAuth personalizado para el sitio.

1. Vaya a la página Configuración de la cuenta.
2. En Credenciales guardadas para fuentes de datos, haga lo siguiente:
    
    1. Haga clic en Eliminar junto a las credenciales guardadas existentes para el conector cuyo cliente OAuth personalizado configuró en el **Paso 2** anterior.
    2. Junto al nombre del conector, haga clic en Agregar y siga las instrucciones para 1) conectarse al cliente OAuth personalizado configurado en el **Paso 2** anterior y 2) guardar las últimas credenciales.

### 4: notificar a los usuarios para que actualicen sus credenciales guardadas

Asegúrese de notificar a los usuarios de su sitio que actualicen sus credenciales guardadas para el conector cuyo cliente OAuth personalizado configuró en el **Paso 2** anterior. Los usuarios del sitio pueden utilizar el procedimiento descrito en [Actualizar credenciales guardadas](https://help.tableau.com/current/server/es-es/manage_stored_credentials.htm#oauth_update_credentials) para actualizar sus credenciales guardadas.

## Proxy de reenvío para la autenticación OAuth

Para obtener más información sobre cómo configurar un proxy de reenvío con autenticación OAuth para Tableau Server (solo Windows), consulte [Configurar un proxy de reenvío para la autenticación OAuth](https://help.tableau.com/current/pro/desktop/es-es/config_proxy_oauth.htm#server) en la ayuda de Tableau.