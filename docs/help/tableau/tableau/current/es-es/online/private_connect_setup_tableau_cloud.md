---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 007cee4425128897c899d0fcecec10bfce644d142a6eab12e1f86f530c808950
title: "Configuración de la conexión privada saliente: Tableau Cloud"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/private_connect_setup_tableau_cloud.md
canonical_url: https://help.tableau.com/current/online/es-es/private_connect_setup_tableau_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4806abd12da67edd977312f472b98e2189362e8da4137af91c23ad37896eaddf
description: Create, assign, edit, and delete private connections in Tableau Cloud Manager.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Configuración de la conexión privada saliente: Tableau Cloud

Los administradores de la nube crean, editan y eliminan conexiones privadas en Tableau Cloud Manager (TCM). También asignan conexiones privadas a sitios y pueden proporcionar información de conexión a los Creators y a los grupos que los admiten.

## Requisitos previos

- **El servicio de extremo de AWS y el proveedor de datos alojado en AWS están configurados.** Para obtener información sobre cómo configurar AWS y el proveedor de datos alojado en AWS, consulte los temas de [Configuración de la conexión privada saliente: AWS](https://help.tableau.com/current/online/es-es/private_connect_setup_aws.htm).
- **Es un administrador de la nube** que puede usar Tableau Cloud Manager (TCM).
- **Puede ver la pestaña Private Connect en la configuración de TCM.** La pestaña Private Connect muestra cuando tiene Tableau Cloud con una edición de licencia Enterprise o Tableau+ y tiene al menos una licencia del complemento de extremo Private Connect.
- **TCM muestra la capacidad de conexión privada disponible.** Encima de la tabla de conexiones privadas, la capacidad se representa como X/Y, donde X es el número actual de conexiones privadas e Y es el número máximo. Si no hay capacidad disponible, elimine una conexión privada o hable con su administrador de cuentas de Tableau para obtener más capacidad.
- **Conoce el nombre del servicio de extremo de AWS.** El nombre de servicio de extremo comienza con "com.amazonaws.vpce" y se parece a lo siguiente: `com.amazonaws.vpce.us-west-1.vpce-svc-0123456789abcdef0`. Es posible que pueda obtener el nombre del servicio de extremo o que deba confiar en un tercero para que lo obtenga por usted. Depende del proveedor de datos. Para obtener más información, consulte los temas de [Configuración de la conexión privada saliente: AWS](https://help.tableau.com/current/online/es-es/private_connect_setup_aws.htm).
- **Conoce las concesiones o requisitos en torno a la conexión con una dirección personalizada.** Para obtener más información, consulte los temas de [Configuración de la conexión privada saliente: AWS](https://help.tableau.com/current/online/es-es/private_connect_setup_aws.htm).

### Crear una conexión privada

1. Inicie sesión en Tableau Cloud Manager (TCM).
2. Vaya a Configuración.
3. Seleccione la pestaña Conexión privada.
4. Seleccione Crear.

En el cuadro de diálogo Creación de conexión privada:

1. Escriba un Nombre. Los administradores de la nube y los administradores del sitio pueden ver el nombre de la conexión privada. No tiene ningún efecto funcional sobre la conexión privada, pero puede ayudar a los administradores a distinguir esta conexión privada de las demás.
2. Opcionalmente, introduzca una Descripción. Los administradores de la nube y los administradores del sitio pueden ver la descripción de la conexión privada. No tiene ningún efecto funcional en la conexión privada, pero puede ayudar a los administradores a distinguir una conexión privada y otra.
3. Seleccione una región. Seleccione la región de su sitio de Tableau Cloud. La región también coincide con el ARN de IAM que se permite como principal en el servicio de extremo de AWS. Para conexiones privadas a Athena, Heroku Postgres o Teradata Vantage Cloud, su sitio de Tableau Cloud y su proveedor de datos alojado en AWS deben estar en la misma región de AWS. Para obtener una tabla que incluya los pods de Tableau Cloud y las regiones asociadas, consulte [Direcciones IP de Tableau Cloud](https://help.tableau.com/current/online/es-es/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. Escriba el nombre de servicio de extremo de AWS. El nombre de servicio de extremo comienza con "com.amazonaws.vpce".
5. Si el servicio de punto de conexión lo requiere o lo permite, escriba la dirección personalizada del servicio de extremo. El grupo que administra el servicio de extremo de AWS puede ayudarle a determinar si necesita o tiene la opción de personalizar la dirección en este campo.
6. Seleccione Crear para crear la conexión privada.

![El cuadro de diálogo Crear conexión privada](/tableau/current/es-es/online/es-es/Img/private_connect_create_private_connection.png)

La nueva conexión privada se agrega a la tabla de conexiones privadas y comienza en el estado Allocating.

## Estado de conexión privada

Seleccione Sincronizar en el menú Acciones (...) de la conexión privada para buscar actualizaciones en el estado de la conexión privada.

<table class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><strong>Estado</strong></td><td><strong>Descripción</strong></td><td><strong>Siguientes pasos</strong></td></tr><tr><td>Allocating</td><td>La conexión privada se está aprovisionando. Este es un estado pendiente que concluye con éxito o fracaso.</td><td>Seleccione <span class="uicontrol">Sincronizar</span> en el menú <span class="uicontrol">Acciones</span> (...) para comprobar si el estado se ha actualizado cada pocos minutos hasta que el estado cambie. Si el estado nunca cambia desde Allocating, asegúrese de que su sitio de Tableau Cloud y el servicio de extremo estén en la misma región de AWS.</td></tr><tr><td>PendingAcceptance</td><td>El aprovisionamiento está esperando porque el servicio de extremo de AWS debe aceptar la conexión privada.</td><td>Acepte la conexión en AWS. Opcionalmente, configure el servicio de extremo en AWS para que no requiera aceptación.</td></tr><tr><td>RejectedRemotely</td><td>El servicio de extremo de AWS rechazó la conexión privada. Este es un estado de error.</td><td>Asegúrese de que el servicio de extremo esté configurado para permitir conexiones desde Tableau Cloud. Verifique que el ARN de IAM sea una entidad principal permitida en el servicio de extremo de AWS.</td></tr><tr><td>Ready</td><td>El aprovisionamiento se ha completado y la conexión privada se puede asignar a sitios.</td><td>Seleccione <span class="uicontrol">Asignar a sitios</span> en el menú <span class="uicontrol">Acciones</span> (...) para asignar la conexión privada a sitios. Una vez que se asigna una conexión privada a un sitio, los administradores del sitio pueden verla en la pestaña <span class="uicontrol">Conexión privada</span> de la configuración del sitio y los Creator pueden usarla para crear contenido.</td></tr><tr><td>Inactive</td><td>La conexión privada está configurada pero inactiva. Después de 30 días de estar Inactive, la conexión privada se elimina.</td><td>Elimine la conexión privada si no se está utilizando o resuelva el motivo por el que está Inactive.</td></tr></tbody></table>

![Tabla de conexiones privadas de un administrador de la nube](/tableau/current/es-es/online/es-es/Img/private_connect_cloud_admin_private_connection_table.png)

## Asignar una conexión privada a sitios

Una vez que el estado de una conexión privada es Ready, se puede asignar a sitios. Una vez que se asigna una conexión privada a un sitio, los administradores del sitio pueden verla en la pestaña Conexión privada de la configuración del sitio y los Creator pueden usarla para crear libros de trabajo y fuentes de datos. El tráfico de datos que utiliza una conexión privada nunca atraviesa la red pública de Internet.

Para asignar una conexión privada a sitios:

1. Busque la conexión privada en la lista de conexiones privadas.
2. Seleccione Asignar a sitios en el menú Acciones (...).
3. Seleccione o anule la selección de sitios para cambiar la asignación de la conexión privada. Puede buscar sitios usando la barra de búsqueda o activar la casilla de verificación en el encabezado de la tabla para seleccionar o anular la selección de todos los sitios. El número en el botón Guardar asignación indica el número total de sitios a los que se asignará la conexión privada.
4. Seleccione Guardar asignación.

## Editar la descripción de la conexión privada

Para editar la descripción de una conexión privada:

1. Busque la conexión privada en la lista de conexiones privadas.
2. Seleccione Editar descripción en el menú Acciones (...).
3. Edite la descripción.
4. Seleccione Guardar.

La descripción no tiene ningún efecto funcional en la conexión privada, pero puede ayudar a los administradores a distinguir una conexión privada de otra.

## Eliminar una conexión privada

Para eliminar una conexión privada:

1. Busque la conexión privada en la lista de conexiones privadas.
2. Seleccione Eliminar en el menú Acciones (...).
3. Seleccione Eliminar en el cuadro de diálogo **Eliminar conexión privada**.

No puede deshacer una eliminación. Una vez eliminada la conexión privada, los libros de trabajo y las fuentes de datos que usen la conexión privada dejarán de funcionar. Además, dado que a cada conexión privada se le asigna una dirección de conexión única en el momento de la creación, recrear la conexión privada no resolverá los libros de trabajo y las fuentes de datos rotos. Sin embargo, si tanto la conexión privada eliminada como la conexión privada recreada utilizan una dirección personalizada y esas direcciones son las mismas, los libros de trabajo y las fuentes de datos seguirán funcionando después de la eliminación de la conexión privada y la recreación.