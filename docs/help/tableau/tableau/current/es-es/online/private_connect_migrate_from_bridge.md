---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2579e55603a1f8694ba7a32696fd599db1d7d283cb4cb67f796e173e59adf0fa
title: Migrar de Tableau Bridge a Conexión privada saliente
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/private_connect_migrate_from_bridge.md
canonical_url: https://help.tableau.com/current/online/es-es/private_connect_migrate_from_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e15ca6580abb7ad7cc66e4902efdcc48919e60d4c2deb5b9f612b6d70431155
description: Migrate a data source or workbook from Tableau Bridge to Private Connect.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Migrar de Tableau Bridge a Conexión privada saliente

Tableau Bridge, Data Connect y Private Connect satisfacen los requisitos de seguridad y red comunes cuando se trabaja con Tableau Cloud y datos privados. En algunos casos, Private Connect ofrece una solución más sencilla y de menor mantenimiento que Tableau Bridge o Data Connect. Además, es posible que desee actualizar un libro de trabajo o una fuente de datos para que utilice Private Connect en lugar de Tableau Bridge o Data Connect. Puede actualizar un libro de trabajo o una fuente de datos para usar Private Connect cambiando el nombre del servidor de conexión (y el puerto, si es necesario).

## Actualizar una fuente de datos o un libro de trabajo para usar una conexión privada

### Requisitos previos

Debe saber lo siguiente:

- La dirección de conexión para la conexión privada. El administrador del sitio y el administrador de la nube tienen acceso a la dirección de conexión.
- El número de puerto de la base de datos, si es diferente al actual. El número de puerto depende de la configuración del servicio de punto de enlace en AWS, y la persona que lo configuró (o interactuó con la parte que lo hizo) debe saber si se requiere un número de puerto diferente. El administrador del sitio y el administrador de la nube también deben saberlo.

### Actualizar la información de conexión

1. En el panel de navegación izquierdo, seleccione Explorar.
2. Vaya a la fuente de datos o el libro de trabajo publicados.
3. Si se trata de una fuente de datos, vaya a la pestaña Conexiones. Si es un libro de trabajo, vaya a la pestaña Fuentes de datos.
4. Seleccione el menú Acciones (...) de la conexión o fuente de datos y, a continuación, seleccione Editar conexión.
5. Cambie el nombre del servidor a la dirección de conexión de la conexión privada.
6. Cambie el puerto del servidor al puerto nuevo (si es necesario realizar un cambio).
7. Cambie el tipo de red a Tableau Cloud.
8. Seleccione Guardar.

### Consideraciones sobre los recursos con actualizaciones de extracción programadas

- Cambiar el tipo de red de Red privada a Tableau Cloud no cambia el tipo de red utilizado por los programas de actualización de extracciones existentes. Si cambia el tipo de red para un recurso que tiene un programa de actualización de extracciones existente asociado, debe crear un nuevo programa de actualización de extracciones.
- Las actualizaciones de extracción a través de conexiones privadas cuentan para las [actualizaciones simultáneas](https://help.tableau.com/current/online/es-es/to_site_capacity.htm#site-extract-refresh-capacity), mientras que algunas actualizaciones de extracción que se usan con Tableau Bridge no lo hacen.