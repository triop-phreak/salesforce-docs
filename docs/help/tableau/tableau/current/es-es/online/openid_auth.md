---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f3dd3dcddd6c8e0b983aa1729ceaf7ea9d85906b1cd193e177b1aac4bc8ee1b
title: OpenID Connect
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/openid_auth.md
canonical_url: https://help.tableau.com/current/online/es-es/openid_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4fb320725bb7fa02a1c618b7f9550e807181f483d9fc602054592b69f73300a5
description: Understand how Tableau Cloud supports OpenID Connect (OIDC) for single sign-on (SSO).
---
[Saltar al contenido principal](#main-content)

# OpenID Connect

Puede configurar Tableau Cloud o Tableau Cloud Manager (TCM) para que admita OpenID Connect (OIDC) para el inicio de sesión único (SSO). OIDC es un protocolo de autenticación estándar que permite que los usuarios inicien sesión en un proveedor de identidad (IdP) como, por ejemplo, Google o Salesforce. Cuando ya hayan iniciado sesión correctamente en su IdP, se iniciará sesión automáticamente en Tableau Cloud o TCM.

Para configurar OIDC hay que llevar a cabo varios pasos. En los temas de esta sección se proporciona información general sobre el uso de Tableau Cloud o TCM con OIDC, así como una secuencia para configurar el IdP y Tableau Cloud o TCM.

**Nota:** Se requiere una configuración e integración de aplicaciones por separado para habilitar la autenticación OIDC para Tableau Cloud y TCM.

Para configurar OIDC mediante la API de REST de Tableau, consulte [Métodos de conexión OpenID](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_openid_connect.htm) en la ayuda de la API de REST de Tableau. **Nota:** Solo se aplica a Tableau Cloud..

## Información general sobre la autenticación

Esta sección describe el proceso de autenticación OpenID Connect (OIDC) con Tableau Cloud o TCM.

![](/tableau/current/es-es/online/es-es/Img/openid_auth_overview_cloud.png)

1\. Un usuario intenta iniciar sesión en Tableau Cloud o TCM desde un equipo cliente.

2\. Tableau Cloud redirige la solicitud de autenticación a la puerta de enlace del IdP.

3\. Se solicitan credenciales al usuario y se le autentica correctamente con el IdP. El IdP responde con una URL de redirección de nuevo a Tableau Cloud o TCM. La URL de redirección incluye un código de autorización para el usuario.

4\. El cliente es redirigido a Tableau Cloud o TCM y presenta el código de autorización.

5\. Tableau Cloud o TCM presenta el código de autorización del cliente al IdP junto con sus propias credenciales de cliente. Tableau Cloud o TCM también es cliente del IdP. El objetivo de este paso es evitar las suplantaciones y los ataques "man-in-the-middle".

6\. El IdP indica un token de acceso y un token de ID a Tableau Cloud o TCM.

- Validación JSON Web Token (JWT): de forma predeterminada, Tableau lleva a cabo una validación del JWT del IdP. Durante la detección, Tableau recupera las claves públicas especificadas por `jwks_uri` en el documento de detección de la configuración del IdP. Tableau comprueba el vencimiento del token del ID y, luego, verifica la firma web JSON (JWS), el emisor (IdP) y el ID de cliente. Para obtener más información sobre el proceso de JWT, consulte la documentación de OIDC, , [10](http://openid.net/specs/openid-connect-core-1_0.html#SigEnc). [Firmas y cifrado](http://openid.net/specs/openid-connect-core-1_0.html#SigEnc), y el estándar propuesto de IETF, [JSON Web Token](https://tools.ietf.org/html/rfc7519). Se recomienda dejar habilitada la validación JWT, a menos que su IdP no sea compatible.
- El token de ID es un conjunto de pares de atributo-clave para el usuario. Estos pares de clave se denominan _notificaciones_. Este es un ejemplo de notificación de IdP para un usuario:
    
    "sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5"
    "email"                   : "alice@example.com",
    "email\_verified"          : true,
    "name"                    : "Alice Adams",
    "given\_name"              : "Alice",
    "family\_name"             : "Adams"

7\. Tableau Cloud o TCM identifica al usuario de las notificaciones del IdP y completa la solicitud del paso 1. Tableau Cloud se puede configurar para utilizar diferentes reclamos para este proceso. Consulte [Requisitos](https://help.tableau.com/current/online/es-es/openid_auth_server_config.htm#requirements).

8\. Tableau Cloud o TCM autoriza al usuario.

## Cómo funciona Tableau con OpenID Connect

OpenID Connect (OIDC) es un protocolo flexible que admite numerosas opciones para la información que se intercambia entre un proveedor de servicios (en este caso Tableau Cloud o TCM) y un proveedor de identidad. En la siguiente lista se proporciona información sobre la implementación de OIDC en Tableau Cloud y TCM. Esta información le puede ayudar a saber qué tipos de información envía y espera Tableau Cloud o TCM, así como a configurar un IdP.

- Tableau Cloud y TCM solo admite el flujo del código de autorización de OpenID, como se describe en la [especificación final para OpenID Connect](http://openid.net/specs/openid-connect-core-1_0.html) en la documentación de OpenID Connect.
- Tableau Cloud y TCM se basa en el uso de descubrimiento o una URL de proveedor para recuperar los metadatos del IdP.
- Tableau Cloud y TCM solo admite los métodos de autenticación de cliente `client_secret_basic` (default) y `client_secret_post` y otros parámetros indicados en las especificaciones de OpenID Connect. Esto solo se puede configurar usando la API de REST de Tableau.

## Pertenencia a grupos dinámicos en reclamaciones OIDC

**Nota:** Solo se aplica a Tableau Cloud.

A partir de junio de 2024, si se configura la autenticación OIDC y se habilita la configuración de la capacidad, puede controlar dinámicamente la pertenencia del grupo a través de notificaciones personalizadas incluidas en el token web JSON (JWT) enviado por el proveedor de identidad (IdP).

Cuando se configura, durante la autenticación del usuario, el IdP envía la confirmación OIDC que contiene dos declaraciones de pertenencia de grupo personalizadas: grupo (`https://tableau.com/groups`) y nombres de grupos (por ejemplo, "Grupo1" y "Grupo2") para incluir al usuario. Tableau valida la confirmación y luego habilita el acceso a los grupos y al contenido cuyos permisos dependen de esos grupos.

Para obtener más información, consulte [Pertenencia a grupos dinámicos mediante confirmaciones](https://help.tableau.com/current/online/es-es/to_add_users_groups.htm#assertions)

**JWT de ejemplo**

"sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5",
"email"                   : "alice@example.com",
"email\_verified"          : true,
"name"                    : "Alice Adams",
"given\_name"              : "Alice",
"family\_name"             : "Adams",
"https://tableau.com/groups": \["Group1", "Group2"\]

## Atributos de usuario en notificaciones OIDC

**Nota:** Solo se aplica a Tableau Cloud.

A partir de octubre de 2025 (Tableau 2025.3), cuando se configura y se habilita la configuración de la capacidad, puede pasar notificaciones de atributos de usuarios en el token web JSON (JWT) enviado por el proveedor de identidad (IdP) a Tableau Cloud durante el inicio de sesión. Estos atributos de usuario se pueden usar con las funciones de atributos de usuario de Tableau `(USERATTRIBUTE()` y `USERATTRIBUTEINCLUDES()`) para controlar y personalizar el contenido de forma dinámica. Tableau valida las notificaciones y luego habilita el acceso al contenido.

Para obtener más información, consulte [Personalizar y controlar el acceso a los datos usando atributos de usuario](https://help.tableau.com/current/online/es-es/openid_auth_server_config.htm#user_attributes).

**JWT de ejemplo**

"sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5",
"email"                   : "alice@example.com",
"email\_verified"          : true,
"name"                    : "Alice Adams",
"given\_name"              : "Alice",
"family\_name"             : "Adams",
"region"                 : \["South", "South West"\]

## Otros artículos de esta sección