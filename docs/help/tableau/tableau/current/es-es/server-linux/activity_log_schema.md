---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6d5f3390247e3b2b1c95454d01694448c32c2dc52b041f6e63550c10947fb95
title: Referencia de tipo de evento de sitio de registro de actividad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/activity_log_schema.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/activity_log_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4b23a24fe82afb6a9f9db960834bb5bedf00cc9f66df7b7f85c07888ce8a77a
description: Reference of Activity Log site event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Referencia de tipo de evento de sitio de registro de actividad

Este tema describe los tipos y atributos de eventos de sitio del registro de actividad.

## Detalles del tipo de evento

El siguiente contenido describe los tipos de eventos de sitio y sus atributos en el Registro de actividad.Utilice la lista ordenada alfabéticamente de tipos de eventos de la derecha, o **ctrl/cmd-f** para ir directamente a las palabras clave que tenga en mente.

**Nota:** Las marcas de tiempo de los eventos se registran en formato ISO 8601 UTC.

## Atributos comunes

La tabla contiene atributos comunes para todos los eventos del Registro de actividad.Para atributos específicos de eventos, revise las tablas de eventos individuales en este tema.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>actorUserId</td><td>entero</td><td>El ID del usuario que realizó la acción que inició el evento</td></tr><tr><td>actorUserLuid</td><td>cadena</td><td>El LUID del usuario que realizó la acción que inició el evento</td></tr><tr><td>eventOutcome</td><td>cadena</td><td>Representa el resultado final de la operación.Los valores posibles incluyen:<ul><li><b>success:</b> la operación intentada se completó con éxito.</li><li><b>unauthorized:</b> el usuario iniciador no estaba autorizado para realizar la operación.</li><li><b>client_error:</b> la operación falló debido a una causa atribuible al cliente/llamador.Por ejemplo, si hay parámetros de solicitud de API no válidos, tiempo de espera de conexión del cliente o limitación.</li><li><b>internal_error:</b> la operación falló debido a un error interno inesperado.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>cadena</td><td>Proporciona detalles adicionales sobre el resultado del evento.</td></tr><tr><td>eventProcessedTime</td><td>cadena</td><td>Marca de tiempo de cuando el evento estuvo disponible en el Registro de actividad.Este atributo se aplica a los eventos escritos después de la migración de Hyperforce en marzo de 2026.Para ver la marca de tiempo de cuando ocurrió el evento, use el atributo <code>eventTime</code>.</td></tr><tr><td>eventTime</td><td>cadena</td><td>Marca de tiempo de cuando ocurrió el evento</td></tr><tr><td>initiatingUserId</td><td>entero</td><td>ID del usuario iniciador.Este valor suele ser el mismo que <code>actorUserId</code> y solo difiere en la autenticación delegada, como los vales de confianza o la suplantación.Durante la suplantación, es el ID del usuario administrativo que inició la sesión.Cuando la sesión no tiene ningún usuario iniciador o no existe ninguna sesión, <code>initiatingUserId</code> utiliza el valor de <code>actorUserId</code>.</td></tr><tr><td>initiatingUserLuid</td><td>cadena</td><td>LUID del usuario iniciador.Para la suplantación, es el LUID del usuario administrativo que inició la suplantación.Para el inicio de sesión estándar, el valor es el mismo que <code>actorUserLuid</code>.</td></tr><tr><td>licensingRoleName</td><td>cadena</td><td>Nombre del rol de licencia del usuario cuando ocurrió el evento</td></tr><tr><td>serviceName</td><td>cadena</td><td>Nombre del servicio que inició el evento, como vizportal, vizqlserver o sitesaml.</td></tr><tr><td>siteLuid</td><td>cadena</td><td>LUID del sitio de Tableau donde tuvo lugar el evento</td></tr><tr><td>siteRoleId</td><td>entero</td><td>El ID del rol en el sitio del usuario.El valor 0 = SiteAdministratorExplorer (Explorer del administrador del sitio), 1 = SupportUser (Usuario de soporte), 2 = ExplorerCanPublish (Explorer (Puede publicar)), 3 = Explorer, 7 = Guest (Invitado), 8 = Unlicensed (Sin licencia), 9 = Viewer, 10 = Creator y 11 = SiteAdministratorCreator (Creator del administrador del sitio).</td></tr><tr><td>systemAdminLevel</td><td>entero</td><td>Indica si el usuario es un administrador de sistema.El valor 10 es un administrador de sitio, 0 no es un administrador de sitio.</td></tr></tbody></table>

