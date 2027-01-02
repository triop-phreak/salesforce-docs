---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 898aeed63e76f61d47fbccd70bc73660a52f8b39c945c51e5220cf08f580ba9e
title: Topología de Tableau Server en el Alibaba Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_alibaba_topology.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_alibaba_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5dbc0d366989c78dcb71182b14769587d9045b483fe6176d46af6def19affe9
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Topología de Tableau Server en el Alibaba Cloud

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Cuando implemente Tableau Server en el Alibaba Cloud, puede elegir el nivel y la extensión de la integración entre Tableau Desktop y Tableau Server en su instancia de Alibaba Cloud Elastic Compute Service (ECS). Puede utilizar Tableau Desktop y su capacidad para extraer datos de las fuentes de datos a fin de actuar como un puente entre sus datos y Tableau Server. Según sus necesidades, o si ya tiene muchos datos en el Alibaba Cloud, también puede optar por aprovechar toda la gama de servicios del Alibaba Cloud junto con Tableau Server. En el siguiente diagrama se muestra la integración de las fuentes de datos con Tableau Desktop y Tableau Server.

![Un diagrama del proceso de transformación de datos desde datos sin procesar hasta acceso de usuario a través de Tableau Desktop y una máquina virtual basada en la nube.](/tableau/current/es-es/server-linux/es-es/Img/tableau_cloud_topology.png)

En el siguiente diagrama, todos los datos se hospedan en el Alibaba Cloud. Puede analizar datos estructurados y sin estructurar gestionados de forma segura y escalable. Puede aprovechar datos que residan solo en el Alibaba Cloud, datos sin gestionar que se encuentren fuera del Alibaba Cloud o una combinación de ambos. Esta flexibilidad aumenta en gran medida la capacidad de su organización de respaldar migraciones a la nube de datos locales, dado que se admiten ambos tipos de datos por igual.

![Un diagrama que ilustra el proceso de recopilación, almacenamiento, análisis y visualización de datos con datos de Alibaba Cloud.](/tableau/current/es-es/server-linux/es-es/Img/tableau_alibaba_data_sources.png)