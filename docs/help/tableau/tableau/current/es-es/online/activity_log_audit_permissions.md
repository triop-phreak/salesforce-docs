---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 972a8c6f3b62d7361cd1bb5c060956d2ef23e225aa146d7a4346bfa92e57f583
title: Permisos de auditoría usando el registro de actividad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/activity_log_audit_permissions.md
canonical_url: https://help.tableau.com/current/online/es-es/activity_log_audit_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08801ac508824e8dff5857ae501a28d6844355b808be1e13fb80984f9dd66156
description: Audit which users changed content permissions and access controls using Activity Log events.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Permisos de auditoría usando el registro de actividad

La auditoría de permisos permite a los administradores del sistema supervisar qué usuarios han modificado los controles de acceso al contenido de Tableau.Hay dos formas de modificar el control de acceso: cambios _explícitos_ (cambiando las capacidades de permisos en un proyecto o elemento de contenido) y cambios _efectivos_ (al cambiar los roles de usuario en el sitio, la pertenencia a grupos, el contenido en movimiento, etc.).Todos estos cambios se registran para que los administradores puedan certificar que se mantienen los controles de acceso y seguridad.

Para obtener más información sobre cómo se evalúan las reglas de permisos, consulte [Permisos vigentes](https://help.tableau.com/current/online/es-es/permission_effective.htm).

## Formato de registro

Cada acción que modifique el acceso de un usuario o grupo al contenido obtendrá una entrada de registro.Cada entrada de registro está estructurada en formato JSON, con claves específicas que representan diferentes partes de la información.Una entrada de registro contiene dos partes:

- Metadatos: incluyen información sobre cuándo y dónde ocurrió una acción, así como qué usuario la realizó.
- Acción: contiene información sobre a qué parte del contenido se le cambiaron los permisos, qué capacidades se cambiaron y a qué valores se cambiaron las capacidades.

**Nota:** El registro de actividad registra los cambios realizados a través de la interfaz de usuario del cuadro de diálogo de permisos y la API de REST.Para obtener más información sobre los métodos de API, consulte [Métodos de permisos](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_permissions.htm).

Las entradas del registro de actividad no tienen formato y las claves no están clasificadas en ningún orden particular en los registros.Al auditar los permisos, puede combinar los datos del registro de actividad con otras fuentes de datos, como [Información de administración](https://help.tableau.com/current/online/es-es/adminview_insights.htm), para vincular ID a nombres y hacer que los eventos sean más fáciles de interpretar.

### Ejemplo

La siguiente es una entrada de registro de ejemplo que muestra que un grupo pudo conectarse a una fuente de datos.

{  
"actorUserId": 39872,  
"actorUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
"authorizableType": "DATASOURCE",  
"capabilityId": 32,  
"capabilityValue": "connect",  
"contentId": 2099835,  
"contentName": "Superstore ExtractNeal3",  
"eventTime": "2023-01-31T22:44:23.650058Z",  
"granteeId": 22,  
"granteeLuid": "dae0717a-d524-436d-b469-fadeaa22a5dd",  
"granteeType": "Group",  
"granteeValue": "GROUP\_ALLOW",  
"initiatingUserId": 39872,  
"initiatingUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
"isError": false,  
"eventCategory": "security",  
"eventType": "set\_permissions",  
"eventVersion": "1.0",  
"permissionType": "explicit",  
"siteLuid": "b45e272d-10c7-49d5-9037-e53ce47dbf4e"  
}

La entrada de registro captura información esencial sobre el evento, que incluye:

- `eventType` muestra que se produce un evento de conjunto de permisos
- `permissionType` muestra un cambio explícito en los permisos
- `contentId` muestra el ID del contenido que se modificó
- `authorizableType` muestra el tipo de contenido, en este caso, una fuente de datos
- `capabilityValue` muestra la capacidad que se cambió
- `granteeId` muestra el concesionario que se vio afectado
- `actorUserId` muestra el ID del usuario que realizó el cambio
- `eventTime` muestra la fecha y la hora del cambio

## Eventos

Las entradas de registro contienen varios tipos de eventos para cambios de permisos, como `content_owner_change` cuando el propietario del contenido cambia o `set_permissions` cuando se crea o actualiza una regla de permisos.Diferentes acciones producen diferentes eventos.Para obtener más información sobre los tipos de eventos, atributos y cuándo se registran, consulte [Referencia de tipo de evento de sitio de registro de actividad](https://help.tableau.com/current/online/es-es/activity_log_schema.htm).