## add\_delete\_user\_to\_group

El evento `add_delete_user_to_group` se registra cuando se agrega o elimina un usuario de un grupo.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>Identificación del grupo</td><td>entero</td><td>El ID del grupo</td></tr><tr><td>groupLuid</td><td>cadena</td><td>El LUID del grupo</td></tr><tr><td>groupOperation</td><td>cadena</td><td>Operación de grupo, agregar o eliminar usuarios a un grupo</td></tr><tr><td>isError</td><td>booleano</td><td>Indica si el escenario de auditoría se completó con éxito o falló con un error</td></tr><tr><td>userId</td><td>entero</td><td>El ID del usuario</td></tr><tr><td>userLuid</td><td>cadena</td><td>El LUID del usuario</td></tr></tbody></table>

## content\_owner\_change

El evento `content_owner_change` se registra cuando cambia el propietario del contenido.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>contentId</td><td>entero</td><td>El ID del contenido en el que ha cambiado el propietario</td></tr><tr><td>contentLuid</td><td>cadena</td><td>LUID del contenido que ha cambiado de propietario</td></tr><tr><td>contentName</td><td>cadena</td><td>Nombre del contenido que ha cambiado de propietario</td></tr><tr><td>contentType</td><td>cadena</td><td>El tipo de contenido, como fuente de datos, libro de trabajo o vista</td></tr><tr><td>isError</td><td>booleano</td><td>Indica si el escenario de auditoría se completó con éxito o falló con un error</td></tr><tr><td>newOwnerId</td><td>entero</td><td>El ID del nuevo propietario del contenido</td></tr><tr><td>newOwnerLuid</td><td>cadena</td><td>El LUID del nuevo propietario del contenido</td></tr><tr><td>oldOwnerId</td><td>entero</td><td>El ID del antiguo propietario del contenido</td></tr><tr><td>oldOwnerLuid</td><td>cadena</td><td>El LUID del antiguo propietario del contenido</td></tr></tbody></table>

## create\_delete\_group

El evento `create_delete_group` se registra cuando se crea o elimina un grupo.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>groupDomain</td><td>cadena</td><td>El dominio del grupo, como local</td></tr><tr><td>Identificación del grupo</td><td>entero</td><td>El ID del grupo</td></tr><tr><td>groupLuid</td><td>cadena</td><td>El LUID del grupo</td></tr><tr><td>groupName</td><td>cadena</td><td>El nombre del grupo al que se le cambiaron los permisos.</td></tr><tr><td>groupOperation</td><td>cadena</td><td>Operación de grupo, ya sea crear o eliminar</td></tr><tr><td>isError</td><td>booleano</td><td>Indica si el escenario de auditoría se completó con éxito o falló con un error</td></tr></tbody></table>

## create\_permissions

El evento `create_permissions` se registra cuando se crea una nueva regla de permiso explícito.

