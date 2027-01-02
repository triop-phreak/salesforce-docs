---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4e072c4fd9f230c0e7ee2c75a881c4331689c5f7f02da89367f07a4b51ca245
title: OAuth externo para Snowflake
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/snowflake_oauth_idp.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/snowflake_oauth_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 736bb1d21f921aa79fe6ce6dfd56b344cb8d9a384c34191ff775717eb941a1d4
description: Configure external OAuth to federate identity from an IdP to Snowflake.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# OAuth externo para Snowflake

A partir de Tableau 2024.3, puede utilizar OAuth 2.0/OIDC para federar la identidad de un proveedor de identidad externo a Snowflake.

Según el proveedor de identidad, se necesitan diferentes pasos para configurar la integración. Esta es una descripción general de alto nivel destinada a guiar su configuración sin proporcionar los detalles necesarios que encontrará en la documentación de su proveedor de identidad. Se supone que está familiarizado con la configuración de OAuth y comprende los detalles técnicos necesarios para configurar la autenticación con un proveedor de identidad externo.

## Configuración del IdP en Snowflake

Para obtener información sobre cómo configurar su IDP, consulte [Resumen de OAuth externo](https://docs.snowflake.com/en/user-guide/oauth-ext-overview) en el sistema de ayuda de Snowflake.

## Configurar el IDP en Tableau

1. Cree clientes OAuth en el IDP para Tableau Desktop, y para Tableau Cloud o Tableau Server. El cliente de Desktop habilita [PKCE](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) y usa redirecciones `http://localhost`.
2. Cree el archivo de configuración de Tableau OAuth. Para obtener información sobre cómo hacerlo, consulte [Configuración y uso de OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth) en [Github](https://tableau.github.io/connector-plugin-sdk/docs/oauth), y [estos ejemplos](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth). Agradeceremos cualquier ejemplo de otros IdP.
    
    - Asegúrese de anteponer “custom\_” a los ID de configuración de Tableau OAuth.
        
        **Nota:** Los ID de configuración de OAuth tienen un límite máximo de 36 caracteres. Es posible que los identificadores más largos que esto no generen un error, pero no funcionarán.
    - Si su IdP admite el puerto dinámico localhost, deshabilite `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`. Si su IdP no admite este puerto, asegúrese de agregar varias URL de devolución de llamada de localhost a la lista de permitidos del archivo de configuración y el IdP.
3. Instale el nuevo archivo de configuración de Tableau OAuth en la carpeta OAuthConfigs asociada con cada aplicación en los hosts de escritorio (Tableau Desktop, Tableau Prep Builder o Tableau Bridge) y en cada sitio de Tableau Server y Tableau Cloud que usará OAuth a través de la página de configuración. Para obtener más información, consulte [Configuraciones OAuth personalizadas en Tableau Desktop](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) y [Clientes OAuth a nivel de sitio](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients).

## Conectarse a Snowflake

Al conectarse, debe seleccionar OAuth y elegir la configuración de OAuth instalada anteriormente.

![](/tableau/next/es-es/server-linux/es-es/Img/snowflake_connect_oauth.png)

## Okta

Si usa Okta, es mejor usar un “servidor de autorización personalizado” en lugar del “servidor de autorización de la organización”. Los servidores de autorización personalizados son más flexibles. Hay un servidor de autorización personalizado creado de forma predeterminada, que se llama "default". La URL de autorización debe tener este aspecto:

`https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize`

![panel de okta](/tableau/next/es-es/server-linux/es-es/Img/athena_okta.png)