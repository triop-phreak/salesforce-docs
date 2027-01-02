---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 364d1ab4536c1ab3b71daf9acf7a5c55000e4a7557ff51b09cf7d1b347b4e567
title: Referencia de tipo de evento de inquilino del registro de actividad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/activity_log_tenant_schema.md
canonical_url: https://help.tableau.com/current/online/es-es/activity_log_tenant_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49fc2a3cde5099c5afec212d92cbc7e9b8428646235e0d219effdb8eec8483dc
description: Reference of Activity Log tenant event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Referencia de tipo de evento de inquilino del registro de actividad

Este tema describe los tipos y atributos de eventos de inquilino del registro de actividad. Para obtener más información sobre los eventos de sitio, consulte [Referencia de tipo de evento de sitio de registro de actividad](https://help.tableau.com/current/online/es-es/activity_log_schema.htm).

## Detalles del tipo de evento

El siguiente contenido describe los tipos de eventos de inquilino y sus atributos en el Registro de actividad. Utilice la lista ordenada alfabéticamente de tipos de eventos de la derecha, o **ctrl/cmd-f** para ir directamente a las palabras clave que tenga en mente.

**Nota:** Las marcas de tiempo de los eventos se registran en formato ISO 8601 UTC.

## Atributos comunes

La tabla contiene atributos comunes para todos los eventos de inquilino del Registro de actividad. Para atributos específicos de eventos, revise las tablas de eventos individuales en este tema.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>eventId</td><td>cadena</td><td>Identificador único para el evento</td></tr><tr><td>eventOutcome</td><td>cadena</td><td>Representa el resultado final de la operación. Los valores posibles incluyen:<ul><li><b>success:</b> la operación intentada se completó con éxito.</li><li><b>unauthorized:</b> el usuario iniciador no estaba autorizado para realizar la operación.</li><li><b>client_error:</b> la operación falló debido a una causa atribuible al cliente/llamador. Por ejemplo, si hay parámetros de solicitud de API no válidos, tiempo de espera de conexión del cliente o limitación.</li><li><b>internal_error:</b> la operación falló debido a un error interno inesperado.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>cadena</td><td>Proporciona detalles adicionales sobre el resultado del evento.</td></tr><tr><td>eventProcessedTime</td><td>cadena</td><td>Marca de tiempo de cuando el evento estuvo disponible en el Registro de actividad. Para ver la marca de tiempo de cuando ocurrió el evento, use el atributo <code>eventTime</code>.</td></tr><tr><td>eventTime</td><td>cadena</td><td>Marca de tiempo de cuando ocurrió el evento</td></tr><tr><td>eventType</td><td>cadena</td><td>Tipo de evento</td></tr><tr><td>eventVersion</td><td>cadena</td><td>Versión de esquema del evento</td></tr><tr><td>initiatingSessionId</td><td>cadena</td><td>ID de la sesión del usuario que inició la operación</td></tr><tr><td>initiatingUrl</td><td>cadena</td><td>URL asociada a la solicitud que inició la operación, como la URL de un extremo de API de REST que se invocó.</td></tr><tr><td>initiatingUserAgent</td><td>cadena</td><td>Encabezado HTTP de User-Agent asociado con la solicitud que inició la operación</td></tr><tr><td>initiatingUserDisplayName</td><td>cadena</td><td>El nombre de visualización del usuario que inició la operación</td></tr><tr><td>initiatingUserEmail</td><td>cadena</td><td>Dirección de correo electrónico del usuario que inició la operación</td></tr><tr><td>initiatingUserId</td><td>cadena</td><td>ID del usuario que inició la operación</td></tr><tr><td>initiatingUserIpAddress</td><td>cadena</td><td>Dirección IP del cliente remoto de la solicitud que inició la operación. Una dirección IPv4 o IPv6 válida.</td></tr><tr><td>initiatingUserRole</td><td>cadena</td><td>Rol o nivel de privilegios que permitió al usuario iniciador realizar la operación</td></tr><tr><td>podUri</td><td>cadena</td><td>Identificador de recursos uniforme (URI) del pod donde se produjo la operación</td></tr><tr><td>siteId</td><td>cadena</td><td>ID del sitio donde se produjo la operación</td></tr><tr><td>siteName</td><td>cadena</td><td>Nombre del sitio donde ocurrió la operación</td></tr><tr><td>siteUri</td><td>cadena</td><td>Identificador de recursos uniforme (URI) del sitio donde se produjo la operación</td></tr><tr><td>tenantId</td><td>cadena</td><td>Identificación del inquilino donde se produjo la operación</td></tr><tr><td>tenantName</td><td>cadena</td><td>Nombre del inquilino donde ocurrió la operación</td></tr><tr><td>tenantUri</td><td>cadena</td><td>Identificador de recursos uniforme (URI) del inquilino donde se produjo la operación</td></tr><tr><td>traceUuid</td><td>cadena</td><td>UUID generado automáticamente idéntico en todos los eventos de un lote, como varios permisos cambiados por una sola acción del usuario.</td></tr></tbody></table>

## batch\_revoke\_personal\_access\_token

El evento `batch_revoke_personal_access_token` ocurre cuando se suspende o elimina un inquilino, o se elimina un usuario.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>patUserId</td><td>cadena</td><td>ID del usuario cuyos PAT fueron revocados. No se incluye si se revocaron los PAT para todo el inquilino.</td></tr></tbody></table>

## batch\_revoke\_session

El evento `batch_revoke_sessions` ocurre cuando se revocan todas las sesiones asociadas con un inquilino o usuario.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>sessionUserId</td><td>cadena</td><td>ID del usuario cuyas sesiones fueron revocadas. No se incluye si se revocaron las sesiones para todo el inquilino.</td></tr></tbody></table>

## create\_or\_update\_oidc\_config

El evento `create_or_update_oidc_config` ocurre cuando se cambió la configuración de OIDC.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>isSecretUpdated</td><td>booleano</td><td>Indica si el secreto se ha actualizado. El valor secreto real no se registra. Este atributo ayuda a los administradores a realizar un seguimiento de los cambios en su organización, como aquellos que afectan la funcionalidad del sistema o garantizan que las rotaciones secretas programadas se lleven a cabo correctamente.</td></tr><tr><td>newSettingsValue</td><td>cadena</td><td>Nueva configuración de OIDC</td></tr><tr><td>oldSettingsValue</td><td>cadena</td><td>Configuraciones de OIDC anteriores</td></tr><tr><td>resourceId</td><td>cadena</td><td>Identificación de recurso de una configuración OIDC</td></tr></tbody></table>

## create\_or\_update\_saml\_config

El evento `create_or_update_saml_config` ocurre cuando se cambió la configuración de SAML.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>newSettingsValue</td><td>cadena</td><td>Nueva configuración de SAML</td></tr><tr><td>oldSettingsValue</td><td>cadena</td><td>Configuraciones de SAML anteriores</td></tr><tr><td>resourceId</td><td>cadena</td><td>Identificación de recurso de una configuración SAML</td></tr></tbody></table>

## create\_or\_update\_uat\_configuration

El evento `create_or_update_uat_configuration` se produce cuando se realizan cambios en la configuración de Unified Access Token (UAT) JSON Web Token (JWT). Este evento se utiliza para realizar un seguimiento de los cambios para el cumplimiento de la seguridad y la resolución de problemas.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>configId</td><td>cadena</td><td>Identificador único (UUID) de la configuración de JWT de UAT</td></tr><tr><td>isSecretUpdated</td><td>booleano</td><td>Indica si el secreto se ha actualizado. El valor secreto real no se registra. Este atributo ayuda a los administradores a realizar un seguimiento de los cambios en la clave pública o los valores de jwks_uri.</td></tr><tr><td>issuer</td><td>cadena</td><td>Valor de reclamación del emisor de JWT. Se utiliza para identificar al IdP afectado por el cambio de configuración.</td></tr><tr><td>newSettingsValue</td><td>cadena</td><td>Nueva configuración de JWT de UAT. Los valores son JSON serializados y excluyen claves confidenciales, como publicKey y publicKeyActive.</td></tr><tr><td>oldSettingsValue</td><td>cadena</td><td>Configuración de UAT de JWT anterior. Los valores son JSON serializados y excluyen claves confidenciales, como publicKey y publicKeyActive.</td></tr></tbody></table>

## create\_personal\_access\_token

El evento `create_personal_access_token` ocurre cuando se genera un token de acceso personal (PAT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>expiresAt</td><td>cadena</td><td>Marca de tiempo cuando expira el PAT. No incluido si el intento de creación falló.</td></tr><tr><td>tokenId</td><td>cadena</td><td>ID del PAT creado. No incluido si el intento de creación falló.</td></tr><tr><td>tokenName</td><td>cadena</td><td>Nombre del PAT</td></tr></tbody></table>

## create\_private\_connection

El evento `create_private_connection` ocurre cuando se crea una conexión privada.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>descripción</td><td>cadena</td><td>Descripción de la conexión privada</td></tr><tr><td>endpointServiceName</td><td>cadena</td><td>Nombre del servicio de extremo de AWS de la conexión privada</td></tr><tr><td>name</td><td>cadena</td><td>Nombre de la conexión privada</td></tr><tr><td>privateConnectionId</td><td>cadena</td><td>ID de la conexión privada creada</td></tr><tr><td>region</td><td>cadena</td><td>Región de AWS donde se crea la conexión privada</td></tr></tbody></table>

## create\_site

El evento `create_site` ocurre cuando se crea un sitio en un inquilino.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td colspan="3">Este evento solo utiliza atributos comunes. Para obtener más información, consulte la sección <a href="#common-attributes">Atributos comunes</a> que aparece más adelante en este tema.</td></tr></tbody></table>

## create\_tenant

El evento `create_tenant` ocurre cuando se crea un inquilino.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td colspan="3">Este evento solo utiliza atributos comunes. Para obtener más información, consulte la sección <a href="#common-attributes">Atributos comunes</a> que aparece más adelante en este tema.</td></tr></tbody></table>

## create\_user

El evento `create_user` ocurre cuando se crea un nuevo usuario en un inquilino.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>CorreoElectrónico</td><td>cadena</td><td>Correo electrónico del usuario agregado al inquilino</td></tr><tr><td>language</td><td>cadena</td><td>Código de idioma del usuario agregado al inquilino</td></tr><tr><td>locale</td><td>cadena</td><td>Código de configuración regional del usuario agregado al inquilino</td></tr><tr><td>userId</td><td>cadena</td><td>Identificador único del usuario agregado al inquilino</td></tr><tr><td>userName</td><td>cadena</td><td>Nombre del usuario agregado al inquilino</td></tr></tbody></table>

## create\_uat\_revocation

El evento `create_uat_revocation` se produce cuando se agrega un JSON Web Token (JWT) a la lista de bloqueo. Este evento se utiliza para realizar un seguimiento de los cambios para el cumplimiento de la seguridad y el control de acceso.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>revokedJwtRecords</td><td>cadena</td><td>Matriz JSON de registros JWT añadidos a la lista de bloqueados. Cada registro contiene “jti” (ID de JWT) y “exp” (marca de tiempo de caducidad en segundos de época Unix).</td></tr></tbody></table>

## delete\_oidc\_config

El evento `delete_oidc_config` ocurre cuando se elimina la configuración de OIDC.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>idpConfigurationId</td><td>cadena</td><td>ID de la configuración del IdP</td></tr><tr><td>idpConfigurationName</td><td>cadena</td><td>Nombre de la configuración del IdP</td></tr><tr><td>resourceId</td><td>cadena</td><td>Identificación del recurso de la configuración de OIDC</td></tr></tbody></table>

## delete\_private\_connection

El evento `delete_private_connection` ocurre cuando se elimina una conexión privada en un inquilino.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>privateConnectionId</td><td>cadena</td><td>ID de la conexión privada eliminada</td></tr></tbody></table>

## delete\_saml\_config

El evento `delete_saml_config` ocurre cuando se elimina la configuración de SAML.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>idpConfigurationId</td><td>cadena</td><td>ID de la configuración del IdP</td></tr><tr><td>idpConfigurationName</td><td>cadena</td><td>Nombre de la configuración del IdP</td></tr><tr><td>resourceId</td><td>cadena</td><td>Identificación del recurso de la configuración de SAML</td></tr></tbody></table>

## delete\_site

El evento `delete_site` ocurre cuando se elimina un sitio en un inquilino.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td colspan="3">Este evento solo utiliza atributos comunes. Para obtener más información, consulte la sección <a href="#common-attributes">Atributos comunes</a> que aparece más adelante en este tema.</td></tr></tbody></table>

## delete\_tenant

El evento `delete_tenant` ocurre cuando se elimina un inquilino.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td colspan="3">Este evento solo utiliza atributos comunes. Para obtener más información, consulte la sección <a href="#common-attributes">Atributos comunes</a> que aparece más adelante en este tema.</td></tr></tbody></table>

## delete\_user

El evento `delete_user` ocurre cuando se elimina un usuario de un inquilino.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>CorreoElectrónico</td><td>cadena</td><td>Correo electrónico del usuario eliminado</td></tr><tr><td>userId</td><td>cadena</td><td>ID del usuario eliminado</td></tr><tr><td>userName</td><td>cadena</td><td>Nombre de usuario del usuario eliminado</td></tr></tbody></table>

## delete\_uat\_configuration

El evento `delete_uat_configuration` se produce cuando se elimina una configuración de JSON Web Token (JWT) para un proveedor de identidades (IdP). Este evento se utiliza para realizar un seguimiento de los cambios para el cumplimiento de la seguridad y la supervisión del acceso.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>configId</td><td>cadena</td><td>Identificador único (UUID) de la configuración de JWT de UAT eliminada</td></tr><tr><td>issuer</td><td>cadena</td><td>Valor de la reclamación de emisor JWT de la configuración eliminada. Se utiliza para identificar al IdP afectado.</td></tr></tbody></table>

## delete\_uat\_revocation

El evento `delete_uat_revocation` se produce cuando se elimina un JSON Web Token (JWT) de la lista de bloqueados.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>jti</td><td>cadena</td><td>ID de JWT eliminado de la lista de bloqueados</td></tr></tbody></table>

## get\_sites

El evento `get_sites` ocurre cuando se solicita una lista de sitios bajo un inquilino.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td colspan="3">Este evento solo utiliza atributos comunes. Para obtener más información, consulte la sección <a href="#common-attributes">Atributos comunes</a> que aparece más adelante en este tema.</td></tr></tbody></table>

## get\_users

El evento `get_user` ocurre cuando se solicita una lista de usuarios dentro de un inquilino o sitio.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td colspan="3">Este evento solo utiliza atributos comunes. Para obtener más información, consulte la sección <a href="#common-attributes">Atributos comunes</a> que aparece más adelante en este tema.</td></tr></tbody></table>

## jwt\_login

El evento `jwt_login` se produce al iniciar sesión en Tableau Cloud Manager (TCM) con un JSON Web Token (JWT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>jti</td><td>cadena</td><td>Reclamación de ID de JWT. Se utiliza para realizar un seguimiento del token al iniciar sesión en TCM.</td></tr><tr><td>jwtType</td><td>cadena</td><td>Tipo de JWT utilizado para la solicitud de inicio de sesión</td></tr><tr><td>newSessionId</td><td>cadena</td><td>ID de la sesión creada por la solicitud de inicio de sesión. Este atributo no se incluye para los intentos de inicio de sesión fallidos.</td></tr></tbody></table>

## list\_personal\_access\_tokens

El evento `list_personal_access_tokens` ocurre cuando se solicitan todos los tokens de acceso personal (PAT) válidos en Tableau Cloud Manager (TCM).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td colspan="3">Este evento solo utiliza atributos comunes. Para obtener más información, consulte la sección <a href="#common-attributes">Atributos comunes</a> que aparece más adelante en este tema.</td></tr></tbody></table>

## merge\_tenant

El evento `merge_tenant` ocurre cuando un inquilino de Tableau Cloud Manager se fusiona con otro inquilino. Esta consolidación permite a los administradores de la nube gestionar todos los sitios bajo un solo inquilino y beneficiarse de una gobernanza unificada.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>sourceTenantId</td><td>cadena</td><td>ID del inquilino de origen en la operación de fusión</td></tr><tr><td>sourceTenantName</td><td>cadena</td><td>Nombre del inquilino de origen en la operación de fusión</td></tr><tr><td>sourceTenantUri</td><td>cadena</td><td>Identificador de recursos uniforme (URI) del inquilino de origen en la operación de fusión</td></tr></tbody></table>

## migrate\_site

El evento `migrate_site` ocurre cuando se migra un sitio a un inquilino.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td colspan="3">Este evento solo utiliza atributos comunes. Para obtener más información, consulte la sección <a href="#common-attributes">Atributos comunes</a> que aparece más adelante en este tema.</td></tr></tbody></table>

## personal\_access\_token\_login

El evento `personal_access_token_login` ocurre cuando se utiliza un token de acceso personal (PAT) para iniciar sesión en Tableau Cloud Manager.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>newSessionId</td><td>cadena</td><td>ID de la sesión creada por esta solicitud de inicio de sesión. No incluido si el inicio de sesión falló.</td></tr><tr><td>tokenId</td><td>cadena</td><td>ID del PAT utilizado para iniciar sesión</td></tr><tr><td>tokenName</td><td>cadena</td><td>Nombre del PAT</td></tr></tbody></table>

## reactivate\_site

El evento `reactivate_site` ocurre cuando se reactiva un sitio de un inquilino.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td colspan="3">Este evento solo utiliza atributos comunes. Para obtener más información, consulte la sección <a href="#common-attributes">Atributos comunes</a> que aparece más adelante en este tema.</td></tr></tbody></table>

## revoke\_personal\_access\_token

El evento `revoke_personal_access_token` ocurre cuando se revoca un token de acceso personal (PAT) en Tableau Cloud Manager.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>tokenId</td><td>cadena</td><td>Se revocó la identificación del PAT</td></tr><tr><td>tokenName</td><td>cadena</td><td>Nombre del PAT</td></tr></tbody></table>

## revoke\_session

El evento `revoke_session` ocurre cuando un usuario cierra la sesión debido a una sesión revocada, como cuando un usuario cierra la sesión explícitamente o cuando la sesión expira.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td colspan="3">Este evento solo utiliza atributos comunes. Para obtener más información, consulte la sección <a href="#common-attributes">Atributos comunes</a> que aparece más adelante en este tema.</td></tr></tbody></table>

## site\_capacity\_change

El evento `site_capacity_change` ocurre cuando se cambia la asignación de capacidad para un sitio específico. Cada evento se aplica a un único tipo de capacidad. Cambiar varias capacidades produce un evento separado para cada una.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>capacityName</td><td>cadena</td><td>Nombre canónico del tipo de capacidad que se cambió</td></tr><tr><td>newCapacityAmount</td><td>entero</td><td>Nueva cantidad de capacidad asignada al sitio</td></tr><tr><td>oldCapacityAmount</td><td>entero</td><td>Cantidad de capacidad anterior asignada al sitio</td></tr></tbody></table>

## site\_capacity\_default\_change

El evento `site_capacity_default_change` ocurre cuando la asignación de capacidad predeterminada del sitio cambia en el nivel de inquilino. El valor predeterminado se aplica a los nuevos sitios agregados al inquilino y no cambia los sitios existentes. Debido a que el cambio establece el valor predeterminado del inquilino en lugar de modificar un sitio específico, los atributos `siteId`, `siteName`y `siteUri` son nulos.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>capacityName</td><td>cadena</td><td>Nombre canónico del tipo de capacidad que se cambió</td></tr><tr><td>newCapacityAmount</td><td>entero</td><td>Nueva cantidad de capacidad predeterminada</td></tr><tr><td>oldCapacityAmount</td><td>entero</td><td>Cantidad de capacidad predeterminada anterior</td></tr></tbody></table>

## site\_limits\_change

El evento `site_limits_change` ocurre cuando se modifican los límites de capacidad de la licencia a nivel de sitio para los roles en el sitio (Creator, Explorer o Viewer).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>newCreatorCapacity</td><td>entero</td><td>Nuevo valor para el límite del rol en el sitio Creator. No incluido si el nuevo límite es el límite de nube predeterminado.</td></tr><tr><td>newCreatorCapacityIsDefaultCloudLimit</td><td>booleano</td><td>El nuevo límite de Creators se estableció en el límite de nube predeterminado</td></tr><tr><td>newExplorerCapacity</td><td>entero</td><td>Nuevo valor para el límite del rol en el sitio Explorer. No incluido si el nuevo límite es el límite de nube predeterminado.</td></tr><tr><td>newExplorerCapacityIsDefaultCloudLimit</td><td>booleano</td><td>El nuevo límite de Explorer se estableció en el límite de nube predeterminado</td></tr><tr><td>newViewerCapacity</td><td>entero</td><td>Nuevo valor para el límite del rol en el sitio Viewer de Tableau. No incluido si el nuevo límite es el límite de nube predeterminado.</td></tr><tr><td>newViewerCapacityIsDefaultCloudLimit</td><td>booleano</td><td>El nuevo límite de Viewer se estableció en el límite de nube predeterminado</td></tr><tr><td>oldCreatorCapacity</td><td>entero</td><td>Valor anterior para el límite del rol en el sitio Creator. No incluido si el límite anterior era el límite de nube predeterminado.</td></tr><tr><td>oldCreatorCapacityIsDefaultCloudLimit</td><td>booleano</td><td>El límite anterior de Creators se estableció en el límite de nube predeterminado</td></tr><tr><td>oldExplorerCapacity</td><td>entero</td><td>Valor anterior para el límite del rol en el sitio Explorer. No incluido si el límite anterior era el límite de nube predeterminado.</td></tr><tr><td>oldExplorerCapacityIsDefaultCloudLimit</td><td>booleano</td><td>El límite anterior de Explorer se estableció en el límite de nube predeterminado</td></tr><tr><td>oldViewerCapacity</td><td>entero</td><td>Valor anterior para el límite del rol en el sitio Viewer. No incluido si el límite anterior era el límite de nube predeterminado.</td></tr><tr><td>oldViewerCapacityIsDefaultCloudLimit</td><td>booleano</td><td>El límite anterior de Viewer se estableció en el límite de nube predeterminado</td></tr></tbody></table>

## suspend\_site

El evento `suspend_site` ocurre cuando se suspende un sitio de un inquilino.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>suspensionSource</td><td>cadena</td><td>Fuente de la suspensión del sitio</td></tr></tbody></table>

## tcm\_activity\_log\_access

El evento `tcm_activity_log_access` ocurre cuando se accede a los datos del registro de actividad de Tableau Cloud Manager (TCM).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>eventProcessedTimeEnd</td><td>cadena</td><td>Hora de finalización (basada en la marca de tiempo procesada de los eventos) de los datos a los que se accedió. Si no se incluye, se presupone que se accedió a todos los datos disponibles.</td></tr><tr><td>eventProcessedTimeStart</td><td>cadena</td><td>Hora de inicio (basada en la marca de tiempo procesada de los eventos) de los datos a los que se accedió. Si no se incluye, se presupone que se accedió a todos los datos disponibles.</td></tr><tr><td>eventTypeAccessed</td><td>cadena</td><td>Tipo de eventos a los que se accede. Si no se incluye, se presupone que se accedió a todos los datos disponibles.</td></tr></tbody></table>

## track\_private\_connection\_usage

El evento `track_private_connection_usage` supervisa el uso de la conexión privada en un inquilino y registra datos cada hora.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>endpointId</td><td>cadena</td><td>El ID del extremo de la nube privada virtual (VPC) de la conexión privada</td></tr><tr><td>endpointServiceName</td><td>cadena</td><td>Nombre del servicio de extremo de AWS de la conexión privada</td></tr><tr><td>endpointServiceRegion</td><td>cadena</td><td>Región de servicio de extremo de AWS de la conexión privada</td></tr><tr><td>usageQuantity</td><td>long</td><td>La cantidad de datos transferidos a través de una conexión privada, en bytes. Este valor refleja el uso de la hora anterior a la entrada del registro.</td></tr></tbody></table>

## update\_personal\_access\_token

El evento `update_personal_access_token` ocurre cuando se actualiza un token de acceso personal (PAT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>expiresAt</td><td>cadena</td><td>Marca de tiempo cuando expira el PAT</td></tr><tr><td>tokenId</td><td>cadena</td><td>ID del PAT creado. No incluido si el intento de creación falló.</td></tr><tr><td>tokenName</td><td>cadena</td><td>Nombre del PAT</td></tr></tbody></table>

## update\_private\_connection

El evento `update_private_connection` ocurre cuando se actualiza una conexión privada.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>newDescription</td><td>cadena</td><td>Nueva descripción de la conexión privada</td></tr><tr><td>newSiteIds</td><td>cadena</td><td>Lista separada por comas de los nuevos ID de sitios de conexión privada.</td></tr><tr><td>oldDescription</td><td>cadena</td><td>Descripción previa de la conexión privada</td></tr><tr><td>oldSiteIds</td><td>cadena</td><td>Lista separada por comas de los ID anteriores del sitio de conexión privada.</td></tr><tr><td>privateConnectionId</td><td>cadena</td><td>ID de la conexión privada actualizada</td></tr></tbody></table>

## update\_session

El evento `update_session` ocurre cuando se actualiza el tiempo de expiración de una sesión.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>expiresAt</td><td>cadena</td><td>Nuevo tiempo de expiración de la sesión</td></tr></tbody></table>

## update\_tenant

El evento `update_tenant` ocurre cuando se actualiza el nombre o el estado del inquilino.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>newStatus</td><td>cadena</td><td>Estado del inquilino después de la actualización</td></tr><tr><td>newTenantName</td><td>cadena</td><td>Nombre del inquilino después de la actualización</td></tr><tr><td>newTenantOrg62Id</td><td>cadena</td><td>ID de inquilino Org62 después de la actualización</td></tr><tr><td>newTenantUri</td><td>cadena</td><td>Identificador de recursos uniforme (URI) del inquilino después de la actualización</td></tr><tr><td>oldStatus</td><td>cadena</td><td>Estado del inquilino antes de la actualización</td></tr><tr><td>oldTenantOrg62Id</td><td>cadena</td><td>ID de inquilino Org62 antes de la actualización</td></tr></tbody></table>

## update\_user

El evento `update_user` ocurre cuando se actualiza un usuario existente en el inquilino.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>newEmail</td><td>cadena</td><td>Nuevo correo electrónico del usuario</td></tr><tr><td>newLanguage</td><td>cadena</td><td>Nuevo código de idioma del usuario</td></tr><tr><td>newLocale</td><td>cadena</td><td>Nuevo código regional del usuario</td></tr><tr><td>oldEmail</td><td>cadena</td><td>Correo electrónico anterior del usuario</td></tr><tr><td>oldLanguage</td><td>cadena</td><td>Código de idioma anterior del usuario</td></tr><tr><td>oldLocale</td><td>cadena</td><td>Código regional anterior del usuario</td></tr><tr><td>userId</td><td>cadena</td><td>ID único del usuario agregado</td></tr><tr><td>userName</td><td>cadena</td><td>Nombre del usuario agregado al inquilino</td></tr></tbody></table>

## update\_user\_site\_role

El evento `update_user_site_role` ocurre cuando se actualiza el acceso de un usuario a un sitio, ya sea agregando, cambiando o eliminando su rol en el sitio.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>CorreoElectrónico</td><td>cadena</td><td>Correo electrónico del usuario agregado al inquilino</td></tr><tr><td>newIdp</td><td>cadena</td><td>Nuevo método de autenticación asignado al usuario del sitio, o nulo si el usuario está siendo eliminado del sitio.</td></tr><tr><td>newRole</td><td>cadena</td><td>Nuevo rol del usuario en el sitio, o nulo si el usuario está siendo eliminado del sitio.</td></tr><tr><td>oldIdp</td><td>cadena</td><td>Método de autenticación anterior asignado al usuario del sitio, o nulo si el usuario no tenía previamente un rol en el sitio.</td></tr><tr><td>oldRole</td><td>cadena</td><td>Rol anterior del usuario en el sitio, o nulo si el usuario no tenía previamente un rol en el sitio.</td></tr><tr><td>userId</td><td>cadena</td><td>El identificador único del usuario</td></tr><tr><td>userName</td><td>cadena</td><td>Nombre del usuario agregado al sitio</td></tr></tbody></table>

## update\_user\_tenant\_role

El evento `update_user_tenant_role` ocurre cuando se actualiza el acceso de un usuario a un inquilino al agregar, cambiar o eliminar el rol de administrador de la nube.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>CorreoElectrónico</td><td>cadena</td><td>Correo electrónico del usuario agregado al inquilino</td></tr><tr><td>newIdp</td><td>cadena</td><td>Nuevo método de autenticación asignado al usuario inquilino, o nulo si el usuario está siendo eliminado del inquilino.</td></tr><tr><td>newRole</td><td>cadena</td><td>Nuevo rol del usuario en el inquilino, o nulo si el usuario está siendo eliminado del inquilino.</td></tr><tr><td>oldIdp</td><td>cadena</td><td>Método de autenticación anterior asignado al usuario inquilino, o nulo si el usuario no tenía previamente un rol en el inquilino.</td></tr><tr><td>oldRole</td><td>cadena</td><td>Rol anterior del usuario en el inquilino, o nulo si el usuario no tenía previamente un rol en el inquilino.</td></tr><tr><td>userId</td><td>cadena</td><td>El identificador único del usuario</td></tr><tr><td>userName</td><td>cadena</td><td>Nombre del usuario agregado al inquilino</td></tr></tbody></table>

## user\_login\_create\_session

El evento `user_login_create_session` ocurre cuando un usuario inicia sesión en Tableau Cloud Manager (TCM) a través de la página de inicio de sesión u otro inicio de sesión interactivo.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>expiresAt</td><td>cadena</td><td>Marca de tiempo cuando expira la sesión. No incluido si el intento de creación falló.</td></tr><tr><td>idpId</td><td>cadena</td><td>ID del IdP, que indica cómo se autentica el usuario.</td></tr><tr><td>idpName</td><td>cadena</td><td>Nombre del IdP, que indica cómo se autentica el usuario.</td></tr><tr><td>newSessionId</td><td>cadena</td><td>Nueva ID de la clave de sesión. No incluido si el intento de creación falló.</td></tr></tbody></table>

## validate\_uat\_jwt

El evento `validate_uat_jwt` se produce al validar un token web JSON (JWT).

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>configId</td><td>cadena</td><td>ID de configuración de JWT utilizado para la validación</td></tr><tr><td>jti</td><td>cadena</td><td>Reclamación de ID de JWT. Se utiliza para rastrear el token al iniciar sesión.</td></tr><tr><td>jwtIssuer</td><td>cadena</td><td>Reclamación del emisor JWT (iss)</td></tr><tr><td>resourceId</td><td>cadena</td><td>Identificador del recurso pasado al punto de conexión de validación. O bien tenantId o siteId.</td></tr><tr><td>scope</td><td>cadena</td><td>Reclamación de alcance JWT utilizada para la autorización</td></tr><tr><td>tokenExpirationTime</td><td>cadena</td><td>Valor de reclamación del tiempo de caducidad de JWT (exp)</td></tr><tr><td>username</td><td>cadena</td><td>Nombre de usuario incluido en el JWT</td></tr></tbody></table>