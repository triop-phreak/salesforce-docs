---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf37f43d89e25f3c7af1d351b3dcdb5989c07722276ddc3e7d1aac203f531d2d
title: Topología de Tableau Server en Google Cloud Platform
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_gcp_topology.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_gcp_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c40e1a0574dd1cb1791e1119bbd407225b755b2e2e35cc81af200e27d216bf0
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Topología de Tableau Server en Google Cloud Platform

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Al implementar Tableau Server en Google Cloud Platform, puede elegir el nivel y la extensión de la integración entre Tableau Desktop y Tableau Server en sus máquinas virtuales de Google Compute Engine (GCE). Puede utilizar Tableau Desktop y su capacidad para extraer datos de las fuentes de datos a fin de actuar como un puente entre sus datos y Tableau Server. Según sus necesidades, o si ya tiene muchos datos en Google Cloud Platform, también puede optar por aprovechar toda la gama de servicios de Google Cloud Platform junto con Tableau Server. En el siguiente diagrama se muestra la integración de las fuentes de datos con Tableau Desktop y Tableau Server.

![Un diagrama del proceso de transformación de datos desde datos sin procesar hasta acceso de usuario a través de Tableau Desktop y una máquina virtual basada en la nube.](/tableau/current/es-es/server-linux/es-es/Img/tableau_cloud_topology.png)

En el siguiente diagrama, todos los datos se hospedan en Google Cloud Platform. Puede analizar datos estructurados y sin estructurar gestionados de forma segura y escalable. Puede aprovechar datos que residan solo en Google Cloud Platform, datos sin gestionar que se encuentren fuera de Google Cloud Platform o una combinación de ambos. Esta flexibilidad aumenta en gran medida la capacidad de su organización de respaldar migraciones a la nube de datos locales, dado que se admiten ambos tipos de datos por igual.

![Un diagrama que ilustra el proceso de recopilación, almacenamiento, análisis y visualización de datos con datos de Google](/tableau/current/es-es/server-linux/es-es/Img/tableau_google_data_sources.png)