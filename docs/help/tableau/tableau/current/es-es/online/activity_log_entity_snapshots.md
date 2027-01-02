---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fbfee34af81236d5c2be94a9e745a1b7ba3c37406a9a09116badd40bb91224f
title: Usar instantáneas de entidad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/activity_log_entity_snapshots.md
canonical_url: https://help.tableau.com/current/online/es-es/activity_log_entity_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52ef5652202c1765052f9f720a315dfbafc53925eb5f440c691e118879f8f595
description: Las instantáneas de entidad proporcionan a los administradores de la nube un registro tabular del contenido, los usuarios y las relaciones que componen su sitio
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Usar instantáneas de entidad

Las instantáneas de entidad proporcionan a los administradores de la nube un registro tabular del contenido, los usuarios y las relaciones que componen su sitio. Mientras que los registros de eventos estándar registran lo que ocurrió en un momento específico, las instantáneas de entidad capturan el estado completo de todo lo que existía en ese momento. Las instantáneas de entidad solo están disponibles a través de la API de REST de Tableau Cloud Manager (TCM), no a través de la integración del Registro de actividad S3.

Con las instantáneas de entidad, puede supervisar y optimizar su implementación, automatizar la administración de contenido y asegurarse de que su sitio cumpla con los requisitos de seguridad y cumplimiento.

## Antes de empezar

- Debe tener una licencia de Tableau Enterprise o Tableau+.
- Debe tener el rol de administrador de nube en TCM.
- Debe configurar un token de acceso personal (PAT) o un token de acceso unificado (UAT) para autenticar sus sesiones de la API de REST de TCM.

## Instantáneas de entidad frente a registros de eventos

Las instantáneas de entidad y los registros de eventos son herramientas administrativas valiosas, pero tienen propósitos diferentes. Para determinar qué tipo de datos se ajusta a su caso de uso, tenga en cuenta lo siguiente:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Instantáneas de entidad</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Registros de eventos</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Propósito</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Captura el estado completo del contenido del sitio, los usuarios y las relaciones en un momento específico.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Captura acciones y actividades en inquilinos y sitios a medida que ocurren.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Frecuencia de actualización</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cada 60&nbsp;minutos</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (predeterminado): 1 día</p><p>Advanced Management, Tableau Enterprise y Tableau+: menos de 15 minutos</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Retención de datos</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 días</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (predeterminado): 14 días</p><p>Advanced Management, Tableau Enterprise y Tableau+: hasta 365 días</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Formato</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Conjuntos de datos tabulares entregados como archivos Parquet</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Registros de eventos semiestructurados entregados como archivos de texto JSON</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Access</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">API de REST de Tableau Cloud Manager</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">API de REST de Tableau Cloud Manager o Amazon S3</td></tr></tbody></table>

## Recuperar instantáneas de entidad

Para recuperar instantáneas de entidad, use los métodos de datos de plataforma `List entity snapshots for site` y `Get entity snapshots for site` en la API de REST de Tableau Cloud Manager. Para obtener más información, consulte [Datos de la plataforma](https://help.tableau.com/current/api/cloud-manager/es-es/docs/platform_data.html).

El proceso de recuperación consta de estos pasos:

1. Autenticar su sesión usando un PAT o UAT.
2. Identificar el LUID (identificador único local) de su sitio.
3. Generar URL de descarga para sus archivos de instantáneas.

## Comprender el esquema de instantáneas

Cada descarga de instantánea contiene un conjunto de tablas, donde cada tabla representa un tipo de entidad específico en su sitio, como libros de trabajo, usuarios o proyectos. Para comprender los atributos disponibles en cada tabla, revise las definiciones de esquema antes de crear integraciones o dashboards. Para obtener una lista completa de las tablas de instantáneas de entidad, consulte [Referencia de instantáneas de entidad](https://help.tableau.com/current/online/es-es/activity_log_entity_snapshots_reference.htm).

## Integrar datos de instantáneas

Después de descargar los archivos de instantáneas, complete estos pasos para almacenar e integrar los datos en sus flujos de trabajo. También puede automatizar este proceso mediante el [Cargador de datos de la plataforma Tableau Cloud](https://github.com/tableau/tabcloud_platform_data_loader), una herramienta de código abierto disponible en GitHub.

1. **Copiar en almacenamiento centralizado**: cargue sus archivos en un repositorio en la nube, como Amazon S3, Azure o Google Cloud Storage. Si lo prefiere, también puede utilizar el almacenamiento de archivos local.
2. **Importar a almacenes de datos**: importe los datos en almacenes de datos como Snowflake, Amazon Redshift o Google BigQuery.
3. **Crear dashboards de supervisión**: combine sus datos históricos de instantáneas con eventos del registro de actividad en Tableau u otras herramientas de análisis para crear dashboards de cumplimiento y rendimiento del sitio. Estos dashboards también se pueden compartir con usuarios que no sean administradores a través de la seguridad a nivel de fila.

Las instantáneas de entidad se actualizan cada 60 minutos y se conservan durante 14 días. Para conocer la frecuencia de actualización y la retención de datos para los eventos del registro de actividad, consulte [Frecuencia de actualización de eventos y retención de datos](https://help.tableau.com/current/online/es-es/activity_log_overview.htm#update-frequency-and-data-retention).