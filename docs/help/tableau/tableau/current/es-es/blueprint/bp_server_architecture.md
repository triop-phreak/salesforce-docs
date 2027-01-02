---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f92a1f1c4085d8e2f4d2c647a36e42d02acc5d1f3b8b68e99f3da66f224e355b
title: Arquitectura de la plataforma de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7da029e97a9239304d1d5d7167ee0a1c45f407dbd1648befee7eca9d2c6a926c
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Arquitectura de la plataforma de Tableau

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Tableau Server proporciona una plataforma de análisis moderno integral a sus usuarios. La arquitectura de Tableau es flexible. Esto le permite ejecutar la plataforma prácticamente en cualquier lugar. Puede instalar Tableau Server en las instalaciones físicas, en una nube privada o un centro de datos, en Amazon EC2, en Google Cloud Platform, en MS Azure o en Alibaba Cloud. Tableau Server también se puede ejecutar en plataformas de virtualización.

Varios procesos de servidor se combinan para brindar servicios en distintos niveles. Si desea entender cómo funcionan los procesos en conjunto, consulte [Procesos de Tableau Server](https://public.tableau.com/es-es/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes) en Tableau Public. Tableau Server se integra con un conjunto de componentes de la infraestructura de TI. Por lo tanto, es importante entender cómo. Para obtener más información sobre los procesos, consulte los Procesos de Tableau Server ([Windows](https://help.tableau.com/current/server/es-es/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/processes.htm)). Si desea obtener más información sobre los procesos de Tableau Server implementados en la arquitectura de referencia para la implementación mínima de Tableau Server apropiada para la empresa, consulte la segunda parte de la guía de implementación de Tableau Server: [Parte 2: comprender la arquitectura de referencia de la implementación de Tableau Server](https://help.tableau.com/current/guides/enterprise-deployment/es-es/edg_part2.htm).

## Tableau Cloud

Tableau Cloud es una implementación del tipo software como servicio (SaaS). Se creó para adaptarse a miles de sitios con miles de usuarios distribuidos geográficamente en un entorno multiinquilino (recursos compartidos). Tableau Cloud aprovecha las funcionalidades de alta disponibilidad incluidas en el producto y las prácticas recomendadas de arquitectura de nube para ofrecer una experiencia confiable. Además, es compatible con una arquitectura de datos híbrida, con una combinación de redes, que incluye las instalaciones físicas, la nube privada y la nube pública. El siguiente diagrama es una ilustración general de la implementación interna de Tableau Cloud en Tableau:

![Un diagrama ilustra la ruta de las solicitudes de datos de los clientes, a través de varias bases de datos y plataformas en la nube, hasta un servidor de Tableau Cloud.](/tableau/current/es-es/blueprint/es-es/Img/bp_tol_architecture.png)

Tableau administra muchas fuentes de datos diferentes. Estas incluyen SQL Server, PostgreSQL, MySQL, Redshift, Snowflake, Google BigQuery y archivos sin formato en diversas redes. Las conexiones de datos en la nube pública se suelen establecer directamente. En el caso de las conexiones privadas, una agrupación de servicios de Tableau Bridge facilita las funcionalidades de consulta en tiempo real a bases de datos ubicadas en la VPC o en las instalaciones físicas. También facilita las actualizaciones de extracción programadas.

Para obtener más información, consulte:

- [Informe sobre la escalabilidad de Tableau Cloud](https://www.tableau.com/es-es/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [Conexiones directas a datos hospedados en la nube](https://help.tableau.com/current/online/es-es/to_connect_live_sql.htm)
- [Introducción a Tableau Bridge](https://help.tableau.com/current/online/es-es/qs_refresh_local_data.htm)
- [Planificar la implementación de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_scale.htm)