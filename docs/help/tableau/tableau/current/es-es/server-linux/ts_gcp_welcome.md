---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7bb52c87c4511875be765d1236ff6577115634aa25f0d5e71accd5cd4cc3f551
title: Instalar Tableau Server en Google Cloud Platform
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/ts_gcp_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/ts_gcp_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be54014a67d24ef1da8203d1f6457af5a3f1c97ad91d81e15d4c1d03a93b2597
description: Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza
---
[Saltar al contenido principal](#main-content)

# Instalar Tableau Server en Google Cloud Platform

## Este es contenido archivado

Se siguen admitiendo implementaciones en nubes públicas, pero el contenido para implementaciones de nubes públicas de terceros ya no se actualiza.

Para obtener el contenido de implementación más reciente de Tableau Server, consulte la sección [Implementación](https://help.tableau.com/current/server-linux/es-es/install.htm) de la ayuda de Tableau Server.

Para aquellos clientes que tengan acceso, recomendamos Tableau Cloud. Para obtener más detalles, consulte:

- [Guía de migración manual de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm)
- [Prueba de Tableau Cloud para administradores](https://help.tableau.com/current/server-linux/es-es/install.htm)
- [Tableau Cloud: Primeros pasos para administradores](https://www.tableau.com/es-es/learn/get-started/online-admin)

## Introducción

Al instalar Tableau Server en una máquina virtual (MV) de Google Compute Engine (GCE), seguirá contando con las funcionalidades avanzadas de Tableau Server en un entorno local. Ejecutar Tableau Server en una MV de GCE es una opción excelente si quiere la flexibilidad de la ampliación vertical y horizontal sin tener que adquirir y mantener una costosa flota de servidores. Por ejemplo, puede configurar Tableau Server para que cuente con una alta disponibilidad e integrarlo con todas las aplicaciones empresariales comunes (como Active Directory) que utilizan muchas organizaciones.

¿Busca Tableau Server en Windows? Consulte [Instalar Tableau Server en Google Cloud Platform](https://help.tableau.com/current/server/es-es/ts_gcp_welcome.htm "Abre el tema en una nueva pestaña del navegador").

Tableau Server puede aprovechar muchos servicios en la nube de Google:

- [Disco persistente de Google](https://cloud.google.com/persistent-disk/): almacenamiento en bloques basado en la nube para máquinas virtuales (MV).
- [Google Cloud Storage](https://cloud.google.com/storage/): almacenamiento de objetos unificados basado en la nube para archivar datos.
- [Google Cloud Dataflow](https://cloud.google.com/dataflow/): servicio basado en la nube para el procesamiento de datos en lote y streaming.
- [Google Cloud Dataproc](https://cloud.google.com/dataproc/): servicio basado en la nube para ejecutar clústeres de Spark y Hadoop.

Además, puede almacenar los datos que utiliza con Tableau Server empleando cualquiera de los siguientes servicios en la nube de Google. Tableau proporciona [conectores](https://help.tableau.com/current/pro/desktop/es-es/help.htm#exampleconnections_overview.htm) de datos nativos que le permiten conectarse a datos en las siguientes fuentes de datos de Google:

- [Google Analytics](https://help.tableau.com/current/pro/desktop/es-es/examples_googleanalytics.htm): herramienta de análisis web para realizar un seguimiento del tráfico de sitio web y generar informes al respecto.
- [Google BigQuery](https://help.tableau.com/current/pro/desktop/es-es/examples_googlebigquery.html): almacén de datos empresarial administrado para análisis.
- [Google Cloud SQL](https://help.tableau.com/current/pro/desktop/es-es/examples_googlecloudsql.htm): servicio de base de datos SQL administrado.
- [Hojas de cálculo de Google](https://help.tableau.com/current/pro/desktop/es-es/examples_googlesheets.htm): hoja de cálculo incluida en Google Docs.

## Otros artículos de esta sección