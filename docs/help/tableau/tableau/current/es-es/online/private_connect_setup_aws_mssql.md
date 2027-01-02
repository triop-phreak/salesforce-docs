---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f265daec202df4ae452e5da418b68b7607b10128ea71c20e005eaf03de71302
title: Conexión privada saliente para Microsoft SQL
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/private_connect_setup_aws_mssql.md
canonical_url: https://help.tableau.com/current/online/es-es/private_connect_setup_aws_mssql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3f2387c072e7f421a731600f0cef42e57903ede2d46b1b6e991494ab1764723
description: Set up a private connection for Microsoft SQL in Tableau Cloud.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Conexión privada saliente para Microsoft SQL

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

Este tema cubre información de configuración específica del proveedor de datos. La información general sobre cómo configurar una conexión privada se encuentra en [Conexión privada saliente](https://help.tableau.com/current/online/es-es/private_connect_setup_overview.htm), y la información sobre cómo configurar el extremo de Tableau Cloud se encuentra en [Configuración de la conexión privada saliente: Tableau Cloud](https://help.tableau.com/current/online/es-es/private_connect_setup_tableau_cloud.htm).

## Requisitos previos

1. Si su base de datos está alojada en RDS: [Configure su entorno de Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SettingUp.html)
2. [Crear una instancia de base de datos de Microsoft SQL y conectarse a ella](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.SQLServer.html)
3. [Crear un equilibrador de carga de red para apoyar la instancia](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html). Si su sitio de Tableau Cloud y su instancia de Microsoft SQL se encuentran en regiones diferentes, asegúrese de que el equilibrador de carga esté implementado en varias zonas de disponibilidad de AWS. Si el equilibrador de carga está implementado en varias zonas de disponibilidad de AWS, habilite el equilibrio de carga entre zonas.
4. [Crear un servicio de extremo de VPC para el equilibrador de carga de la red](https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html). Si su sitio de Tableau Cloud y su instancia de Microsoft SQL se encuentran en regiones diferentes, asegúrese de que la región de su sitio de Tableau Cloud esté en la pestaña Regiones admitidas del servicio de punto de conexión.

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

Como alternativa a los pasos de alto nivel de los requisitos previos y las secciones posteriores, puede utilizar la publicación de blog [Mejorar la seguridad de datos de Agentforce con Conexión privada para Salesforce Data Cloud y Amazon Redshift – Parte 3](https://aws.amazon.com/blogs/big-data/enhance-agentforce-data-security-with-private-connect-for-salesforce-data-cloud-and-amazon-redshift-part-3/) para obtener información sobre cómo configurar una conexión privada entre Redshift y Salesforce Data Cloud. Ajuste las instrucciones como se describe a continuación para trabajar con Microsoft SQL y Tableau Cloud.

Desde la entrada del blog, siga las instrucciones de estas secciones por completo:

- Cree un grupo de seguridad para el equilibrador de carga de red
- Crear un grupo de destino
- Crear un equilibrador de carga

A continuación, en la sección “Crear un servicio de extremo” de la entrada de blog:

- En lugar de los pasos 9 a 12, utilice la sección [Información de Tableau Cloud para el proveedor de datos](#private-connect-info-for-data-provider) para obtener el ARN de IAM.
- En el paso 14, utilice el ARN de IAM en lugar del ID de la entidad de seguridad al agregar entidades de seguridad permitidas al servicio de extremo.
- En el paso 15, anote el nombre del servicio de extremo.
- Para el paso 17 y posteriores, configure la conexión privada en Tableau Cloud por [Configuración de la conexión privada: Tableau Cloud](https://help.tableau.com/current/online/es-es/private_connect_setup_tableau_cloud.htm).