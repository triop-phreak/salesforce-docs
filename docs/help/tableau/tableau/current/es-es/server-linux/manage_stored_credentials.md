---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52795d863f0193ff42d2b207a60321c5d88534bbe141bf331d92360d7fa9d1b3
title: Administrar credenciales
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/manage_stored_credentials.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/manage_stored_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 346a8329b6eb3c7582d9c93e1e32d35f176f9921acc4902f59f80d2e603d94c3
description: Manage saved credentials for data connections on your account settings page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Gestionar credenciales guardadas para conexiones de datos

Las credenciales guardadas le permiten conectarse a una fuente de datos sin que se le soliciten las credenciales. Las credenciales guardadas para su conexión pueden ser tokens de acceso OAuth, u otras credenciales, como nombre de usuario y contraseña. Puede administrar las credenciales guardadas en la página de configuración de cuenta.

En Tableau Server, si el administrador del servidor le ha permitido guardar credenciales, puede encontrarlas y administrarlas en la sección Credenciales guardadas de la página Configuración de cuenta. Si no ve la sección Credenciales guardadas, consulte con el administrador sobre la posibilidad de guardar credenciales. Para obtener más información, consulte [Permitir guardar tokens de acceso](https://help.tableau.com/current/server/es-es/allow_saved_tokens.htm).

**Nota**: Al editar flujos de Tableau Prep en la web, es posible que aún se le solicite volver a autenticarse.

## Probar conexiones usando credenciales guardadas

Si el conector admite la funcionalidad de prueba, puede probar la conexión empleando las credenciales guardadas.

1. Cuando inicie sesión en Tableau Server o Tableau Cloud, muestre la página Configuración de cuenta.
2. En la sección Credenciales guardadas, seleccione el enlace Probar, situado junto a la conexión almacenada que desea probar.

Esta prueba confirma que Tableau Cloud o Tableau Server pueden acceder a su cuenta empleando esta credencial guardada correspondiente. Si la prueba es correcta pero no puede acceder a sus datos mediante esta conexión administrada, asegúrese de que las credenciales que ha proporcionado para esta conexión tienen acceso a los datos.

Por ejemplo, si creó por error la conexión usando su cuenta personal de Gmail, pero usa una cuenta diferente para acceder a una base de datos de Google Analytics, necesitará eliminar las credenciales guardadas e iniciar sesión en los datos usando la cuenta de Gmail adecuada.

## Actualizar credenciales guardadas

Para ayudar a garantizar el acceso ininterrumpido a los datos desde el contenido existente de Tableau después de que se haya configurado un cliente OAuth personalizado para su sitio, le recomendamos que actualice sus credenciales guardadas. Para actualizar las credenciales guardadas, puede eliminar las credenciales guardadas anteriormente para un conector en particular y luego agregarlo nuevamente.

Cuando vuelva a agregar las credenciales guardadas, tanto el contenido de Tableau nuevo como el existente accederán a los datos mediante el cliente OAuth personalizado configurado por el administrador del sitio. Para obtener más información sobre los clientes OAuth personalizados, consulte [Configurar OAuth personalizado para un sitio](https://help.tableau.com/current/server-linux/es-es/protected_auth.htm#custom_oauth_server).

1. Inicie sesión en Tableau Server y vaya a la página Configuración de mi cuenta.
2. En Credenciales guardadas para fuentes de datos, haga lo siguiente:
    
    1. Haga clic en Eliminar junto a las credenciales guardadas para un conector.
    2. Junto al mismo conector, haga clic en Agregar y siga las instrucciones para 1) conectarse al cliente OAuth personalizado notificado por el administrador de su sitio y 2) guardar las últimas credenciales.

## Borrar todas las credenciales guardadas

Al seleccionar Borrar todas las credenciales guardadas, se eliminarán los siguientes elementos de su cuenta de usuario:

- Todas las credenciales guardadas para conexiones que se almacenan en su cuenta.
    
    **Precaución:** Si alguna de estas credenciales guardadas están almacenadas con libros de trabajo publicados o fuentes de datos, al eliminarlas también se elimina el acceso a la fuente de datos desde estas ubicaciones. En efecto, esto es como "cambiar las cerraduras" en cualquier sitio donde se hayan usado las credenciales guardadas afectadas.
- Las contraseñas que ha utilizado para acceder a extractos de datos publicados o libros de trabajo que se conectan a estos.

## Eliminar credenciales guardadas

Para eliminar el acceso de Tableau a los datos, elimine las credenciales guardadas asociadas de su cuenta. Una vez que elimine las credenciales, tendrá que iniciar sesión en los datos la próxima vez que acceda a ellos. De este modo se creará una credencial guardada nueva.

El administrador puede optar por que todos los usuarios utilicen las mismas credenciales compartidas para conectarse a una fuente de datos. En este caso, la credencial guardada se asocia a la conexión de datos para todos los usuarios, y no aparece en Credenciales guardadas en su página Configuración de cuenta.

**Nota:** Si es usuario de Tableau Server y no puede eliminar unas credenciales guardadas, pregunte al administrador del sistema si ha desactivado la opción Permitir a los usuarios guardar los tokens de acceso a la fuente de datos en la configuración del servidor.