---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64a09d763f12e06a1059a8283ff8a5f13b1b34ded41185a42a9cb1162eac064e
title: Configurar OAuth externo para conexiones de Snowflake
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/snowflake_oauth.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/snowflake_oauth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b46c71d1de5472d9b95ffa4b975441374e287409f7b9c8c4668c85b9ed7995bc
description: Configure external OAuth for Snowflake connections in Tableau.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Configurar OAuth externo para conexiones de Snowflake

Cuando se conecta a los datos de Snowflake, tiene tres opciones de autenticación para elegir.

**OAuth:** puede usar [OAuth](https://docs.snowflake.net/manuals/user-guide/oauth.html) para habilitar la federación desde un IDP.

**Nombre de usuario y contraseña de Okta:** puede insertar las credenciales de IDP en la conexión (solo para Okta).

**Nombre de usuario y contraseña:** las credenciales de usuario se almacenan en Snowflake.

Por lo general, recomendamos usar OAuth. Esta opción ofrece la mejor combinación de funcionalidad y seguridad.

![Una pantalla de inicio de sesión de Snowflake que solicita detalles del servidor.](/tableau/current/es-es/pro/desktop/es-es/Img/SnowflakeConnect1.png)

Con OAuth, puede:

- Usar un proveedor de identidades (IdP) para facilitar el acceso.
- Configurarlo para proporcionar una experiencia de inicio de sesión único (SSO).
- Aplicar la autenticación de factor múltiple (MFA).

OAuth 2.0 es un protocolo estándar del sector para la autorización.

**Nota:** Tenga cuidado de no confundir esto con la opción de autenticación de **IdP SAML** de Tableau en el cuadro de diálogo de conexión. Debe conectarse mediante la opción **Iniciar sesión mediante OAuth**.

Cuando utiliza OAuth, una consideración clave es mantener el acceso al contenido publicado en Tableau Server o Tableau Cloud. Cuando el contenido de Tableau se conecta en vivo a Snowflake a través de OAuth, los propietarios deben volver a autenticar la conexión del libro de trabajo cada vez que expire el token de acceso (cada 90 días de forma predeterminada).

Consulte el tema de ayuda de Snowflake, [Configurar OAuth de Snowflake para aplicaciones asociadas](https://docs.snowflake.net/manuals/user-guide/oauth-partner.html#controlling-the-login-frequency), para obtener más información sobre cómo establecer el límite de expiración del token de acceso. Si tiene una necesidad empresarial de ampliar este periodo para evitar errores en el contenido de Tableau, póngase en contacto con [el soporte técnico de Snowflake](https://community.snowflake.com/s/article/How-To-Submit-a-Support-Case-in-Snowflake-Lodge) para que le ayude. Si no actualiza manualmente el contenido antes de este periodo de tiempo, puede provocar un error cuando el libro de trabajo de Tableau intente cargarse.

## Configurar OAuth entre Snowflake y Tableau

Cuando cree una conexión entre Tableau y Snowflake, cada uno debe tener OAuth configurado.

- **Tableau:** Tableau incluye credenciales para Snowflake para permitir el acceso. Esto sucede automáticamente cuando se utiliza el conector de Snowflake en Tableau Cloud y Tableau Desktop, así como Tableau Server 2023.3 y versiones anteriores, por lo que no se requiere configuración adicional de OAuth. Para obtener más información sobre la configuración de Tableau Server en la versión 2024.2 y posteriores, consulte [Configurar OAuth para conexiones Snowflake](https://help.tableau.com/current/server/es-es/config_oauth_snowflake.htm) en la Ayuda de Tableau.
- **Snowflake:**
    - Para Tableau Desktop y Tableau Cloud, así como Tableau Server 2023.3 y versiones anteriores, podrá [Configurar integraciones de socios para Snowflake](https://docs.snowflake.net/manuals/user-guide/oauth-partner.html#configure-snowflake-oauth-for-partner-applications).
    - Para Tableau Server 2024.2 y posteriores, deberá [configurar una integración de cliente personalizada para Snowflake OAuth](https://docs.snowflake.com/en/user-guide/oauth-custom).
- Para las versiones 2024.3 y posteriores de Tableau, puede configurar un IdP de terceros (OAuth externo) para Snowflake. Para obtener más información, consulte [OAuth externo para Snowflake](https://help.tableau.com/current/pro/desktop/es-es/snowflake_oauth_idp.htm).

**Nota:** A partir de la versión 2020.4 de Tableau Server, la conexión de OAuth puede utilizar AWS PrivateLink o Azure Private Link. Para obtener más información, consulte [Configurar OAuth para un conexiones de Snowflake](https://help.tableau.com/current/server/es-es/config_oauth_snowflake.htm).

## Acerca del uso del SSO con OAuth

El inicio de sesión único (SSO) agrega otra capa de seguridad además de la autenticación de OAuth. Un IdP independiente configurado para SSO administra la autenticación de toda la actividad de acceso entre las aplicaciones de su organización. Todas las solicitudes de inicio de sesión se enrutan al servidor de SSO, que muestra un cuadro de diálogo de inicio de sesión común y comprueba las credenciales del usuario en una base de datos centralizada.

> [!TIP]
> 
> **Consejo:** puede usar las credenciales guardadas para evitar que se le vuelva a pedir la contraseña. Para obtener más información, consulte [Administrar credenciales guardadas para conexiones de datos](https://help.tableau.com/current/online/es-es/manage_stored_credentials.htm).

## Configurar OAuth entre Okta y Snowflake

<table style="width: 100%; border: 0px;"><colgroup><col style="width: 415px;"><col></colgroup><tbody><tr><td><p>Snowflake usa Okta como proveedor de identidades (IdP) predeterminado, que proporciona tokens de acceso y autentica identidades. Deberá configurar los ajustes en las funcionalidades de Snowflake y Okta para OAuth y el inicio de sesión único (SSO).</p><p>En Okta, definirá Okta como un servidor de autenticación de OAuth e identificará a Snowflake como un recurso de OAuth. Siga los pasos de este tema de ayuda de Snowflake: <a href="https://docs.snowflake.com/en/user-guide/admin-security-fed-auth-configure-idp.html" target="_blank">Configuración de un proveedor de identidades para Snowflake</a>.</p></td><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/SnowflakeSSO.jpg" alt="Iniciar sesión en Snowflake a través de SSO."></td></tr></tbody></table>

## Acerca del uso de MFA con OAuth

La autenticación de factor múltiple (MFA) introduce otra capa de seguridad. Requiere dos o más métodos de identificación diferentes antes de que el usuario pueda acceder a un recurso. Los métodos pueden incluir:

- Una contraseña
- Un token de un segundo dispositivo
- Métodos biométricos (huella digital o escaneo ocular, por ejemplo)
- Respuesta a una pregunta de seguridad

Opcionalmente, puede configurar la autenticación de factor múltiple (MFA) con Okta u otro IdP para sus conexiones entre Tableau y Snowflake. Para obtener más información sobre cómo configurar MFA con Okta, consulte la [ayuda de Okta](https://help.okta.com/).

## Otras opciones de conexión

Cuando se conecta a Snowflake desde Tableau Desktop, tiene otras dos opciones:

<table style="width: 100%; border: 0px;"><colgroup><col style="width: 415px;"><col></colgroup><tbody><tr><td><ul><li>Nombre de usuario y contraseña de Okta</li><li>Nombre de usuario y contraseña</li></ul></td><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/SnowflakeConnect1.png" alt="Una pantalla de inicio de sesión de Snowflake que solicita detalles del servidor."></td></tr></tbody></table>

La opción de Nombre de usuario y contraseña de Okta solo funciona si Okta es su proveedor de identidad y si la MFA está deshabilitada para los usuarios de Okta. La opción Nombre de usuario y contraseña de Okta admite el SSO, pero no admite la MFA. En este caso, la publicación con credenciales incrustadas usará un usuario específico, pero no puede emplear "credenciales de Viewer" por usuario cuando utilice SAML de Okta.

Si selecciona la opción de autenticación Nombre de usuario y contraseña de Okta, deberá proporcionar la URL de su instancia de Okta en el campo de texto IdP de SAML. Esto se pasa al controlador como autenticador. Hay otras opciones para este campo, pero cuando se utiliza la autenticación de Nombre de usuario y contraseña de Okta, solo se permite pasar el valor de URL del IDP. Para obtener más información, consulte la documentación de Snowflake sobre [autenticación federada y SSO](https://docs.snowflake.com/en/user-guide/admin-security-fed-auth-overview "Enlace a documentos de Snowflake sobre autenticación federada y SSO").

En el pasado, algunos clientes han utilizado la opción [“navegador externo”](https://docs.snowflake.net/manuals/user-guide/admin-security-fed-auth-use.html#browser-based-sso) con IdP de SAML como solución alternativa para lograr el SSO entre Tableau Desktop y Snowflake. No funcionará para Tableau Server, Tableau Cloud o Tableau Bridge. Se recomienda usar la conexión de OAuth en su lugar.

La opción **Nombre de usuario y contraseña** utiliza la contraseña almacenada por Snowflake. Esta opción requiere que los usuarios vuelvan a autenticarse con sus credenciales siempre que se conecten a Snowflake o que incrusten estas credenciales.

### Preguntas frecuentes

¿Por qué mis extracciones de datos de Snowflake publicadas fallan después de un periodo de tiempo?

Puede ser que el token de acceso de OAuth haya expirado. Deberá volver a autenticarse manualmente en la fuente de datos para actualizar el token. Si necesita extender la vida útil de estos tokens en el futuro, puede ponerse en contacto con el [soporte técnico de Snowflake](https://community.snowflake.com/s/article/How-To-Submit-a-Support-Case-in-Snowflake-Lodge).

¿Cómo elijo entre las opciones "Preguntar al usuario" e "Insertar credenciales" al publicar una fuente de datos de Snowflake?

Si desea que cualquier usuario que acceda a la fuente de datos, use sus propias credenciales al conectarse a la fuente de datos y al contenido asociado, use la opción **Preguntar al usuario**. Puede elegir insertar credenciales para que todos los que tengan acceso a esa fuente de datos usen esas credenciales específicas. Este método es muy similar a utilizar una "cuenta de servicio".

**¿Cómo puedo usar la seguridad a nivel de fila que he configurado en Snowflake?**

Cuando se solicita a los usuarios que introduzcan sus propias credenciales para acceder a Snowflake desde Tableau, esas credenciales se asignan a los privilegios que tienen en la cuenta de Snowflake.

### Consulte también

- [Conexiones de OAuth](https://help.tableau.com/current/server/es-es/protected_auth.htm): obtenga más información sobre la compatibilidad de OAuth con Tableau.
- [OAuth (Ayuda de Snowflake):](https://docs.Snowflake.net/manuals/user-guide/oauth.html) obtenga información sobre Snowflake con OAuth.
- [Resumen de funcionalidades de seguridad (Ayuda de Snowflake):](https://docs.Snowflake.net/manuals/user-guide/admin-security.html) encuentre información sobre cómo Snowflake admite OAuth, SSO y otras funcionalidades de seguridad.
- [Administrar la configuración de su cuenta](https://help.tableau.com/current/pro/desktop/es-es/useracct.htm): lea sobre cómo crear y revocar tokens de acceso personal.