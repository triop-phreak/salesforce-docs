---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1da03d337f94d10a759d7f4b3078c4b0f0c11d4b714198ea493d17926bc4b38f
title: Introducción a la Content Migration Tool de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/cmt-getting-started.md
canonical_url: https://help.tableau.com/current/online/es-es/cmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3c8493d2b469b676406bfe2c42f7dd0fc738447745a9bba842ed33f454e69a4
description: Get started with the Content Migration Tool, including requirements and compatibility.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Introducción a Content Migration Tool de Tableau

Este artículo le ayudará a ponerse en marcha con Content Migration Tool de Tableau. Contiene enlaces a otros artículos sobre información que debe preparar antes de instalar Content Migration Tool, así como pasos para diseñar un plan de migración y actualizar las instalaciones existentes.

## Antes de la instalación

### Requisitos de instalación

Content Migration Tool solo se puede instalar en sistemas operativos Windows. Antes de la instalación, debe ser capaz de conectarse al sitio de origen de Tableau (el sitio que se quiere migrar) y el sitio de destino (el sitio al que quiere migrar) desde el equipo donde está instalado Content Migration Tool. Tanto los sitios de origen como los de destino deben tener una licencia válida de [Advanced Management](https://help.tableau.com/current/online/es-es/itm_intro.htm). Para obtener más información acerca de la instalación y actualización de Content Migration Tool, consulte [Instalar Content Migration Tool de Tableau](https://help.tableau.com/current/online/es-es/cmt-install.htm).

### Compatibilidad con Tableau Cloud

Content Migration Tool 2022.2.1 y posteriores admiten la migración de contenido para todas las implementaciones de Tableau Cloud. Recomendamos instalar la versión más reciente desde la página de descargas de [Tableau Advanced Management](https://www.tableau.com/es-es/support/releases/advanced-management) para aprovechar las últimas funcionalidades y correcciones.

### Compatibilidad con Tableau Server

Content Migration Tool admite la migración de contenido para las versiones 2019.3 y posteriores de Tableau Server.

En la tabla se enumeran las versiones compatibles de Tableau Server en función de la versión instalada de Content Migration Tool.

| Versión de CMT | Tableau Server Versión |
| --- | --- |
| 2025.2x | 2023.3x - 2025.1.x |
| 2025.1x | 2023.3x - 2025.1.x |
| 2024.3x | 2022.3x - 2024.2.x |
| 2024.2x | 2022.3x - 2024.2.x |
| 2024.1x | 2022.1x - 2024.1.x |
| 2023.3.x | 2021.4.x - 2023.3.x |
| 2023.2.x | 2021.3.x - 2023.2.x |
| 2023.1.x | 2021.2.x - 2023.1.x |
| 2022.4.x | 2021.1.x - 2022.4.x |
| 2022.3.x | 2020.4.x - 2022.3.x |
| 2022.2.x | 2020.3.x - 2022.2.x |
| 2022.1.x | 2020.2.x - 2022.1.x |
| 2021.4.x | 2020.1.x - 2021.4.x |
| 2021.3.x | 2019.4.x - 2021.3.x |
| 2021.2.x | 2019.3.x - 2021.2.x |
| 2021.1.x | 2019.3.x - 2021.1.x |
| 2020.4.x | 2019.3.x - 2020.4.x |
| 2020.3.x | 2019.3.x - 2020.3.x |

**Nota:** Si tiene una implementación de Tableau Server, puede migrar contenido entre proyectos en una instalación de Tableau Server y un sitio de Tableau Cloud. Ambos sitios deben tener una licencia de Advanced Management válida.

### Compatibilidad con contenido de Tableau

Content Migration Tool admite la migración de libros de trabajo y fuentes de datos publicadas guardadas en las ocho versiones más recientes de Tableau. Aunque puede migrar fuentes de datos existentes, solo las fuentes de datos que usan los tipos de conexión de la tabla siguiente se pueden cambiar y modificar durante la migración. Para obtener más información, consulte Transformaciones de fuentes de datos en [Planes de migración: libros de trabajo](https://help.tableau.com/current/online/es-es/cmt-plan_workbooks.htm) y [Planes de migración: fuentes de datos publicadas](https://help.tableau.com/current/online/es-es/cmt-plan_datasources.htm).

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix</p><p>Actian Vectorwise</p><p>Amazon Athena</p><p>Amazon Aurora</p><p>Amazon EMR</p><p>Amazon Redshift</p><p>Apache Drill</p><p>Aster Database</p><p>Box</p><p>Cloudera Hadoop</p><p>Archivo de texto delimitado</p><p>EXASOL</p><p>Firebird</p><p>Google Analytics</p><p>Google BigQuery</p><p>Google Cloud SQL</p></td><td><p>Google Drive</p><p>HortonWorks Hadoop Hive</p><p>HP Vertica</p><p>IBM DB2</p><p>IBM Netezza</p><p>Map R Hadoop Hive</p><p>Microsoft Access</p><p>Microsoft Analysis Services</p><p>Microsoft Excel</p><p>Microsoft Excel Direct</p><p>Microsoft OneDrive</p><p>Microsoft SQL Server</p><p>MySQL</p><p>OData</p><p>Oracle</p><p>Oracle Essbase</p></td><td><p>Pivotal Greenplum Database</p><p>PostgreSQL</p><p>Progress OpenEdge</p><p>Salesforce</p><p>SAP HANA</p><p>SAP Sybase ASE</p><p>SAP Sybase IQ</p><p>Snowflake</p><p>Spark SQL</p><p>Archivo estadístico</p><p>Extracción de Tableau</p><p>Fuente de datos publicada de Tableau</p><p>Teradata</p><p>Archivo de texto</p><p>Conector de datos web</p><p>Otras bases de datos (ODBC)</p></td></tr></tbody></table>

## Después de la instalación

### Limitaciones al migrar contenido

Antes de empezar, asegúrese de que entiende las limitaciones de la migración de contenido usando Content Migration Tool. Para obtener más información, consulte [Limitaciones de la migración](https://help.tableau.com/current/online/es-es/cmt-migration_limitations.htm).

### Crear un plan de migración

Content Migration Tool lo guía a través de la migración de contenido entre proyectos en un solo sitio, a un nuevo sitio en la misma instancia de Tableau Server y entre sitios de diferentes instancias de Tableau Server. El plan que cree puede guardarse y utilizarse de nuevo para futuras migraciones. Para obtener más información, consulte [Descripción general del plan de migración](https://help.tableau.com/current/online/es-es/cmt-depl_plan_overview.htm).