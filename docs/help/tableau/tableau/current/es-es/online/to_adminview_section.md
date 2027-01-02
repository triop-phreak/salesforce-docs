---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a808f37563f358eadb676565cd766558d108bf38c3e22316c426c6ab91997178
title: Supervisar actividad del sitio
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_adminview_section.md
canonical_url: https://help.tableau.com/current/online/es-es/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 549322926c8f4776af79d91deba705746ac575664e16ed164302dcad5ee2d81b
description: Monitor site activity with administrative views and Admin Insights.
---
[Saltar al contenido principal](#main-content)

# Supervisar actividad del sitio

Supervise el uso y la actividad del sitio con estas vistas administrativas y fuentes de datos prediseñadas.

- **Vistas administrativas:** Conjunto de dashboards insertados a los que puede acceder desde la página Estado. Muestran información casi en tiempo real sobre lo que está sucediendo en su sitio. Puede usarlas para ver la actividad del sitio, pero no puede modificarlas ni suscribirse a ellas.

- **Información de administración:** Las fuentes de datos y el libro de trabajo de inicio publicados en el proyecto Información de administración de su sitio. Los datos se actualizan a diario y se pueden usar para crear dashboards de administración personalizados para su organización.

Para auditar la seguridad de los datos o realizar análisis personalizados, obtenga registros de eventos del inquilino y del sitio con estas funcionalidades adicionales.

- **API de REST de Tableau Cloud Manager (TCM):** Los métodos de datos de la plataforma obtienen registros de eventos del inquilino y del sitio. Los usuarios con un rol de administrador de la nube pueden acceder a estos eventos mediante cualquier cliente capaz de realizar llamadas a la API. Para obtener más información, consulte los [Datos de plataforma](https://help.tableau.com/current/api/cloud-manager/es-es/docs/platform_data.html) en la Referencia de la API de REST.
- **Registro de actividad:** El registro de actividad envía los registros de eventos del sitio a un depósito de Amazon Simple Storage Service (S3) para su análisis. Para usar el registro de actividad, debe tener una cuenta de Amazon Web Services (AWS), un bucket de Amazon S3 para recibir datos y una clave de AWS Key Management Service (KMS). Para obtener más información, consulte [Registro de actividad](https://help.tableau.com/current/online/es-es/activity_log_overview.htm).

## Otros artículos de esta sección