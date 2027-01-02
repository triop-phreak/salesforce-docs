---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cba7bc9cedd7a1fd7800b2c033bab9d65b5321e9a72d158359dbff4a4038b801
title: Conexión privada saliente para MariaDB
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/private_connect_setup_aws_mariadb.md
canonical_url: https://help.tableau.com/current/online/es-es/private_connect_setup_aws_mariadb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6965b73ef98cb983379040b2a6de8592b407a4ee100969dd87730282584cd8f7
description: Set up a private connection for MariaDB in Tableau Cloud.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Conexión privada saliente para MariaDB

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

Este tema cubre información de configuración específica del proveedor de datos. La información general sobre cómo configurar una conexión privada se encuentra en [Conexión privada saliente](https://help.tableau.com/current/online/es-es/private_connect_setup_overview.htm), y la información sobre cómo configurar el extremo de Tableau Cloud se encuentra en [Configuración de la conexión privada saliente: Tableau Cloud](https://help.tableau.com/current/online/es-es/private_connect_setup_tableau_cloud.htm).

## Requisitos previos

1. Si su base de datos está alojada en RDS: [Configure su entorno de Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SettingUp.html)
2. [Crear una instancia de base de datos de MariaDB y conectarse a ella](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.MariaDB.html)
3. [Crear un equilibrador de carga de a red para apoyar la instancia](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html). Si su sitio de Tableau Cloud y su instancia de MariaDB se encuentran en regiones diferentes, asegúrese de que el equilibrador de carga esté implementado en varias zonas de disponibilidad de AWS.
4. [Crear un servicio de extremo de a VPC para el equilibrador de carga de la red](https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html). Si su sitio de Tableau Cloud y su instancia de MariaDB se encuentran en regiones diferentes, asegúrese de que la región de su sitio de Tableau Cloud esté en la pestaña Regiones admitidas del servicio de extremo.

## Información de Tableau Cloud para el proveedor de datos

El ARN de IAM debe agregarse como entidad principal permitida en el servicio de extremo en AWS.

Para obtener el ARN de IAM:

1. Inicie sesión en Tableau Cloud Manager (TCM).
2. Vaya a Configuración.
3. Seleccione la pestaña Conexión privada.
4. Expanda Regiones y ARN de IAM.
5. Busque la región de su sitio de Tableau Cloud.
6. En el menú Acciones (...), seleccione Copiar ARN de IAM.

Una vez que haya copiado el ARN de IAM de Tableau Cloud, permítalo como entidad de seguridad permitida en el servicio de extremo según las instrucciones de [Configurar un servicio de extremo](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions).

## Información sobre los proveedores de datos de Tableau Cloud

Utilice la consola de administración de AWS o la CLI de AWS para obtener el nombre del servicio de extremo necesario para el cuadro de diálogo Crear conexión privada de Tableau Cloud.

## Enfoque alternativo

Como alternativa a los pasos de alto nivel de los requisitos previos y las secciones posteriores, puede utilizar la publicación de blog [Mejorar la seguridad de datos de Agentforce con Conexión privada para Salesforce Data Cloud y Amazon Redshift – Parte 3](https://aws.amazon.com/blogs/big-data/enhance-agentforce-data-security-with-private-connect-for-salesforce-data-cloud-and-amazon-redshift-part-3/) para obtener información sobre cómo configurar una conexión privada entre Redshift y Salesforce Data Cloud. Ajuste las instrucciones como se describe a continuación para trabajar con MariaDB y Tableau Cloud.

Desde la entrada del blog, siga las instrucciones de estas secciones por completo:

- Cree un grupo de seguridad para el equilibrador de carga de red
- Crear un grupo de destino
- Crear un equilibrador de carga

A continuación, en la sección “Crear un servicio de extremo” de la entrada de blog:

- En lugar de los pasos 9 a 12, utilice la sección [Información de Tableau Cloud para el proveedor de datos](#private-connect-info-for-data-provider) para obtener el ARN de IAM.
- En el paso 14, utilice el ARN de IAM en lugar del ID de la entidad de seguridad al agregar entidades de seguridad permitidas al servicio de extremo.
- En el paso 15, anote el nombre del servicio de extremo.
- Para el paso 17 y posteriores, configure la conexión privada en Tableau Cloud por [Configuración de la conexión privada: Tableau Cloud](https://help.tableau.com/current/online/es-es/private_connect_setup_tableau_cloud.htm).