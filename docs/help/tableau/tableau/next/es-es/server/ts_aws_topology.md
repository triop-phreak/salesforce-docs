---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46fe15553d4a305947212406d9cebc1e765b925d1e1a3152aac82c412e83710a
title: Tableau Server en topología de AWS
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/ts_aws_topology.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/ts_aws_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd0abe28716addec405f660ac303359579b900c477ee6061dc1eb1dc2673d1f0
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Tableau Server en topología de AWS

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Al implementar Tableau Server en AWS, puede elegir el nivel y la extensión de la integración entre Tableau Desktop y Tableau Server en sus instancias de Amazon EC2. Puede usar Tableau Desktop y su capacidad para extraer datos de sus fuentes de datos a fin de actuar como un puente entre sus datos y Tableau Server. Según sus necesidades, o si ya tiene muchos datos en la nube de AWS, también puede optar por aprovechar toda la gama de servicios de AWS junto con Tableau Server. En el siguiente diagrama se muestra la integración de las fuentes de datos con Tableau Desktop y Tableau Server.

![Un diagrama del proceso de transformación de datos desde datos sin procesar hasta acceso de usuario a través de Tableau Desktop y una máquina virtual basada en la nube.](/tableau/next/es-es/server/es-es/Img/tableau_cloud_topology.png)

En el siguiente diagrama, todos los datos se alojan en AWS. Puede analizar datos estructurados y sin estructurar gestionados de forma segura y escalable. Puede aprovechar datos que residan solo en AWS, datos sin gestionar que se encuentren fuera de AWS o una combinación de ambos. Esta flexibilidad aumenta en gran medida la capacidad de su organización de respaldar migraciones a la nube de datos locales, dado que se admiten ambos tipos de datos por igual.

![Un diagrama que ilustra el proceso de recopilación, almacenamiento, análisis y visualización de datos con datos de AWS.](/tableau/next/es-es/server/es-es/Img/tableau_aws_data_sources.png)