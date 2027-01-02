---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e07bd777191bd18d711c9bba0a80869753b9244d5bd13dd09aa8b722d0c70a0f
title: Topología de Tableau Server en Microsoft Azure
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/ts_azure_topology.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/ts_azure_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4271e055fa2ccbd1b404cd1f5f3b1b2c7a2394a0286189eed104f7e361862c5a
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Topología de Tableau Server en Microsoft Azure

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Al implementar Tableau Server en Microsoft Azure, puede elegir el nivel y la extensión de la integración entre Tableau Desktop y Tableau Server en sus máquinas virtuales de Microsoft Azure. Puede usar Tableau Desktop y su capacidad para extraer datos de sus fuentes de datos a fin de actuar como un puente entre sus datos y Tableau Server. Según sus necesidades, o si ya tiene muchos datos en Microsoft Azure, también puede optar por aprovechar toda la gama de servicios de Microsoft Azure junto con Tableau Server. En el siguiente diagrama se muestra la integración de las fuentes de datos con Tableau Desktop y Tableau Server.

![Un diagrama del proceso de transformación de datos desde datos sin procesar hasta acceso de usuario a través de Tableau Desktop y una máquina virtual basada en la nube.](/tableau/next/es-es/server-linux/es-es/Img/tableau_cloud_topology.png)

En el siguiente diagrama, todos los datos se hospedan en Microsoft Azure. Puede analizar datos estructurados y sin estructurar gestionados de forma segura y escalable. Puede aprovechar datos que residan solo en Microsoft Azure, datos sin gestionar que se encuentren fuera de Microsoft Azure o una combinación de ambos. Esta flexibilidad aumenta en gran medida la capacidad de su organización de respaldar migraciones a la nube de datos locales, dado que se admiten ambos tipos de datos por igual.

![Un diagrama que ilustra el proceso de recopilación, almacenamiento, análisis y visualización de datos con datos de Azure.](/tableau/next/es-es/server-linux/es-es/Img/tableau_azure_data_sources.png)