---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d3b6c386f7263683ade4792f948b12cb98e365661ff6bb80228ddfa02c8cfb2
title: Registro de actividad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/activity_log_overview.md
canonical_url: https://help.tableau.com/current/online/es-es/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4685cb95af2dee994c3b4f1dae1dd44accfc41b3a6a13b064a3aaddac6b9bb5e
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Registro de actividad

> [!TIP]
> 
> **Importante:** Entre el 16 y el 31 de marzo de 2026, la funcionalidad Registro de actividad de Tableau Cloud se migró a Hyperforce.Para obtener más información sobre las actualizaciones de directivas necesarias y las nuevas estructuras de carpetas, consulte [Acerca de la migración de Hyperforce](https://help.tableau.com/current/online/es-es/activity_log_setup.htm#hyperforce-migration).

Tableau Cloud registra los registros de eventos para la actividad del inquilino y del sitio como archivos de texto JSON.Su edición de licencia determina cómo puede acceder a los registros, con qué frecuencia se actualizan y cuánto tiempo se conservan los datos.Para obtener más información, consulte [Frecuencia de actualización de eventos y retención de datos](#update-frequency-and-data-retention).

Use estos registros para:

- **Ver y analizar datos de eventos:** Acceda a datos detallados de eventos para Tableau Cloud, capturando información de cumplimiento y rastreando actividades en sus inquilinos y sitios.Todos los eventos incluyen una marca de tiempo, la identificación del actor y, si es relevante, el ID del contenido afectado.
- **Cambios en los permisos de auditoría:** Realice un seguimiento y audite los cambios de permisos, como agregar o eliminar usuarios de un grupo, mover contenido entre proyectos y cambiar explícitamente los permisos de contenido.Esto es esencial para implementar controles sólidos para fines de cumplimiento.
- **Información de administración complementaria:** Mejore la información proporcionada por Información de administración y Vistas administrativas para realizar un seguimiento de la actividad del sitio y las métricas de uso.Puede integrar los datos del registro de actividad con herramientas de supervisión, como Splunk o Amazon EventBridge, para consultar campos de registro y responder preguntas como las últimas 10 acciones realizadas por un usuario, quién realizó por última vez un evento en el contenido y cuál fue la última acción en el contenido.Los datos del registro de actividad también se pueden importar a almacenes de datos en la nube para su análisis, como Snowflake, Data Bridge y Google BigQuery.

Si tiene una licencia de Tableau Enterprise o Tableau+, también puede acceder a las instantáneas de entidades a través de la API de REST de Tableau Cloud Manager.Estos son un tipo de datos separado que captura el estado completo del contenido, los usuarios y las relaciones de su sitio en un momento dado.Las instantáneas de entidad no están disponibles a través de la integración del Registro de actividad S3.Para obtener más información, consulte [Usar instantáneas de entidad](https://help.tableau.com/current/online/es-es/activity_log_entity_snapshots.htm).

## Acceso a eventos del Registro de actividad

Antes de acceder al Registro de actividad, es importante comprender los diferentes tipos de eventos en Tableau Cloud y cómo acceder a ellos.

### Eventos de inquilino

Los eventos de inquilino registran los cambios que ocurren dentro de Tableau Cloud Manager (TCM).Estos eventos incluyen actividades como asignar roles en un sitio a los usuarios, cambiar los límites de capacidad de los roles del sitio y supervisar el consumo de licencias en diferentes sitios.Los usuarios con un rol de administrador de nube pueden obtener eventos de inquilino utilizando los métodos de la plataforma en la API de REST de TCM.Para obtener más información, consulte los [Datos de plataforma](https://help.tableau.com/current/api/cloud-manager/es-es/docs/platform_data.html) en la Referencia de la API de REST.

Para ver una lista completa de los eventos de inquilino, consulte [Referencia de tipo de evento de inquilino del registro de actividad](https://help.tableau.com/current/online/es-es/activity_log_tenant_schema.htm).

### Eventos del sitio

Los eventos del sitio registran los cambios que ocurren dentro de los sitios de Tableau.Estos eventos incluyen actividades como inicios de sesión exitosos y fallidos, cambios de permisos e interacciones del usuario con el contenido.

Tiene dos formas de obtener eventos del sitio:

- **API de REST de TCM:** Utilice los métodos de datos de la plataforma.Debe ser un administrador de la nube para utilizar esta API.Para obtener más información, consulte los [Datos de plataforma](https://help.tableau.com/current/api/cloud-manager/es-es/docs/platform_data.html) en la Referencia de la API de REST.
- **Amazon S3:** Configure el Registro de actividad para enviar datos de registro a Amazon Simple Storage Service (S3) para su análisis.Para obtener más información, consulte [Configurar registro de actividad](https://help.tableau.com/current/online/es-es/activity_log_setup.htm).

Para ver una lista completa de los eventos del sitio, consulte [Referencia de tipo de evento de sitio de registro de actividad](https://help.tableau.com/current/online/es-es/activity_log_schema.htm).

## Frecuencia de actualización de eventos y retención de datos

Según su edición de licencia, existen diferentes valores para la frecuencia de actualización del registro y la retención de datos.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tableau (predeterminado)</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Advanced Management, Tableau Enterprise y Tableau+</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Método de acceso</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de REST de Tableau Cloud Manager</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>API de REST de Tableau Cloud Manager</p><p>Depósito de Amazon S3 administrado por el cliente</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Frecuencia de actualización</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1 día*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Menos de 15 minutos</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Retención de datos</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 días</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>365 días</p><ul><li><p>La retención de datos para los métodos de datos de la plataforma de la API de REST de TCM comenzó el 2 de diciembre de 2025.Si actualiza de una edición de licencia de Tableau a una licencia Enterprise o Tableau+, obtendrá acceso a hasta 365 días de datos históricos.</p></li><li><p>La retención de datos de Amazon S3 se determina en función de la configuración del ciclo de vida S3 de su bucket.Para obtener más información, consulte <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/how-to-set-lifecycle-configuration-intro.html" target="_blank">Establecer una configuración de ciclo de vida de S3 en un bucket</a> en la ayuda de AWS.</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr></tbody></table>

**\*Nota:** Los registros se procesan diariamente y, por lo general, llegan unas horas después de la medianoche para la actividad del día anterior.El tiempo de disponibilidad se basa en la zona horaria local del pod de su sitio.Por ejemplo, un sitio alojado en prod-useast-a vería los registros disponibles en función de la hora del este.

## Otros artículos de esta sección