**Nota:** Quedará obsoleto en octubre de 2024.Utilice el evento [set\_permissions](#set-permissions) en su lugar.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>authorizableType</td><td>cadena</td><td>El tipo de contenido al que se le cambiaron los permisos, como proyecto o libro de trabajo</td></tr><tr><td>capabilityId</td><td>entero</td><td>El ID de la capacidad.Una capacidad es la habilidad para realizar acciones en un contenido, como ver, filtrar, descargar o eliminar</td></tr><tr><td>capabilityValue</td><td>cadena</td><td>Descripción de la capacidad</td></tr><tr><td>contentId</td><td>entero</td><td>El ID del contenido que tenía los permisos actualizados</td></tr><tr><td>contentLuid</td><td>cadena</td><td>El LUID del elemento de contenido</td></tr><tr><td>contentName</td><td>cadena</td><td>El nombre del contenido en el que se han modificado los permisos</td></tr><tr><td>granteeId</td><td>entero</td><td>El ID del beneficiario</td></tr><tr><td>granteeLuid</td><td>cadena</td><td>El LUID del beneficiario</td></tr><tr><td>granteeType</td><td>cadena</td><td>El tipo de beneficiario, ya sea usuario o grupo</td></tr><tr><td>granteeValue</td><td>cadena</td><td>El valor de permisos actualizado, como "permiso de usuario" o "permiso de grupo"</td></tr><tr><td>isError</td><td>booleano</td><td>Indica si el escenario de auditoría se completó con éxito o falló con un error</td></tr></tbody></table>

## delete\_all\_permissions

El evento `delete_all_permissions` se registra cuando se eliminan todas las reglas de permisos explícitos para el contenido, normalmente cuando se elimina el contenido.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>authorizableType</td><td>cadena</td><td>El tipo de contenido al que se le cambiaron los permisos, como proyecto o libro de trabajo</td></tr><tr><td>contentId</td><td>entero</td><td>El ID del contenido que tenía los permisos actualizados</td></tr><tr><td>contentLuid</td><td>cadena</td><td>El LUID del contenido</td></tr><tr><td>contentName</td><td>cadena</td><td>El nombre del contenido en el que se han modificado los permisos</td></tr><tr><td>isError</td><td>booleano</td><td>Indica si el escenario de auditoría se completó con éxito o falló con un error</td></tr></tbody></table>

## delete\_permissions

El evento `delete_permissions` se registra cuando se elimina una regla de permiso explícita de un elemento de contenido a través de la API de REST.Para obtener más información, consulte [Métodos de permisos](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_permissions.htm) en la Ayuda de la API de REST de Tableau.

Otras formas de eliminar permisos se registran como eventos diferentes:

- Eliminar una capacidad en el cuadro de diálogo Permisos se registra como un evento `set_permissions` con un `permissionType` de `unspecified`, porque se reemplaza todo el conjunto de permisos del beneficiario.
- La eliminación de contenido se registra como `delete_all_permissions`.
- Eliminar un usuario o grupo se registra como `delete_permissions_grantee`.

Para capturar todas las eliminaciones de permisos, supervise `set_permissions`, `delete_all_permissions` y `delete_permissions_grantee`.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>authorizableType</td><td>cadena</td><td>El tipo de contenido al que se le cambiaron los permisos, como proyecto o libro de trabajo</td></tr><tr><td>capabilityId</td><td>entero</td><td>El ID de la capacidad.Una capacidad es la habilidad para realizar acciones en un contenido, como ver, filtrar, descargar o eliminar</td></tr><tr><td>capabilityValue</td><td>cadena</td><td>Descripción de la capacidad</td></tr><tr><td>contentId</td><td>entero</td><td>El ID del contenido que tenía los permisos actualizados</td></tr><tr><td>contentLuid</td><td>cadena</td><td>El LUID del contenido</td></tr><tr><td>contentName</td><td>cadena</td><td>El nombre del contenido en el que se han modificado los permisos</td></tr><tr><td>granteeId</td><td>entero</td><td>El ID del beneficiario</td></tr><tr><td>granteeLuid</td><td>cadena</td><td>El LUID del beneficiario.Este valor puede ser nulo si el beneficiario se eliminó recientemente o si el servicio de búsqueda de LUID no está disponible.El atributo <code>granteeId</code> siempre está presente.</td></tr><tr><td>granteeType</td><td>cadena</td><td>El tipo de beneficiario, ya sea usuario o grupo</td></tr><tr><td>granteeValue</td><td>cadena</td><td>El valor de permisos actualizado, como "permiso de usuario" o "permiso de grupo"</td></tr><tr><td>isError</td><td>booleano</td><td>Indica si el escenario de auditoría se completó con éxito o falló con un error</td></tr></tbody></table>

## delete\_permissions\_grantee

El evento `delete_permissions_grantee` se registra cuando se eliminan todas las reglas de permisos explícitos para un usuario o grupo, normalmente cuando se elimina el usuario o grupo.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>granteeId</td><td>entero</td><td>El ID del beneficiario</td></tr><tr><td>granteeLuid</td><td>cadena</td><td>El LUID del beneficiario.Este valor puede ser nulo si el beneficiario se eliminó recientemente o si el servicio de búsqueda de LUID no está disponible.El atributo <code>granteeId</code> siempre está presente.</td></tr><tr><td>granteeType</td><td>cadena</td><td>El tipo de beneficiario, ya sea usuario o grupo</td></tr><tr><td>isError</td><td>booleano</td><td>Indica si el escenario de auditoría se completó con éxito o falló con un error</td></tr></tbody></table>

## display\_sheet\_tabs

El evento `display_sheet_tabs` se registra cuando el valor "Vistas con pestañas" se actualiza en un libro de trabajo.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>displayTabs</td><td>booleano</td><td>Indica si las hojas del libro de trabajo se muestran como pestañas o no</td></tr><tr><td>isError</td><td>booleano</td><td>Indica si el escenario de auditoría se completó con éxito o falló con un error</td></tr><tr><td>workbookId</td><td>entero</td><td>El ID del libro de trabajo</td></tr></tbody></table>

## move\_content

El evento `move_content` se registra cuando se mueve el contenido, por ejemplo, al mover un libro de trabajo entre proyectos.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>contentId</td><td>entero</td><td>El ID del contenido en el que ha cambiado el propietario</td></tr><tr><td>contentLuid</td><td>cadena</td><td>LUID del contenido que ha cambiado de propietario</td></tr><tr><td>contentName</td><td>cadena</td><td>Nombre del contenido que ha cambiado de propietario</td></tr><tr><td>contentType</td><td>cadena</td><td>El tipo de contenido, como fuente de datos, libro de trabajo o vista</td></tr><tr><td>isError</td><td>booleano</td><td>Indica si el escenario de auditoría se completó con éxito o falló con un error</td></tr><tr><td>newContainerLuid</td><td>cadena</td><td>LUID del nuevo contenedor</td></tr><tr><td>newContainerType</td><td>cadena</td><td>El nuevo tipo de contenedor, como un proyecto</td></tr><tr><td>oldContainerLuid</td><td>cadena</td><td>LUID del contenedor anterior</td></tr><tr><td>oldContainerType</td><td>cadena</td><td>El tipo de contenedor anterior, como un proyecto</td></tr></tbody></table>

## project\_lock\_unlock

El evento `project_lock_unlock` se registra cuando los permisos del proyecto están bloqueados o desbloqueados.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>controllingProjectLuid</td><td>cadena</td><td>LUID del proyecto que controla los permisos para el proyecto anidado</td></tr><tr><td>isError</td><td>booleano</td><td>Indica si el escenario de auditoría se completó con éxito o falló con un error</td></tr><tr><td>projectLuid</td><td>cadena</td><td>LUID del proyecto</td></tr><tr><td>projectOperation</td><td>cadena</td><td>Operación del proyecto, ya sea bloqueo o desbloqueo</td></tr></tbody></table>

## set\_permissions

El evento `set_permissions` se registra cuando se crea o actualiza una regla de permisos para un elemento de contenido, normalmente al guardar los cambios en el cuadro de diálogo Permisos.La eliminación de una regla de permiso también se registra como este evento, con un `permissionType` de `unspecified`.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>authorizableType</td><td>cadena</td><td><p>El tipo de contenido al que se le cambiaron los permisos, como proyecto o libro de trabajo.</p></td></tr><tr><td>capabilityId</td><td>entero</td><td>El ID de la capacidad.Una capacidad es la habilidad para realizar una acción determinada en un contenido, como ver, filtrar, descargar o eliminar.</td></tr><tr><td>capabilityValue</td><td>cadena</td><td>Descripción de la capacidad</td></tr><tr><td>contentId</td><td>entero</td><td>El ID del contenido que tenía los permisos establecidos</td></tr><tr><td>contentLuid</td><td>cadena</td><td>El LUID del elemento de contenido</td></tr><tr><td>contentName</td><td>cadena</td><td>El nombre del contenido en el que se han establecido los permisos</td></tr><tr><td>granteeId</td><td>entero</td><td>El ID del beneficiario</td></tr><tr><td>granteeLuid</td><td>cadena</td><td>El LUID del beneficiario.Este valor puede ser nulo si el beneficiario se eliminó recientemente o si el servicio de búsqueda de LUID no está disponible.El atributo <code>granteeId</code> siempre está presente.</td></tr><tr><td>granteeType</td><td>cadena</td><td>El tipo de beneficiario, ya sea usuario o grupo</td></tr><tr><td>granteeValue</td><td>cadena</td><td>El valor de permisos establecidos, como "permiso de usuario" o "permiso de grupo"</td></tr><tr><td>isError</td><td>booleano</td><td>Indica si el escenario de auditoría se completó con éxito o falló con un error</td></tr><tr><td>permissionType</td><td>cadena</td><td>El tipo de permiso.Un valor <code>explicit</code> significa que se estableció una regla Permitir o Denegar.Un valor <code>unspecified</code> significa que se ha eliminado una regla o se ha establecido como heredada.</td></tr></tbody></table>

## update\_permissions

El evento `update_permissions` se registra cuando se actualiza una regla de permiso explícita para un elemento de contenido.

**Nota:** Quedará obsoleto en octubre de 2024.Utilice el evento [set\_permissions](#set-permissions) en su lugar.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>authorizableType</td><td>cadena</td><td>El tipo de contenido al que se le cambiaron los permisos, como proyecto o libro de trabajo</td></tr><tr><td>capabilityId</td><td>entero</td><td>El ID de la capacidad.Una capacidad es la habilidad para realizar acciones en un contenido, como ver, filtrar, descargar o eliminar</td></tr><tr><td>capabilityValue</td><td>cadena</td><td>Descripción de la capacidad</td></tr><tr><td>contentId</td><td>entero</td><td>El ID del contenido que tenía los permisos actualizados</td></tr><tr><td>contentLuid</td><td>cadena</td><td>El LUID del contenido</td></tr><tr><td>contentName</td><td>cadena</td><td>El nombre del contenido en el que se han modificado los permisos</td></tr><tr><td>granteeId</td><td>entero</td><td>El ID del beneficiario</td></tr><tr><td>granteeLuid</td><td>cadena</td><td>El LUID del beneficiario</td></tr><tr><td>granteeType</td><td>cadena</td><td>El tipo de beneficiario, ya sea usuario o grupo</td></tr><tr><td>granteeValue</td><td>cadena</td><td>El valor de permisos actualizado, como "permiso de usuario" o "permiso de grupo"</td></tr><tr><td>isError</td><td>booleano</td><td>Indica si el escenario de auditoría se completó con éxito o falló con un error</td></tr><tr><td>permissionType</td><td>cadena</td><td>El tipo de permiso, ya sea explícito o no especificado</td></tr></tbody></table>

## update\_permissions\_template

El evento `update_permissions_template` se registra cuando se actualiza una plantilla de permiso para un proyecto.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>authorizableType</td><td>cadena</td><td>El tipo de contenido al que se le cambiaron los permisos, como proyecto o libro de trabajo</td></tr><tr><td>capabilityId</td><td>entero</td><td>El ID de la capacidad.Una capacidad es la habilidad para realizar acciones en un contenido, como ver, filtrar, descargar o eliminar</td></tr><tr><td>capabilityValue</td><td>cadena</td><td>Descripción de la capacidad</td></tr><tr><td>contentId</td><td>entero</td><td>El ID del contenido que tenía los permisos actualizados</td></tr><tr><td>contentLuid</td><td>cadena</td><td>El LUID del contenido</td></tr><tr><td>contentName</td><td>cadena</td><td>El nombre del contenido en el que se han modificado los permisos</td></tr><tr><td>granteeId</td><td>entero</td><td>El ID del beneficiario</td></tr><tr><td>granteeLuid</td><td>cadena</td><td>El LUID del beneficiario.Este valor puede ser nulo si el beneficiario se eliminó recientemente o si el servicio de búsqueda de LUID no está disponible.El atributo <code>granteeId</code> siempre está presente.</td></tr><tr><td>granteeType</td><td>cadena</td><td>El tipo de beneficiario, ya sea usuario o grupo</td></tr><tr><td>granteeValue</td><td>cadena</td><td>El valor de permisos actualizado, como "permiso de usuario" o "permiso de grupo"</td></tr><tr><td>isError</td><td>booleano</td><td>Indica si el escenario de auditoría se completó con éxito o falló con un error</td></tr><tr><td>permissionType</td><td>cadena</td><td>El tipo de permiso.Un valor <code>explicit</code> significa que se estableció una regla Permitir o Denegar.Un valor <code>unspecified</code> significa que se ha eliminado una regla o se ha establecido como heredada.</td></tr><tr><td>templateType</td><td>cadena</td><td>El tipo de plantilla de permiso que se usa para cambiar los permisos, como libro de trabajo o fuente de datos</td></tr></tbody></table>

## user\_create\_delete

El evento `user_create_delete` se registra cuando se crea o elimina un usuario.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>Nombre del atributo</th><th>Tipo</th><th>Descripción</th></tr><tr><td>forUserName</td><td>cadena</td><td>El nombre del usuario cuya cuenta se creó, actualizó o eliminó</td></tr><tr><td>isError</td><td>booleano</td><td>Indica si el escenario de auditoría se completó con éxito o falló con un error</td></tr><tr><td>siteRole</td><td>cadena</td><td>Rol en el sitio del usuario.Determina el nivel máximo de acceso que puede tener un usuario en el sitio</td></tr><tr><td>targetUserId</td><td>entero</td><td>El ID del usuario cuya cuenta se creó, actualizó o eliminó</td></tr><tr><td>targetUserLuid</td><td>cadena</td><td>El LUID del usuario cuya cuenta se creó, actualizó o eliminó</td></tr><tr><td>userOperation</td><td>cadena</td><td>La acción realizada en un usuario, ya sea crear, eliminar o cambiar el rol del sitio</td></tr></tbody></table>