---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 354b4fc9a2a29847d47cd579b51fd043455077d943fa7b78606cf45a80f1e393
title: Conexión privada saliente para Teradata Vantage Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/current/online/es-es/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35907bbc19b205239d0906a8b5f2b630c7549f591568663829f5bf65ea5fa081
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Conexión privada saliente para Teradata Vantage Cloud

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

Este tema cubre información de configuración específica del proveedor de datos. La información general sobre cómo configurar una conexión privada se encuentra en [Conexión privada saliente](https://help.tableau.com/current/online/es-es/private_connect_setup_overview.htm), y la información sobre cómo configurar el extremo de Tableau Cloud se encuentra en [Configuración de la conexión privada saliente: Tableau Cloud](https://help.tableau.com/current/online/es-es/private_connect_setup_tableau_cloud.htm).

## Requisitos previos

1. Tiene acceso a una base de datos de Teradata Vantage Cloud.
2. Puede contactar con un administrador de Teradata.
3. Su sitio de Tableau Cloud y su base de datos de Teradata Vantage Cloud están en la misma región de AWS. Para obtener una tabla que incluya los pods de Tableau Cloud y las regiones asociadas, consulte [Direcciones IP de Tableau Cloud](https://help.tableau.com/current/online/es-es/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. El administrador de Teradata Cloud ha realizado los pasos de las siguientes secciones de la documentación de Teradata:

- [Configurar PrivateLink para AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS) (para obtener el número de cuenta para agregar a las cuentas incluidas en la lista de permitidos, consulte la [Información de Tableau Cloud para el proveedor de datos](#Tableau)).
- [Crear extremos para AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## Información de Tableau Cloud para el proveedor de datos

El ARN de IAM debe agregarse como entidad principal permitida en el servicio de extremo en AWS. Su administrador de Teradata también necesitará el número de cuenta de Tableau para la región de AWS.

Para obtener el ARN de IAM:

1. Inicie sesión en Tableau Cloud Manager (TCM).
2. Vaya a Configuración.
3. Seleccione la pestaña Conexión privada.
4. Expanda Regiones y ARN de IAM.
5. Busque la región de su sitio de Tableau Cloud.
6. En el menú Acciones (...), seleccione Copiar ARN de IAM.

Una vez que haya copiado el ARN de IAM de Tableau Cloud, permítalo como entidad de seguridad permitida en el servicio de extremo según las instrucciones de [Configurar un servicio de extremo](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions).

Para obtener el número de cuenta:

1. Pegue el ARN de IAM en algún lugar donde pueda verlo todo (como un editor de texto).
2. Busque el número de cuenta en el ARN de IAM. Es la cadena de números en el medio. Por ejemplo:

- ARN: `arn:aws:iam::012345678910:role/tab-private-connect`
- Número de cuenta: `012345678910`

Proporcione el número de cuenta a su administrador de Teradata.

## Información sobre los proveedores de datos de Tableau Cloud

Una vez que su administrador de Teradata Cloud haya seguido los pasos de la sección Requisitos previos, puede proporcionarle la dirección del punto de conexión. Utilice la dirección del extremo como el nombre del servicio de extremo en el cuadro de diálogo Crear conexión privada de Tableau Cloud.