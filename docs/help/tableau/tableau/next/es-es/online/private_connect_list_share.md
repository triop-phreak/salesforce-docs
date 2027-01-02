---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b36d3b08c2cf6aad6cc150263a5fef696e1cb6dbab330055661dc6c0c00fa98c
title: Enumerar y compartir conexiones privadas salientes
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/online/private_connect_list_share.md
canonical_url: https://help.tableau.com/v0.0/online/es-es/private_connect_list_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e4a7250da748e69f5d118e69cf2a52f01fb4478a046e438271714390ea104f4
description: List and share private connections with creators in Tableau Cloud.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Enumerar y compartir conexiones privadas salientes

## Administrador de la nube

Como administrador de la nube, puede ver todas las conexiones privadas usando la pestaña Private Connect en la configuración de Tableau Cloud Manager (TCM):

- Inicie sesión en Tableau Cloud Manager (TCM).
- Vaya a Configuración.
- Seleccione la pestaña Conexión privada.

![Tabla de conexiones privadas de un administrador de la nube](/tableau/next/es-es/online/es-es/Img/private_connect_cloud_admin_private_connection_table.png)

La lista de conexiones privadas en la configuración de TCM incluye todas las conexiones privadas, independientemente del estado o la asignación de sitio.

Si no puede ver la pestaña Private Connect, hable con su administrador de cuentas de Tableau y confirme que está utilizando Tableau Cloud con una edición de licencia Enterprise o Tableau+ y que tiene al menos una licencia del complemento de extremo Private Connect.

## Administrador del sitio

Como administrador del sitio, consulte las conexiones privadas que se pueden usar usando la pestaña Private Connect en la configuración del sitio:

1. Inicie sesión en su sitio de Tableau Cloud.
2. Vaya a Configuración.
3. Seleccione la pestaña Conexión privada.

![Tabla de conexiones privadas de un administrador de sitio](/tableau/next/es-es/online/es-es/Img/private_connect_site_admin_private_connection_table.png)

Si no puede ver la pestaña Private Connect o la lista de conexiones privadas parece inexacta o incompleta, hable con su administrador de nube.

## Compartir una conexión privada con usuarios Creator

Los usuarios Creator necesitan la dirección de conexión privada para conectarse a los datos alojados en AWS. Los administradores de la nube y los administradores del sitio obtienen la dirección de conexión de la tabla de conexiones privadas y se la dan a los Creator o al grupo que las admite. La dirección completa a menudo se trunca debido a la longitud, y el método más fácil para copiar la dirección de conexión es usar el menú Acciones (...):

1. Busque la conexión privada en la lista de conexiones privadas.
2. Seleccione Copiar dirección de conexión en el menú Acciones (...) para copiar la dirección de conexión completa en el portapapeles.
3. Comparta la dirección de conexión con los usuarios Creator.
    
    **Nota:** Comparta la dirección de conexión tal cual. No agregue `https://` ni ningún otro elemento a la dirección.

En los cuadros de diálogo de conexión de libros de trabajo y fuentes de datos, los usuarios Creator escriben la dirección de conexión privada como cualquier otro nombre de servidor. Los Creators rellenan los otros campos del cuadro de diálogo de conexión (por ejemplo, puerto, nombre de la base de datos o autenticación) de la misma manera que la versión normal no privada de la conexión.