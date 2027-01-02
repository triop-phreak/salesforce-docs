---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1de324f26f8a573436c17c2718071127a6ac379d7a0567258b281a21f96b7ba7
title: Configurar OAuth de IAM para Amazon Athena
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/amazon_athena_idp.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/amazon_athena_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be9aca094f788b63888879359ae17cb667e548eeffef77be4f1f4b4193fb5015
description: Set up OAuth 2.0/OIDC identity federation from an external IdP to Amazon Athena for Tableau.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Configurar OAuth de IAM para Amazon Athena

A partir de Tableau 2023.2, puede utilizar OAuth 2.0/OIDC para federar la identidad de un proveedor de identidad (IDP) externo a Amazon Athena.

Según el proveedor de identidad, se necesitan diferentes pasos para configurar la integración. Tableau solo proporciona instrucciones detalladas sobre cómo configurar los productos de Tableau. Para obtener instrucciones sobre cómo configurar su proveedor de identidad (como Okta), consulte la ayuda y los tutoriales de ese producto. Este documento proporciona una descripción general de alto nivel del proceso de configuración.

**Nota**: Los tokens de actualización de un solo uso (a veces llamados tokens de actualización continuos o rotación de tokens de actualización) no son compatibles con las conexiones OAuth usando Tableau Bridge a Tableau Cloud. Está previsto brindar soporte para estos tokens en una versión futura.

**Nota:** Es posible que los pasos y vínculos que se encuentran fuera del contenido de Tableau y Salesforce no estén actualizados o no sean precisos.

## Configurar el proveedor de identidad (IDP)

1. Cree clientes OAuth en el IDP para Tableau Desktop y Tableau Server. El cliente de Desktop habilita [PKCE](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) y utiliza redirecciones [http://localhost](http://localhost/).
2. Agregue las notificaciones personalizadas necesarias para la autorización de roles. Para obtener más detalles sobre las reclamaciones y los alcances, consulte [Alcances vs. reclamaciones](https://curity.io/resources/learn/scopes-vs-claims/).
3. Cree el archivo de configuración de Tableau OAuth. Para obtener información sobre cómo hacerlo, consulte [Configuración y uso de OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth) en [Github](https://tableau.github.io/connector-plugin-sdk/docs/oauth), y [estos ejemplos](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth). Asegúrese de anteponer “custom\_” a los ID de configuración de Tableau OAuth.
4. Instale los archivos de configuración de Tableau OAuth en equipos con Tableau Desktop, Tableau Server y sitios de Tableau Cloud tal y como se explica en el tema de configuración de OAuth vinculado anteriormente.

## Configuración del IdP en AWS

1. Cree la entidad del IDP. Consulte la documentación de Amazon [Federación de identidad web](https://docs.aws.amazon.com/es_es/IAM/latest/UserGuide/id_roles_providers_oidc.html), [Crear proveedor de identidad OIDC](https://docs.aws.amazon.com/es_es/IAM/latest/UserGuide/id_roles_providers_create_oidc.html).
2. El IDP debe configurarse para federarse con Athena de manera que funcione con el complemento del controlador de Tableau. La siguiente información del proveedor se utiliza para los flujos de Tableau Server y Tableau Desktop:
    
    AwsCredentialsProviderClass=com.simba.athena.iamsupport.plugin.JwtCredentialsProvider  
    role\_session\_name=AthenaJWT
3. Cree roles y directivas específicamente para los IDP. Consulte [Crear rol para OIDC](https://docs.aws.amazon.com/es_es/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html) en la documentación de AWS.

## Configurar roles para Athena

Adjunte las directivas necesarias para Athena. Hay muchas maneras de hacer esto. Una forma de hacerlo es mediante reclamaciones personalizadas. Puede utilizar reclamos personalizados en el token openID para autorizar roles. A esos roles se les concede acceso a otros recursos. Para obtener más información, consulte:

- Tutorial: [Configuración del acceso federado para usuarios de Okta a Athena mediante Lake Formation y JDBC](https://docs.aws.amazon.com/athena/latest/ug/security-athena-lake-formation-jdbc-okta-tutorial.html).
- [Acceso detallado a bases de datos y tablas en AWS Glue Data Catalog.](https://docs.aws.amazon.com/athena/latest/ug/fine-grained-access-to-glue-resources.html)

## Conectarse a Athena

El usuario debe especificar el ARN (nombre de recurso de Amazon) del rol de AWS que asumirá y, luego, en Proveedor de Oauth, seleccionar la configuración de OAuth instalada anteriormente. Tenga en cuenta que el menú desplegable para seleccionar una configuración solo aparecerá si hay varias configuraciones para elegir.

Cuando se configura correctamente, se redirige al usuario al IDP para autenticar y autorizar tokens para Tableau. Tableau recibe tokens de actualización y openid. AWS puede validar el token y la firma del IdP, extraer las notificaciones del token, buscar la asignación de las notificaciones al rol de IAM y permitir o bloquear que Tableau asuma el rol en nombre del usuario.

[Ejemplo: AssumeRoleWithWebIdentity](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html)

![ventana de inicio de sesión en Athena](/tableau/current/es-es/pro/desktop/es-es/Img/athenaidp_signin.png)

## Tokens

De forma predeterminada, Athena OAuth IAM pasa el token de identificación al controlador. Para los clientes locales, incluidos aquellos que usan Tableau Bridge, pueden usar un archivo TDC para pasar el token de acceso.

<connection-customization class='athena' enabled='true' version='10.0'>
    <vendor name='athena' />
    <driver name='athena' />
    <customizations>
        <customization name='CAP\_OAUTH\_FEDERATE\_ACCCESS\_TOKEN' value='yes'/>
    </customizations>
</connection-customization>

Para obtener más información sobre cómo configurar e instalar archivos .tdc, consulte [Personalizar y ajustar una conexión](https://help.tableau.com/current/pro/desktop/es-es/connect_customize.htm).

## Configuración de Okta

Si usa Okta, es mejor usar un “servidor de autorización personalizado” en lugar del “servidor de autorización de la organización”. Los servidores de autorización personalizados son más flexibles. Hay un servidor de autorización personalizado creado de forma predeterminada, que se llama "default". La URL de autorización tiene el siguiente aspecto:

`https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize`

![panel de okta](/tableau/current/es-es/pro/desktop/es-es/Img/athena_okta.png)