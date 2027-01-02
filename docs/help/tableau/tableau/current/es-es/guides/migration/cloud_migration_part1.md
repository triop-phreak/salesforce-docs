---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a693aa6b015ae1a3575b7db42a09da8cce618fc1d9aca99a3bcb27bdb2f6bb96
title: Planificar su migración
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/guides/migration/cloud_migration_part1.md
canonical_url: https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5281e085e1772b42e4339be576fafbf2ca93c451cdf6f4390749b694b0b449da
description: Está en la Guía de migración manual de Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Planificar su migración

Está en la [Guía de migración manual de Tableau Cloud.](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm) Esta guía describe cómo migrar manualmente las implementaciones de Tableau Server con menos de 100 usuarios a Tableau Cloud.

Este tema lo guía a través de dos importantes tareas de planificación que debe completar antes de migrar: su estrategia de conectividad de datos y el establecimiento de su mecanismo de autenticación. Puede encontrar una lista resumida de las diferencias de las funcionalidades en el tema de ayuda en línea de Tableau Server, _Consideraciones técnicas para realizar la migración de Tableau Server a Tableau Cloud_ ([Windows](https://help.tableau.com/current/server/es-es/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/migrate_server_to_cloud_overview.htm)). Ejecute la [Evaluación de preparación técnica de la migración a Tableau Cloud](https://exchange.tableau.com/es-es/products/921) para comprender si hay casos de uso que deban adaptarse antes de migrar a Tableau Cloud.

## Más información sobre Tableau Cloud

Si es nuevo en Tableau Cloud, le recomendamos que obtenga más información sobre la plataforma registrándose en un [curso autoguiado](https://www.tableau.com/es-es/learn/training/elearning) en línea. Estos cursos pueden servir como una introducción a Tableau Cloud y le brindarán un contexto mientras planifica su migración.

Si está familiarizado con la administración de Tableau Server, descubrirá que muchas de sus tareas son prácticamente las mismas en Tableau Cloud. Sin embargo, con el cambio a Tableau Cloud, las tareas relacionadas con la implementación y administración del software quedarán en manos de Tableau como un servicio administrado. Puede dejarnos las actualizaciones a nosotros. Vaya a la publicación del blog [¿Debería trasladar mis análisis a Tableau Cloud?](https://www.tableau.com/es-es/blog/should-i-move-my-analytics-cloud) para obtener más información. Con Tableau Cloud, podrá concentrar más energía en garantizar una conectividad de datos fluida, equipar a los usuarios con las prácticas recomendadas y desarrollar una comunidad de análisis. Para obtener más detalles sobre lo que implica la administración de un sitio de Tableau Cloud, así como una gran cantidad de recursos para comenzar como administrador, visite la página [Administración del sitio de Tableau Cloud](https://www.tableau.com/es-es/learn/get-started/online-admin).

## Planificación de su estrategia de datos para Tableau Cloud

Tableau Cloud puede conectarse a docenas de fuentes de datos, pero es esencial que desarrolle un plan de conectividad de datos antes de comenzar una migración. En esta sección, lo guiaremos a través de la mejor manera de hacerlo y describiremos las dos formas en que Tableau Cloud se conecta a los datos.

El objetivo en este punto es validar que puede admitir sus requisitos de datos actuales después de su migración a Tableau Cloud.

### Hora de la limpieza: ¿le sirve su contenido?

Antes de comenzar a evaluar los distintos tipos de datos y cómo migrará todas sus fuentes de datos, libros de trabajo y proyectos a Tableau Cloud, le recomendamos que utilice esta migración como una oportunidad para hacer un poco de limpieza interna. La mayoría de las organizaciones que ejecutan Tableau Server durante más de uno o dos años recopilan cierta cantidad de contenido obsoleto: libros de trabajo, fuentes de datos, proyectos y flujos. Recomendamos seguir estos pasos antes de migrar:

- Puede usar la vista de administración _Contenido obsoleto_ ([Windows](https://help.tableau.com/current/server/es-es/adminview-stale-content.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/adminview-stale-content.htm)) en Tableau Server para identificar el contenido que ya no está en uso. Por lo general, no tiene sentido mover contenido archivado antiguo a Tableau Cloud. Es la hora de dejarlo partir.
- Como la mayoría de las organizaciones que han estado ejecutando Tableau Server durante un tiempo, su jerarquía de contenido y su estructura de permisos probablemente hayan "evolucionado" de forma orgánica y probablemente un poco desordenada. Mientras planifica la migración, desarrolle una estrategia que optimice las estructuras de proyectos, grupos y permisos en su nuevo sitio de Tableau Cloud.
- Si es cliente de Tableau Data Management, use las herramientas para administrar la limpieza, combinación y el procesamiento de datos para el movimiento pendiente.

### Optimizar el rendimiento de un dashboard

Cuando se trata de rendimiento, una buena regla general es que si sus dashboards son lentos en Tableau Server, probablemente también serán lentos en Tableau Cloud. Antes de migrar, solucione cualquier problema de rendimiento del dashboard siguiendo los pasos que se indican en [Optimizar el rendimiento del libro de trabajo](https://help.tableau.com/current/pro/desktop/es-es/performance_tips.htm). Realizar ajustes antes de migrar le garantizará disfrutar del mismo rendimiento mejorado en Tableau Cloud.

### Crear una lista y una estrategia de fuente de datos

Después de limpiar el contenido existente, es hora de hacer un inventario de sus fuentes de datos. El objetivo de este ejercicio es determinar cómo apoyará a los usuarios de su organización con las fuentes de datos que están utilizando actualmente.

Para cada fuente de datos:

- Compárela con la tabla de conectores de Tableau Cloud en la siguiente sección. Si es compatible, tiene un camino directo a seguir. Si no aparece en la tabla...
- Compárela con [Conectividad con Bridge](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm) para determinar si su tipo de datos es compatible con Tableau Bridge.
- Si la fuente de datos es un archivo estático, Tableau Cloud admite la carga de fuentes de datos de Excel o basadas en texto (.xlsx, .csv, .tsv) directamente desde el navegador o Tableau Desktop. El tamaño máximo de archivo que puede cargar es de 1 GB. Lo más probable es que sus usuarios se conecten a este tipo de archivos en un directorio común compartido. Si este es el caso, puede cargar estos archivos en un espacio de nube pública como Google Drive, Dropbox o OneDrive, por ejemplo. También puede usar Bridge. Usted (o sus usuarios) pueden configurar Tableau Cloud para conectarse a estos espacios para una conexión de datos en tiempo real.
- Ejecute la [Evaluación de preparación técnica de la migración a Tableau Cloud](https://exchange.tableau.com/es-es/products/921) para comprender si hay casos de uso que deban adaptarse antes de migrar a Tableau Cloud.

#### Conectores de Tableau Cloud compatibles

Los siguientes conectores son compatibles con Tableau Cloud

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB para MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora para MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics* (compatible con SQL&nbsp;Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama de Salesforce‡</p><p>Denodo‡</p><p>Dremio de Dremio‡</p></td><td><p>Dropbox*‡</p><p>Conector de Esri‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL&nbsp;(compatible con MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Base de datos Microsoft Azure SQL‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>Conector de MongoDB&nbsp;BI‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA (solo para conexiones virtuales)‡</p><p>Listas de SharePoint‡</p><p>SingleStore (anteriormente MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Para obtener más información sobre el uso del estándar de OAuth 2.0 para conexiones de Google BigQuery, OneDrive y Dropbox en Tableau Cloud, consulte [Conexiones de OAuth](https://help.tableau.com/current/online/es-es/protected_auth.htm).

\*\* La creación web de Teradata actualmente no admite la funcionalidad de marcado de consultas. Consulte [Teradata](https://help.tableau.com/current/pro/desktop/es-es/examples_teradata.htm) para obtener más detalles.

‡Admite conexiones virtuales si tiene Data Management. Consulte [Acerca de las conexiones virtuales y las directivas de datos](https://help.tableau.com/current/online/es-es/dm_vconn_overview.htm) en la ayuda de Tableau Cloud para obtener detalles.

§Tableau Cloud no admite SSL con Google Cloud SQL.

## Cuentas de usuario y autenticación

El segundo paso de planificación esencial es identificar el mecanismo de autenticación que le gustaría usar para los usuarios de Tableau Cloud.

La cuenta de usuario predeterminada en Tableau Cloud se llama TableauID. TableauID requiere autenticación multifactor (MFA) para garantizar un acceso seguro a Tableau Cloud. Consulte [Acerca de la autenticación multifactor y Tableau Cloud](https://help.tableau.com/current/online/es-es/security_auth.htm#mfa_requirement) en la documentación de Tableau Cloud.

Si su organización usa un proveedor de identidad (IdP) para habilitar la autenticación, probablemente pueda usarlo para Tableau Cloud. Admitimos la autenticación de Salesforce y Google OpenID de forma nativa. También puede configurar SAML para Azure, Okta, OneLogin, AD FS, PingOne o cualquier IdP que admita la autenticación SAML 2.0 estándar.

Antes de continuar, revise las opciones de [Autenticación](https://help.tableau.com/current/online/es-es/security_auth.htm) de Tableau Cloud para desarrollar un plan.

Si su organización administra identidades con Azure AD, Okta o OneLogin, también puede aprovisionar automáticamente usuarios y grupos en Tableau Cloud. Consulte [Automatizar la sincronización de grupos y administración de usuarios mediante un proveedor de identidad externo](https://help.tableau.com/current/online/es-es/scim_config_online.htm).

## Flujo de trabajo de migración

Esta guía está organizada según un proceso detallado para migrar a Tableau Cloud:

1. **Usted está aquí**: planificar su migración
2. [Crear y configurar un sitio de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2.htm)
3. [Migrar conexiones virtuales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2-5.htm)
4. [Migrar fuentes de datos, libros de trabajo y flujos de Prep a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part3.htm)
5. [Volver a crear programas de actualización para Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part4.htm)
6. [Configurar permisos y acceso al contenido para usuarios migrados](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part5.htm)
7. [Añadir usuarios restantes a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part6.htm)
8. [Lista de verificación de migración de usuarios finales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part7.htm)