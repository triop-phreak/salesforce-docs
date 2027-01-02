---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93b242c8d2620f7f8f58cdb501b51a9d46849cd00a8b2e5ac96a4d89ad6ba1a8
title: Tableau Server en topología de AWS
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_aws_topology.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_aws_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c7749bd96c8a240d50b7d31c75817577531ca544c4b8d45fb0513ef64d05e79
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Tableau Server en topología de AWS

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Al implementar Tableau Server en AWS, puede elegir el nivel y la extensión de la integración entre Tableau Desktop y Tableau Server en sus instancias de Amazon EC2. Puede usar Tableau Desktop y su capacidad para extraer datos de sus fuentes de datos a fin de actuar como un puente entre sus datos y Tableau Server. Según sus necesidades, o si ya tiene muchos datos en la nube de AWS, también puede optar por aprovechar toda la gama de servicios de AWS junto con Tableau Server. En el siguiente diagrama se muestra la integración de las fuentes de datos con Tableau Desktop y Tableau Server.

![Un diagrama del proceso de transformación de datos desde datos sin procesar hasta acceso de usuario a través de Tableau Desktop y una máquina virtual basada en la nube.](/tableau/current/es-es/server-linux/es-es/Img/tableau_cloud_topology.png)

En el siguiente diagrama, todos los datos se alojan en AWS. Puede analizar datos estructurados y sin estructurar gestionados de forma segura y escalable. Puede aprovechar datos que residan solo en AWS, datos sin gestionar que se encuentren fuera de AWS o una combinación de ambos. Esta flexibilidad aumenta en gran medida la capacidad de su organización de respaldar migraciones a la nube de datos locales, dado que se admiten ambos tipos de datos por igual.

![Un diagrama que ilustra el proceso de recopilación, almacenamiento, análisis y visualización de datos con datos de AWS.](/tableau/current/es-es/server-linux/es-es/Img/tableau_aws_data_sources.png)