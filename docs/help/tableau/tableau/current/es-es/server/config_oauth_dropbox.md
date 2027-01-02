---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ffb8124ddab10da636682bc4aaaafcdb3f6aad4dee429f24c9d5374069eb2f8
title: Configurar OAuth para Dropbox
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/config_oauth_dropbox.md
canonical_url: https://help.tableau.com/current/server/es-es/config_oauth_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3667d74a8bbd5e92f67c1fe6744917f69eaab8ca73c4f3fac13998c04ef51473
description: Set up OAuth authentication for Dropbox data sources on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Configurar OAuth para Dropbox

En este tema se describe cómo configurar las fuentes de datos de Dropbox para la autenticación OAuth. Realice los pasos para cada instancia de Tableau Server.

La configuración de OAuth para Dropbox consta de las siguientes tareas:

1. Cree una nueva aplicación en la consola de la aplicación del portal para desarrolladores de Dropbox.
2. Utilice la información obtenida como parte de la creación de la nueva aplicación para configurar el servidor.
3. (Opcional) Configure OAuth específico del sitio.

## Paso 1: Crear una nueva aplicación

1. Inicie sesión en su consola para desarrolladores de Dropbox y seleccione **Consola de aplicación**.
2. Haga clic en el botón **Crear aplicación**.
3. Configure y asigne un nombre a su aplicación y elija el botón **Crear aplicación**.
4. Después de crear la aplicación, vaya a su pestaña Permisos y asegúrese de que esté seleccionado el permiso files.content.read.
5. Navegue a la pestaña **Configuración** y agregue un URI de redirección usando la dirección de Internet para su Tableau Server.
6. Añada el siguiente texto al final del URI: auth/add\_oauth\_token. Por ejemplo:
7. https://your\_server\_url.com/auth/add\_oauth\_token
8. Copie la clave de la aplicación, el secreto de la aplicación y redirija el URI desde la pestaña **Configuración**.

## Paso 2: Configurar Tableau Server para Dropbox

En el equipo de Tableau Server, abra el shell Bash y ejecute los comandos TSM siguientes:

`tsm configuration set -k oauth.dropbox.redirect_uri -v <your_authorized_redirect_uri>`

`tsm configuration set -k oauth.dropbox.client_id -v <your_app_key>`

`tsm configuration set -k oauth.dropbox.client_secret -v <your_app_secret>`

`tsm pending-changes apply`

Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server/es-es/cli_pending-changes.htm#pending-changes-apply).

## Configurar OAuth personalizado para un sitio

Puede configurar un cliente de OAuth para Dropbox personalizado para un sitio.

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