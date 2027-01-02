---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5454623af929a8e48555d2804ce8cfa9ef3bf8b3fad15374ea4f90fd7a926e9
title: Instalar Tableau Server en Amazon Web Services
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_aws_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_aws_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ad717ddcb9612e80810f5dd533f9998ef224ca07c189cc2206e0913f4008548
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Instalar Tableau Server en Amazon Web Services

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Al instalar Tableau Server en una máquina virtual de Amazon Web Services (AWS), aún dispone de las funcionalidades avanzadas de Tableau Server en un entorno local. Ejecutar Tableau Server en una máquina virtual de AWS es una elección excelente si quiere la flexibilidad de la ampliación vertical y horizontal sin tener que comprar y mantener una costosa flota de servidores. Por ejemplo, puede configurar Tableau Server para que cuente con una alta disponibilidad e integrarlo con todas las aplicaciones empresariales comunes (como Active Directory) que utilizan muchas organizaciones.

¿Busca Tableau Server en Windows? Consulte [Instalar Tableau Server en Amazon Web Services](https://help.tableau.com/current/server/es-es/ts_aws_welcome.htm "Abre el tema en una nueva pestaña del navegador").

Tableau Server puede aprovechar muchos servicios nativos de AWS:

- [Amazon CloudWatch](https://aws.amazon.com/cloudwatch): monitoriza los componentes de su solución basada en AWS.
- [Amazon Route53](https://aws.amazon.com/route53): servicio web DNS para conectar solicitudes de usuarios a su infraestructura de AWS.
- [AWS Certificate Manager](https://aws.amazon.com/certificate-manager): le ayuda a implementar certificados SSL y TLS para usarlos con AWS.
- [AWS CloudFormation](https://aws.amazon.com/cloudformation): le ayuda a crear y gestionar recursos de AWS relacionados de forma controlada mediante plantillas predefinidas.
- [Elastic Load Balancing](https://aws.amazon.com/elasticloadbalancing): le permite utilizar el equilibrado de carga elástica para ampliar las solicitudes de Tableau en varias puertas de enlace de Tableau.

Además, puede almacenar los datos que utiliza con Tableau Server empleando cualquiera de las siguientes funciones de AWS. Tableau proporciona [conectores](https://help.tableau.com/current/pro/desktop/es-es/help.htm#exampleconnections_overview.htm) de datos nativos que le permiten conectarse a datos en las siguientes fuentes de datos de AWS:

- [Amazon Athena](https://help.tableau.com/current/pro/desktop/es-es/examples_amazonathena.htm): servicio de solicitud interactivo que puede utilizar para analizar datos en Amazon S3 empleando SQL.
- [Amazon Aurora para MySQL](https://help.tableau.com/current/pro/desktop/es-es/examples_amazonaurora.htm): base de datos de alto rendimiento compatible con MySQL.
- [Amazon EMR Hadoop Hive](https://help.tableau.com/current/pro/desktop/es-es/examples_amazonemr.htm): marco de Hadoop gestionado para procesar grandes cantidades de datos.
- [Amazon Redshift](https://help.tableau.com/current/pro/desktop/es-es/examples_amazonredshift.htm): solución de almacenamiento de datos para almacenar y extraer grandes cantidades de datos.
- Amazon Relational Database Service (Amazon RDS): solución de base de datos relacional que admite [Amazon Aurora para MySQL](https://help.tableau.com/current/pro/desktop/es-es/examples_amazonaurora.htm), [PostgreSQL](https://help.tableau.com/current/pro/desktop/es-es/examples_postgresql.htm), [MySQL](https://help.tableau.com/current/pro/desktop/es-es/examples_mysql.htm), [MariaDB](https://help.tableau.com/current/pro/desktop/es-es/examples_mariadb.htm), [Oracle](https://help.tableau.com/current/pro/desktop/es-es/examples_oracle.htm) y [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/es-es/examples_sqlserver.htm).
- Amazon Simple Storage Service (Amazon S3): solución de almacenamiento basada en la nube.

## Otros artículos de esta sección