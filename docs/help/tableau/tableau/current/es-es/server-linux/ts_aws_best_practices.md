---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27f6ca81f71653e0dbb335fbdab86a7de4124d96cecc62806816828f763f9b12
title: Prácticas recomendadas para instalar Tableau Server en Amazon Web Services
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_aws_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_aws_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 439deefd7138af4cbf234ccc8205f8b5cbd92fa18e073c5ae6d1dac46966b61a
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Prácticas recomendadas para instalar Tableau Server en Amazon Web Services

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Con las siguientes prácticas recomendadas, disfrutará de una mejor experiencia de instalación de Tableau Server en la nube.

- Lea la sección [Planificar la implementación](https://help.tableau.com/current/server-linux/es-es/plan.htm) de Tableau Server.
- Lea [Lo que necesita saber antes de empezar](https://help.tableau.com/current/server-linux/es-es/ts_aws_prerequisites.htm).
- Lea la [Lista de comprobación de mejora de la seguridad](https://help.tableau.com/current/server-linux/es-es/security_harden.htm) de Tableau Server.
- Si no es experto en cuestiones de la nube, use [AWS Free Tier](https://aws.amazon.com/free/) para familiarizarse con los procedimientos para trabajar en la nube antes de implementar Tableau Server en AWS.
- Lea y entienda en qué consiste la [topología de red en AWS](http://docs.aws.amazon.com/gettingstarted/latest/awsgsg-intro/gsg-aws-compute-network.html) y cómo crearla.
- Utilice una [interfaz de red elástica de Amazon](https://docs.aws.amazon.com/es_es/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html) para proporcionar una dirección MAC estática para su instancia de Amazon EC2.

## Reducir los costes al mínimo

AWS presta servicios basados en la nube de pago por uso. Es decir, los costes se derivan de los servicios que se empleen y de la cantidad de tiempo que se utilicen. Distintas combinaciones de tipos y tamaños de instancia tendrán un coste diferente. Para obtener más información sobre los precios de los servicios, consulte la página de [precios de AWS](https://aws.amazon.com/es/pricing/) en el sitio web de AWS. Puede hacer una estimación de cuál será su coste mensual total con la [calculadora simple de coste mensual de AWS](http://calculator.s3.amazonaws.com/index.html?lng=es_ES#) que se encuentra en el sitio web de AWS. También puede realizar una comparación entre una instalación local y una en la nube con las [calculadoras de coste total de la propiedad (TCO) de AWS](https://aws.amazon.com/es/tco-calculator/) que encontrará en el mismo sitio web.

Para ayudarle a llevar un control constante de los costes de uso, puede usar Amazon CloudWatch para que le avise cuando el coste mensual de AWS llegue al umbral de gastos predefinido. Para obtener más información, consulte la sección sobre cómo [supervisar los gastos estimados con CloudWatch](http://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/gs_monitor_estimated_charges_with_cloudwatch.html) en la guía de usuario de Amazon CloudWatch, que encontrará en el sitio web de AWS.