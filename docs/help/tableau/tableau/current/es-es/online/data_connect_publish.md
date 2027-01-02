---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2c1ffffbf59327ad3fc2b466c7e11da3ad141794fa339cabbe29a95be638490
title: Publicar con Data Connect
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/data_connect_publish.md
canonical_url: https://help.tableau.com/current/online/es-es/data_connect_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf889a9f666fa80c200f60d7a28a467e997bd5f59b908b75d83992efddb4eb81
description: Publish and query private data with Data Connect, including query error troubleshooting.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Publicar con Data Connect

A partir de septiembre de 2025, Tableau Data Connect ya no está disponible para nuevas implementaciones. Recomendamos que los clientes existentes migren su implementación de Data Connect a [Conexión privada](https://help.tableau.com/current/online/es-es/private_connect_migrate_from_bridge.htm) o [Tableau Bridge](https://help.tableau.com/current/online/es-es/data_fresh_sync_section.htm). Data Connect se retirará en el futuro.

Data Connect es un producto administrado por los administradores del sitio. Sin embargo, puede atender consultas de todos los usuarios en un sitio de Tableau Cloud. Los Creators que publican contenido deberán tener en cuenta algunas cosas al conectarse a datos de redes privadas mediante Data Connect. Estos elementos se describen a continuación. Los Explorers y Viewers utilizarán Data Connect, pero en gran medida no sabrán si está en uso o no.

## Conectividad de base de datos

Data Connect implementa el cliente de Bridge que presta servicio a las consultas de base de datos. Los clientes de Bridge utilizados en Data Connect son implementaciones individuales de Tableau Bridge en Linux para contenedores. Por lo tanto, Data Connect admite todos los conectores de base de datos y patrones de autenticación de base de datos que admite Tableau Bridge en Linux para contenedores. Para obtener más información, consulte [Conectividad con Bridge](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm).

Data Connect admite fuentes de datos tanto en tiempo real como de extracción.

Data Connect solo admite controladores de bases de datos creados para Linux. Los controladores deben incluirse en la imagen base que los administradores del sitio configuran durante la configuración de Data Connect.

## Uso de Data Connect para consultar datos privados

Los Creators que necesitan conectarse a datos de redes privadas con Data Connect [siguen el mismo proceso de conexión a los datos](https://help.tableau.com/current/pro/desktop/es-es/basicconnectoverview.htm) con Tableau Desktop y de publicación en Tableau Cloud. Se requieren dos pasos adicionales para mantener los datos actualizados con Data Connect:

- Al configurar Data Connect, los administradores del sitio crean agrupaciones. Las agrupaciones definen los dominios de base de datos que utilizarán Data Connect. Las consultas a ese dominio de base de datos se envían al cliente Data Connect Bridge.
- (Solo fuentes de datos publicadas) Los propietarios de fuentes de datos deben realizar una acción adicional para cada fuente de datos después de publicarla en Tableau Cloud para usar Data Connect.

Después de publicar una fuente de datos, puede rotar las credenciales de esa fuente de datos y actualizar otros aspectos de la información de conexión. Consulte [Actualizar la información de conexión de Bridge](https://help.tableau.com/current/online/es-es/to_sync_client_settings.htm)

- **Uso de fuentes de datos insertadas**: Data Connect admite la consulta de fuentes de datos insertadas. Existen muchas ventajas en utilizar fuentes de datos publicadas para escalar fuentes de datos centralizadas. Para obtener más información, consulte [Usar fuentes de datos publicadas](https://help.tableau.com/current/online/es-es/to_bridge_eds.htm).
- **Configuración de programas de actualización**: Data Connect le permite programar actualizaciones de datos de extracción de forma periódica. Consulte [Configurar un programa de actualización de red privada](https://help.tableau.com/current/online/es-es/to_sync_schedule.htm)
- **Administrar alertas por correo electrónico**: Si el administrador del sitio lo habilita, recibirá alertas por correo electrónico sobre errores de actualización para todas las fuentes de datos de su propiedad. Cuando Data Connect administra las actualizaciones de sus fuentes de datos, el tipo de alertas que recibe, el momento en que recibe las alertas y las alertas que puede configurar será diferente a los de las alertas de Tableau Cloud. Consulte [Administrar alertas de correo electrónico para Bridge.](https://help.tableau.com/current/online/es-es/to_bridge_eds.htm)

## Solución de errores de consultas individuales

Los trabajos individuales se administran a través del cliente de Bridge de Data Connect. Para determinar la causa subyacente, los pasos de solución de problemas necesarios dependerán del escenario del usuario.

Los administradores del sitio tienen acceso a los datos sobre todos los trabajos de actualización atendidos por Data Connect. Para obtener más información sobre cómo acceder a estos datos, consulte [Supervisión del estado de las consultas de Data Connect](https://help.tableau.com/current/online/es-es/data_connect_admin.htm#Monitori).

La fuente de datos de rendimiento de trabajo de Información de administración es especialmente útil para identificar si los problemas ocurren comúnmente en la misma base de datos o en el mismo agente de Data Connect.

En el caso de que un nodo deje de funcionar correctamente, los clientes de Bridge y las consultas que ejecutan pueden fallar. Para solucionar problemas de estado del nodo, consulte [Solución de problemas de inicialización y estado del servicio](https://help.tableau.com/current/online/es-es/data_connect_admin.htm#Troubles).

### Errores de consultas en tiempo real

Los errores de consulta en tiempo real surgen cuando un usuario abre un dashboard con una fuente de datos en tiempo real configurada para usar Data Connect. Estos errores indican que hay un problema con la conexión a la base de datos. Para conocer los pasos de solución de problemas habituales, consulte [Identificar las causas de los problemas con las consultas en tiempo real](https://help.tableau.com/current/online/es-es/to_bridge_troubleshoot.htm#livequery).

### Errores de actualización de extracción

Los propietarios de fuentes de datos reciben notificaciones por correo electrónico si la actualización de una extracción no se realiza correctamente. Estas notificaciones por correo electrónico contendrán mensajes de error que pueden ayudar a solucionar el problema. Para obtener más información sobre cómo los propietarios de fuentes de datos pueden solucionar problemas en sus trabajos, consulte [Identificar las causas de los problemas con las actualizaciones programadas](https://help.tableau.com/current/online/es-es/to_bridge_troubleshoot.htm#refresh).