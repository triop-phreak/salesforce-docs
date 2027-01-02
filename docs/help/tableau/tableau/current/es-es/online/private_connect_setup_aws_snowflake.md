---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0c52de875cb46b5142cb14ba28a863be799eab6d5ec10c3981eafd8ffb79f1c
title: Conexión privada saliente para Snowflake
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/current/online/es-es/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72fe7ce7f7ce03fb1094b4e871279e0d9cef5be4a1267499129cc4dfd9715131
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Conexión privada saliente para Snowflake

Este tema cubre información de configuración específica del proveedor de datos. La información general sobre cómo configurar una conexión privada se encuentra en [Conexión privada saliente](https://help.tableau.com/current/online/es-es/private_connect_setup_overview.htm), y la información sobre cómo configurar el extremo de Tableau Cloud se encuentra en [Configuración de la conexión privada saliente: Tableau Cloud](https://help.tableau.com/current/online/es-es/private_connect_setup_tableau_cloud.htm).

## Requisitos previos

- Su edición Snowflake es Business Critical Edition.
- Su cuenta de Snowflake tiene al menos un almacén.
- Si usa OAuth, use un proveedor externo de Oauth en lugar de Snowflake Oauth. Para obtener más información sobre el uso de un proveedor de OAuth externo con Snowflake, consulte [OAuth externo para Snowflake.](https://help.tableau.com/current/pro/desktop/es-es/snowflake_oauth_idp.htm)
- Opcional, pero práctico: Tener acceso a un usuario administrador de cuentas de Snowflake para ejecutar la [función Snowflake SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config). Si no lo tiene, puede obtener la información del soporte técnico de Snowflake cuando lo necesite.

## Información de Tableau Cloud para el proveedor de datos

La compatibilidad con Snowflake necesita el ARN de IAM para habilitar PrivateLink.

Para obtener el ARN de IAM:

1. Inicie sesión en Tableau Cloud Manager (TCM).
2. Vaya a Configuración.
3. Seleccione la pestaña Conexión privada.
4. Expanda Regiones y ARN de IAM.
5. Busque la región de su sitio de Tableau Cloud.
6. En el menú Acciones (...), seleccione Copiar ARN de IAM.

Una vez que tenga el ARN de IAM, abra una incidencia de soporte de Snowflake. Solicite que se habilite PrivateLink y proporcióneles el ARN de IAM desde el que permitir las conexiones.

## Información sobre los proveedores de datos de Tableau Cloud

Como administrador de cuentas Snowflake, invoque la [función SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) y obtenga estos valores de la salida:

- privatelink-vpce-id
- privatelink-account-url

Si no tiene acceso a una cuenta de administrador de cuentas de Snowflake, use su incidencia de soporte de Snowflake y solicite los valores de **privatelink-vpce-id** y **privatelink-account-url**.

Cuando tenga los valores, escríbalos en el cuadro de diálogo Crear conexión privada de Tableau Cloud:

- Escriba el valor de **privatelink-vpce-id** en el campo Nombre de servicio de extremo.
- Introduzca el valor de **privatelink-account-url** en el campo Dirección personalizada.