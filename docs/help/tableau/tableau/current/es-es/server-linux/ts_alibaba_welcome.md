---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4bcc570fc206c349d87e8c19758fda596e1d1c3efaefb2431b21fcbcbb24348
title: Instalar Tableau Server en el Alibaba Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_alibaba_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_alibaba_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe75969270b4630fd8eb28bf1e2e2ee0957ac1f95ffe937320fb5b5cf75aee77
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Instalar Tableau Server en el Alibaba Cloud

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Cuando instala Tableau Server en una instancia de Alibaba Cloud Elastic Compute Service (ECS), sigue disponiendo de las funcionalidades avanzadas de Tableau Server en un entorno local. Ejecutar Tableau Server en una instancia de ECS es una elección excelente si quiere la flexibilidad de la ampliación vertical y horizontal sin tener que comprar y mantener una costosa flota de servidores. Por ejemplo, puede configurar Tableau Server para que cuente con una alta disponibilidad e integrarlo con todas las aplicaciones empresariales comunes (como Active Directory) que utilizan muchas organizaciones.

¿Busca Tableau Server en Windows? Consulte [Instalar Tableau Server en el Alibaba Cloud](https://help.tableau.com/current/server/es-es/ts_alibaba_welcome.htm "Abre el tema en una nueva pestaña del navegador").

Puede almacenar los datos que utiliza con Tableau Server en las siguientes bases de datos de Alibaba:

- [Apsara DB RDS para Microsoft SQL Server](https://www.alibabacloud.com/product/apsaradb-for-rds-sql-server): un servicio de alojamiento de base de datos bajo demanda para Microsoft SQL Server.
- [Apsara DB RDS para MySQL](https://www.alibabacloud.com/product/apsaradb-for-rds-mysql): un servicio de alojamiento de base de datos bajo demanda para MySQL.
- [Apsara DB RDS para PostgreSQL](https://www.alibabacloud.com/product/apsaradb-for-rds-postgresql): un servicio de alojamiento de base de datos bajo demanda para PostgreSQL.

Puede utilizar los siguientes [conectores](https://help.tableau.com/current/pro/desktop/es-es/help.htm#exampleconnections_overview.htm) de datos nativos para conectarse a sus datos en Alibaba Cloud:

- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/es-es/examples_sqlserver.htm): conéctese a una base de datos de Microsoft SQL Server.
- [MySQL](https://help.tableau.com/current/pro/desktop/es-es/examples_mysql.htm): conéctese a una base de datos MySQL.
- [PostgreSQL](https://help.tableau.com/current/pro/desktop/es-es/examples_postgresql.htm): conectarse a una base de datos PostgreSQL.
- [Otras bases de datos (JDBC)](https://help.tableau.com/current/pro/desktop/es-es/examples_otherdatabases_jdbc.htm): conéctese a una base de datos que utilice el estándar Java Database Connectivity (JDBC).
- [Otras bases de datos (ODBC)](https://help.tableau.com/current/pro/desktop/es-es/examples_otherdatabases.htm): conéctese a una base de datos que utilice el estándar Open Database Connectivity (ODBC).

## Otros artículos de esta sección