---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f72d5a5ffe1890fd0cc0995e110a5dfb95bb875a5da9f9efdfe43def38f77f89
title: Permitir tokens de acceso guardados
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/allow_saved_tokens.md
canonical_url: https://help.tableau.com/current/server/es-es/allow_saved_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9241df84e4e3549c586bd0ac801b7f098f4414794f6fd9eb89f33331be711b07
description: Enable users to save OAuth credentials for data sources, or manage stored credentials centrally.
---
[Saltar al contenido principal](#main-content)

# Permitir tokens de acceso guardados

Después de configurar Tableau Server para OAuth, puede decidir entre permitir a los usuarios administrar sus propias credenciales de OAuth o administrarlas de forma centralizada. Si quiere que los usuarios administren sus propias credenciales, deberá habilitar la configuración de perfil de usuario desde el servidor.

**Nota:** Si aún no ha configurado el servidor para habilitar las conexiones de datos de OAuth, consulte los temas relacionados que se indican a continuación.

**Nota**: Los tokens de actualización de uso único no son compatibles con las conexiones OAuth a Tableau en este momento. En la mayoría de los casos, puede configurar su proveedor de identidad (como Okta o Redshift IDC) para utilizar tokens de actualización continua en su lugar. Para obtener más información, consulte la documentación de OAuth de su proveedor.

1. Inicie sesión en Tableau Server como administrador de servidor.
2. **Un único sitio:** haga clic en Configuración > General.
    
    **Multisitio**: en el menú del sitio, haga clic en **Administrar. Todos los sitios** y, a continuación, haga clic en Configuración \> General.
3. En la sección Credenciales guardadas para fuentes de datos, seleccione las siguientes opciones:
    
    - Permitir que los usuarios guarden contraseñas de fuentes de datos (permite que los usuarios guarden sus credenciales individuales con las fuentes de datos).
    - Permiten que los usuarios guarden tokens de acceso OAuth de fuentes de datos
    
    ![](/tableau/current/es-es/server/es-es/Img/allow_saved_tokens.png)
4. Haga clic en Guardar.

Después de seleccionar estas casillas de verificación, los usuarios verán la sección Administrar credenciales en su configuración del perfil, donde podrán agregar tokens de acceso para conexiones de datos de OAuth.

![](/tableau/current/es-es/server/es-es/Img/allow_saved_tokens3.png)

## Administrar credenciales de forma centralizada

Como alternativa, los administradores del servidor pueden administrar las credenciales de OAuth de forma centralizada. Esta puede ser la opción recomendada si, por ejemplo, varios usuarios trabajan con los mismos datos y tiene una cuenta de usuario exclusiva para su proveedor de datos.

Siga estos pasos para administrar las credenciales de forma centralizada:

- Desactive las casillas de verificación indicadas en el procedimiento anterior.
- Modifique la información de conexión cuando se publiquen las fuentes de datos.
    
    Al editar la conexión se incrustan las credenciales que usan un token de acceso de OAuth, en lugar del nombre de usuario y la contraseña de un usuario.

Si la configuración para guardar contraseñas y tokens de acceso no está habilitada, la sección Administrar credenciales se excluirá de la configuración del perfil de los usuarios.

## Proxy de reenvío para la autenticación OAuth

Para obtener más información sobre cómo configurar un proxy de reenvío con autenticación OAuth para Tableau Server (solo Windows), consulte [Configurar un proxy de reenvío para la autenticación OAuth](https://help.tableau.com/current/pro/desktop/es-es/config_proxy_oauth.htm#server) en la ayuda de Tableau.

## Consulte también

[Configurar OAuth para Google](https://help.tableau.com/current/server/es-es/config_oauth_google.htm)

[Cambiar OAuth de Salesforce.com a Credenciales guardadas](https://help.tableau.com/current/server/es-es/config_oauth_sfdc.htm)

[Configurar OAuth para conexiones de Snowflake en Tableau Server](https://help.tableau.com/current/server/es-es/config_oauth_snowflake.htm)

[Configurar OAuth para Intuit QuickBooks Online](https://help.tableau.com/current/server/es-es/config_oauth_qbo.htm)