---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ca119825d8e58f7a53996fd0ff3c1cb822c013f095459a3acc78c67a8d7224a
title: Capacidad administrada en Tableau Cloud Manager
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/cloud_manager_capacity.md
canonical_url: https://help.tableau.com/current/online/es-es/cloud_manager_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 340ec6263b6e2246ab69bd996d0bed52bd61c186e99e708c6b57c7a77b356a9a
description: Manage site capacity on the tenant, like extract and flow concurrency, in Tableau Cloud Manager.
---
[Saltar al contenido principal](#main-content)

# Capacidad administrada en Tableau Cloud Manager

La administración de capacidades es una colección de capacidades que se encuentran en la página Capacidades en Tableau Cloud Manager (TCM).La administración de capacidades en TCM brinda a los administradores de la nube una mayor visibilidad y control sobre cómo se distribuyen los recursos en los sitios de un inquilino.

![Imagen de la página Capacidades de TCM.](/tableau/current/es-es/online/es-es/Img/tcm_ccm_homepage.png)

A partir de mayo de 2026 (Tableau 2026.1), la capacidad es una combinación de límites de sitio fijos y límites de sitio que se pueden configurar a nivel de inquilino.Ciertas capacidades se consolidan en límites a nivel de inquilino, denominados límites de nube, que forman un grupo compartido de capacidad.Como administrador de la nube, puede aprovechar este grupo para asignar capacidad a los sitios que más la necesitan.

Los siguientes tipos de capacidad se pueden administrar a través de en TCM:

- [Concurrencia de extracción](#extracts)
- [API de extracción](#extract_apis)
- [Concurrencia de suscripciones](#subscriptions)
- [API de publicación](#publish_apis)
- [Concurrencia de flujos](#flows)
- [API de VizQL Data Service](#vds_apis)
- [Visualizaciones](#visualizations) (si tiene licencia con un modelo basado en la capacidad)
- [Resúmenes de Pulse](#pulse_digests) (si tiene licencia con un modelo basado en la capacidad)

**Notas:**

- El tipo de capacidad que puede administrar en TCM está sujeto a cambios a medida que evoluciona nuestra infraestructura.
- La capacidad se puede aumentar con la edición de Tableau Cloud, número de licencias de Creator o habilitando el modelo de licencia basado en la capacidad para los Viewer.

Este tema cubre las capacidades a nivel de inquilino que son configurables y se pueden asignar entre los sitios del inquilino mediante TCM.Para conocer las capacidades con límites fijos, la optimización para esos límites y las sugerencias de solución de problemas, consulte [Capacidad establecida en el sitio](https://help.tableau.com/current/online/es-es/cloud_manager_capacity_site.htm).

### Beneficios de administrar capacidades en TCM

La administración de capacidades en TCM proporciona los siguientes beneficios:

- **Visibilidad proactiva.**Consulte Límites de capacidad del sitio y del inquilino.Use los datos de consumo y los aspectos destacados para tomar medidas oportunas cuando los sitios se acerquen a los límites o los alcancen para reducir el impacto en los usuarios.
- **Flexibilidad para redistribuir recursos.**Mueva la capacidad a nivel de inquilino entre sitios en función del uso y las necesidades comerciales.
- **Administración centralizada.**Administre la asignación a nivel de inquilino en TCM.No es necesario ser administrador de sitio en un sitio específico para ver o ajustar la capacidad.
- **Apoyar el crecimiento.**Capacidad de reserva para nuevos sitios, picos estacionales u otros períodos de alta demanda.

## Capacidad en TCM

La página Capacidades muestra tres categorías de información:

- **Límites de la nube:** Los límites de la nube son el conjunto de capacidad de los sitios de un inquilino.Los valores de capacidad representan la capacidad máxima disponible.
- **Límites predeterminados del sitio:** Los límites de sitio predeterminados son la capacidad asignada a todos los sitios nuevos y a los sitios cuyos límites no se han personalizado.
- **Asignación y uso de recursos:** Dashboard para supervisar la asignación y el consumo de recursos en los sitios del inquilino.El consumo se representa mediante el uso simultáneo o el uso del límite de velocidad, según el tipo de capacidad, y se resalta mediante indicadores visuales cuando los límites alcanzan ciertos umbrales.Para obtener más información, consulte [Métricas de capacidad en Tableau Cloud Manager](https://help.tableau.com/current/online/es-es/cloud_manager_capacity_metrics.htm).

**Nota:** La capacidad de uso con límite de frecuencia en TCM se mide cada hora, con la excepción de los resúmenes de Pulse (si están disponibles), que se miden diariamente.

### Concurrencia de extracción

Un inquilino viene con capacidad designada para trabajos de actualización de extracción.La capacidad de extracción es el número de trabajos de actualización de extracción simultáneos que un sitio del inquilino puede ejecutar a la vez.

Según los recursos disponibles del sistema, el tiempo de espera (es decir, el tiempo antes de que comience un trabajo) se ajusta para iniciar un trabajo dentro de 15 minutos o menos desde la hora de inicio programada.

Los trabajos que cuentan para la capacidad de extracción incluyen:

- Actualizaciones programadas
- Actualizaciones manuales
- Creación de extracción
- Ciertas llamadas a la línea de comandos o a la API que activan actualizaciones, incluida la adición de datos de forma incremental

Para conocer el tiempo de ejecución de los trabajos de actualización de extracciones y los límites de tamaño de la memoria, consulte [Extracciones: uso diario, de tiempo de ejecución y de memoria](https://help.tableau.com/current/online/es-es/cloud_manager_capacity_site.htm#extracts).

**Nota:** Las actualizaciones de Tableau Bridge de extracciones insertadas y conexiones virtuales afectan la capacidad de simultaneidad de extracciones de un sitio.Para obtener más información sobre qué tipos de capacidad se ven afectados por Tableau Bridge, consulte [Capacidad del sitio de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_site_capacity.htm)

### API de extracción

Un inquilino viene con capacidad designada para llamadas a la API de actualización de extracciones.La capacidad de la API de extracción es el número de llamadas que se pueden realizar en un sitio durante un período de una hora.

Las llamadas que cuentan para la capacidad de la API de extracción incluyen:

- **API de REST de Tableau:**[Ejecutar tarea de actualización de extracción](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#run_extract_refresh_task), [Actualizar fuente de datos ahora](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source_now) y [Actualizar libro de trabajo ahora](https://help.tableau.com/current/api/rest_api/es-ES/REST/rest_api_ref.htm#update_workbook_now)
- **tabcmd:**[refreshextracts](https://help.tableau.com/current/online/es-es/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename)
- [Biblioteca de cliente de Tableau (Python)](https://tableau.github.io/server-client-python/docs/)**:** llamadas para iniciar trabajos de actualización de extracciones

**Nota:** Si el número de llamadas supera la línea de comandos o la capacidad de llamadas API descrita anteriormente, verá uno de los siguientes errores: _Unknown 429_ or _ApiCallError: 429000: Too Many Requests – Too many requests for <job type> ‘api.rest.refresh\_extracts’.Please retry after 146 second(s)_.

### Concurrencia de suscripciones

Un inquilino viene con capacidad designada para trabajos de suscripción.La capacidad de suscripción es el número de trabajos de suscripción simultáneos que un sitio puede ejecutar a la vez.

Según los recursos disponibles del sistema, el tiempo de espera (es decir, el tiempo antes de que comience un trabajo) se ajusta para iniciar un trabajo dentro de 15 minutos o menos desde la hora de inicio programada.

Los trabajos que cuentan para la capacidad de suscripciones incluyen la generación de correos electrónicos a partir de suscripciones creadas directamente a través de Tableau Cloud o llamadas a la API que generan las suscripciones de correo electrónico.

Para conocer el tiempo de ejecución de los trabajos de suscripción y los límites de tamaño del correo electrónico, consulte [Suscripciones: tiempo de ejecución y tamaño del correo electrónico](https://help.tableau.com/current/online/es-es/cloud_manager_capacity_site.htm#subscriptions).

### API de publicación

Un inquilino viene con capacidad designada para las llamadas a la API de publicación para iniciar trabajos de publicación y actualización.

Las llamadas que cuentan para la capacidad de la API de publicación incluyen:

- **API de REST de Tableau:**[Publicar libro de trabajo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#publish_workbook), [Publicar fuente de datos](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#publish_data_source), [Actualizar libro de trabajo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_workbook), [Actualizar fuente de datos](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source), [Ejecuciones de flujo de Tableau Prep](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm)
- **tabcmd:**[publish](https://help.tableau.com/current/online/es-es/tabcmd_cmd.htm#publish-filenametwbx-filenametdsx-or-filenamehyper)
- [Biblioteca de cliente de Tableau (Python)](https://tableau.github.io/server-client-python/docs/): llamadas que inician trabajos de publicación o actualización para libros de trabajo y fuentes de datos

### Concurrencia de flujos

La capacidad de flujo se mide en bloques de recursos.Cada bloque de recursos representa el número de trabajos de flujo simultáneos que se pueden ejecutar a la vez.

Los sitios tienen una capacidad predeterminada de 1 trabajo de flujo simultáneo, es decir, lo que equivale a tener un solo bloque de recursos.

Según los recursos disponibles del sistema, el tiempo de espera (es decir, el tiempo antes de que comience un trabajo) se ajusta para iniciar un trabajo dentro de 15 minutos o menos desde la hora de inicio programada.

**Notas:**

- La administración de capacidades en TCM muestra tanto el uso de concurrencia como los límites configurables.La capacidad de Uso de concurrencia de flujos incluye _todos_ los trabajos de flujo en un sitio (tanto los bloques de recursos predeterminados para sitios como los bloques de recursos adquiridos para el inquilino).Sin embargo, Límite de concurrencia de flujo adicional incluye solo los bloques de recursos comprados y la capacidad que se puede mover entre sitios.
- El bloque de recursos predeterminado para un sitio no se puede ver ni mover entre sitios en TCM.

Para conocer las tasas de solicitudes de los usuarios, el tiempo de ejecución de los trabajos de flujo y los límites de uso de memoria, consulte [Flujos: solicitudes de usuario, diarios, tiempo de ejecución y uso de memoria](https://help.tableau.com/current/online/es-es/cloud_manager_capacity_site.htm#flows).

### API de VizQL Data Service

Un inquilino viene con capacidad designada para llamadas mediante la [API de VizQL Data Service (VDS).](https://help.tableau.com/current/api/vizql-data-service/es-es/index.html)La capacidad de la API de VDS es el número de llamadas de la API de VDS que se pueden realizar en el sitio durante un período de una hora.

**Notas:**

- Si su organización utiliza licencias basadas en el uso (UBL), esta capacidad no aparecerá en TCM.Esto se debe a que su cuenta se administra por el uso, no por un límite de capacidad configurable.
- Si su organización utiliza licencias basadas en la capacidad, la capacidad de la API de VDS está determinada por la capacidad de las visualizaciones.

### Visualizaciones

La capacidad de visualización en TCM, disponible a través del modelo de licencia basado en la capacidad, es la cantidad de solicitudes de todo el inquilino que se pueden ejecutar en un sitio durante un período por hora para cargar dashboards y vistas, actualizar los datos de la vista, realizar llamadas al [API de VizQL Data Service (VDS)](https://help.tableau.com/current/api/vizql-data-service/es-es/index.html), explorar las métricas de Pulse y hacer llamadas a la [API de Pulse](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_pulse.htm).

**Notas:**

- Si bien un modelo de licencia basado en la capacidad proporciona un grupo de solicitudes flexible para todo el inquilino en sus sitios, cada usuario aún está sujeto a 600 solicitudes por hora.La tasa de solicitudes de usuario se fija en el nivel de sitio y no se puede configurar en TCM.
- Si no se ha habilitado un modelo de licencia basado en la capacidad, la capacidad de visualización se fija en el nivel del sitio y no se puede configurar en TCM.Para obtener más información, consulte [Visualizaciones: tiempo de espera, tasa de solicitudes y uso de memoria](https://help.tableau.com/current/online/es-es/cloud_manager_capacity_site.htm#visualizations).
- Si no se ha habilitado un modelo de licencia basado en la capacidad, la capacidad de la API de VDS se rastrea como un tipo de capacidad independiente.Para obtener más información, consulte [API de VizQL Data Service](#vds_apis).

### Resúmenes de Pulse

La capacidad de resúmenes de Pulse en TCM, disponible a través del modelo de licencia basado en capacidad, es la cantidad de resúmenes programados que se pueden generar y enviar en un sitio durante un período de 24 horas.

**Nota:** Los resúmenes de Pulse no tienen límites de capacidad en los modelos de uso basados en roles.

## Administración de capacidades

Haga clic en el botón de flecha desplegable a continuación para expandir cada sección.

### Cambios introducidos por la administración de capacidades

Haga clic en el botón de flecha desplegable para expandir la sección y ver los cambios introducidos por la administración de capacidad en TCM.

#### Cambios en la asignación de sitios

Antes de la gestión de la capacidad, los sitios tenían un conjunto fijo de límites de capacidad.

A partir de mayo de 2026 (Tableau 2026.1), ciertos límites de capacidad se consolidan en límites a nivel de inquilino (también llamados límites de nube), lo que brinda a los administradores de la nube la flexibilidad de asignar capacidad entre sitios en el inquilino o mantener la capacidad hasta que sea necesaria para sitios nuevos o existentes.

#### Cambios en la concurrencia de extracciones

Antes de la administración de la capacidad, los sitios con el complemento Advanced Management, o con licencia con Tableau+ o Enterprise Edition, se creaban con 25 actualizaciones de extracciones simultáneas.

A partir de mayo de 2026 (Tableau 2026.1), todos los sitios nuevos tendrán un límite predeterminado de 10 actualizaciones de extracciones simultáneas.Los administradores de Cloud pueden cambiar este valor predeterminado.

#### Cambios en la concurrencia de flujos

Antes de la administración de la capacidad, los bloques de recursos de flujo se aprovisionaban automáticamente en los sitios.

A partir de mayo de 2026 (Tableau 2026.1), los bloques de recursos de flujo se asignan a nivel de inquilino.Los administradores de la nube pueden asignar los bloques de recursos comprados al sitio donde se necesitan.

**Notas:**

- La página Capacidades solo permite configurar los límites del bloque de recursos comprados.
- Cada sitio recibe un bloque de recursos que no se puede mover a otros sitios del inquilino.

#### Añadir el modelo de licencia

Para aumentar la capacidad de Tableau Cloud, puede habilitar el modelo de licencia basado en capacidad que se introdujo en julio de 2026 (Tableau 2026.2).El modelo de licencia basado en capacidad, Bloques de Viewer basados en capacidad, reemplaza la capacidad predeterminada de la edición para los siguientes tipos de capacidad: extracciones, API de extracción, API de publicación y suscripciones.Con el nuevo modelo, también obtiene capacidad para resúmenes de Pulse programados y capacidad de visualización adicional.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tipo de capacidad</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Basado en el uso</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Basado en la capacidad</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extracciones</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b>&nbsp;Hasta 15 trabajos concurrentes por inquilino</p><p><b>Enterprise:</b> Hasta 25 trabajos concurrentes con 1 trabajo adicional por cada 10 licencias de Creator por inquilino</p><p><b>Cloud+, Tableau+:</b> Hasta 50 trabajos con 1 trabajo adicional por cada 5 licencias de Creator por inquilino</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15 trabajos simultáneos por inquilino</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de extracción</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b>&nbsp;120 llamadas por hora</p><p><b>Enterprise:</b> 240 llamadas con 1 llamada adicional por cada licencia de Creator por hora por inquilino</p><p><b>Cloud+, Tableau+:</b> 480 llamadas con 2 llamadas adicionales por cada licencia de Creator por hora por inquilino</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1000 llamadas por hora por inquilino</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flujos</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b>&nbsp;1 bloque de recursos por sitio</p><p><b>Enterprise, Cloud+, Tableau+:</b>&nbsp;Depende de los bloques de recursos adquiridos por inquilino</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">n/d</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de publicación</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b>&nbsp;800 llamadas por hora por inquilino</p><p><b>Enterprise:</b> 1200 llamadas con 1 llamada adicional por cada 2 licencias de Creator por hora por inquilino</p><p><b>Cloud+, Tableau+:</b> 2400 llamadas con 1 llamada adicional por cada licencia de Creator por hora por inquilino</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1000 llamadas por hora por inquilino</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Resúmenes de Pulse</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">n/d</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1000 llamadas por día por inquilino</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Suscripciones</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standard:</b>&nbsp;Hasta 20 trabajos concurrentes por inquilino</p><p><b>Enterprise:</b> Hasta 25 trabajos concurrentes con 1 trabajo adicional por cada 10 licencias de Creator por inquilino</p><p><b>Cloud+, Tableau+:</b> Hasta 50 trabajos concurrentes con 1 trabajo adicional por cada 5 licencias de Creator por inquilino</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">25 trabajos simultáneos por inquilino</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualizaciones</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Hasta 600 llamadas por hora por usuario por sitio</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Hasta 600 llamadas por usuario por sitio</p><p>300 llamadas por hora por inquilino</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">API de VizQL Data Service</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">100 llamadas por cada licencia de Creator por hora por inquilino</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">n/d</td></tr></tbody></table>

### Preguntas frecuentes

Haga clic en la flecha desplegable para expandir la sección y ver las preguntas más frecuentes sobre la administración de la capacidad.

#### ¿Siguen existiendo límites de sitios?

Sí, las capacidades que se muestran en la página Capacidades se administran a nivel de inquilino.Esto significa que los límites del sitio nunca podrán exceder la capacidad disponible para el inquilino.Las capacidades que no se muestran en la página Capacidades siguen siendo capacidad específica del sitio y no se pueden reasignar a otros sitios del inquilino.

#### ¿Qué capacidades puedo administrar?

Puede administrar las siguientes capacidades en TCM:

- Concurrencia de extracción
- Concurrencia de suscripciones
- Llamadas a la API de extracción
- Concurrencia de flujos
- Llamadas a la API de publicación
- Llamadas VizQL Data Service
- Visualizaciones (si tiene licencia con un modelo basado en capacidad)
- Resúmenes de Pulse (si tiene licencia con un modelo basado en capacidad)

#### ¿Qué se puede hacer en la página Capacidades?

- Ver las asignaciones de capacidad en el inquilino
- Ver la capacidad asignada a los sitios en el inquilino
- Administrar y reasignar límites entre sitios en el inquilino
- Acceda a información y recomendaciones sobre el uso de la capacidad en sus sitios del inquilino

#### ¿Puedo asignar capacidad a sitios en los que no soy administrador?

Sí, la asignación de capacidad se maneja a nivel de inquilino en Tableau Cloud Manager (TCM).Debe ser administrador de la nube para ver y asignar capacidad en cualquier sitio del inquilino, independientemente de si es administrador del sitio en el sitio específico.

#### ¿Cómo se determinan los límites?

Las asignaciones de capacidad se calculan en función de su edición de Tableau y el número de licencias de Creator.A partir de julio de 2026, las asignaciones de capacidad también se pueden calcular en función del modelo de licencia basado en la capacidad.

#### ¿Qué sucede si no tengo la capacidad suficiente para crear un nuevo sitio?

Si no hay suficiente capacidad para crear un nuevo sitio con los límites de sitio predeterminados definidos, el sitio se creará con límites de capacidad mínimos, que son definidos por Tableau.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Tipo de capacidad</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Límite mínimo de capacidad</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concurrencia de extracción</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de extracción</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concurrencia de suscripciones</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de publicación&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concurrencia de flujos</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de VizQL&nbsp;Data Service</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualizaciones (si tiene licencia con un modelo basado en capacidad)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Resúmenes de Pulse (si tiene licencia con un modelo basado en capacidad)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Si un inquilino no tiene suficiente capacidad mínima, verá un error de creación de sitio.Para obtener más información, consulte la sección [Solucionar problemas de administración de la capacidad](#troubleshoot).

#### ¿Qué sucede cuando se supera la capacidad de visualización?

Cuando un sitio supera su capacidad de visualización, se mostrarán indicadores en TCM que le notificarán cuando el uso supere los umbrales de advertencia y críticos.

Además, todos los administradores de la nube recibirán notificaciones por correo electrónico en umbrales específicos que les notificarán sus límites.Puede esperar ver un máximo de un correo electrónico por hora por límite de umbral alcanzado para cada sitio.

Tanto los indicadores como las notificaciones por correo electrónico están diseñados para proporcionar una visibilidad proactiva de cuánta capacidad se ha excedido.Estas notificaciones se han diseñado para ayudar a los administradores de la nube a supervisar las tendencias de uso intensivo y, al mismo tiempo, permitir que los sitios mantengan la continuidad y el acceso de los usuarios.

### Personalizar los límites del sitio

A cada sitio del inquilino se le asignan límites de capacidades.Puede reasignar o modificar los límites de capacidad en función de las necesidades de capacidad de cada sitio.

1. Inicie sesión en [Tableau Cloud Manager](https://cloudmanager.tableau.com/) como administrador de nube.
2. Desde el panel izquierdo, navegue hasta la página Capacidades.
3. En la página Capacidades, haga clic en el botón Personalizar límites del sitio.
4. En el tipo de capacidad de un sitio específico, introduzca un nuevo límite de capacidad o haga clic en la flecha hacia arriba o hacia abajo para ajustar el límite de capacidad.
    
    **Nota:** El valor que indique no puede superar los límites disponibles para ese tipo de capacidad en particular.

![Imagen de la página de configuración “Personalizar límites del sitio” en la página Capacidades de TCM.](/tableau/current/es-es/online/es-es/Img/tcm_ccm_customize_limits.png)

### Cambiar los límites de capacidad predeterminados

A cada nuevo sitio creado en el inquilino se le asignan límites de capacidad predeterminados.Puede modificar estos límites.

**Nota:** Los sitios nuevos se crean con una capacidad mínima si no hay suficiente capacidad predeterminada disponible para el sitio.Sin capacidad mínima, la creación de sitios fallará con un error hasta que el administrador de la nube haga que la capacidad esté disponible moviéndola desde sitios existentes.Para obtener más información, consulte [Agregar, renombrar, eliminar o activar sitios](https://help.tableau.com/current/online/es-es/cloud_manager_sites.htm).

1. Inicie sesión en [Tableau Cloud Manager](https://cloudmanager.tableau.com/) como administrador de nube.
2. Desde el panel izquierdo, navegue hasta la página Capacidades.
3. En la página Capacidades, haga clic en el botón Editar límites de sitio predeterminados.
4. En el tipo de capacidad, introduzca un nuevo límite de capacidad.

![Imagen de la página de configuración “Editar límites del sitio predeterminados” en la página Capacidades de TCM.](/tableau/current/es-es/online/es-es/Img/tcm_ccm_default_limits.png)

## Administración de la capacidad de supervisión

Puede usar los registros de eventos [Registro de actividad](https://help.tableau.com/current/online/es-es/activity_log_overview.htm) para supervisar los cambios en la asignación de capacidad.Por ejemplo, puede consultar los siguientes tipos de eventos:

- `[site_capacity_change](https://help.tableau.com/current/online/es-es/activity_log_tenant_schema.htm#site-capacity-change)`
- `[site_capacity_default_change](https://help.tableau.com/current/online/es-es/activity_log_tenant_schema.htm#site-capacity-default-change)`

## Solucionar problemas de administración de la capacidad

Utilice esta sección para ayudar a solucionar problemas que pueda tener con la administración de capacidad en TCM.

### No se pudo añadir el nuevo sitio

Al añadir un sitio al inquilino, aparece el siguiente error:

_“No se pudo crear el sitio porque no hay capacidad disponible. Edite los límites predeterminados del sitio o personalice los límites de la nube y vuelva a intentarlo”._

Este problema puede producirse cuando no hay suficiente capacidad mínima disponible para crear el nuevo sitio. Cada sitio en el inquilino requiere una asignación mínima de capacidad para ejecutarse. Para resolver este problema, revise la tabla para conocer los límites de capacidad mínima (que son definidos por Tableau) y haga que haya más capacidad disponible para el nuevo sitio.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Tipo de capacidad</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Límite mínimo de capacidad</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concurrencia de extracción</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de extracción</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concurrencia de suscripciones</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de publicación&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concurrencia de flujos</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de VizQL&nbsp;Data Service</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualizaciones (si tiene licencia con un modelo basado en capacidad)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Resúmenes de Pulse (si tiene licencia con un modelo basado en capacidad)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Para que haya más capacidad disponible, considere la posibilidad de trasladar la capacidad de otros sitios para que haya más capacidad no asignada disponible.

1. Inicie sesión en [Tableau Cloud Manager](https://cloudmanager.tableau.com/) como administrador de nube.
2. Desde el panel izquierdo, navegue hasta la página Capacidades.
3. En la página Capacidades, haga clic en el botón Personalizar límites del sitio.
4. Identifique el sitio y los tipos de capacidad que tienen capacidad que puede poner a disposición.
5. Introduzca un valor o seleccione el botón de flecha hacia abajo situado junto al tipo de capacidad para reducir el límite de capacidad.
6. Cuando acabe, haga clic en Guardar.

Una vez que haya conseguido cierta capacidad al personalizar los límites de capacidad, vuelva a agregar el nuevo sitio. Para obtener más información sobre cómo añadir sitios, consulte [Agregar, renombrar, eliminar o activar sitios](https://help.tableau.com/current/online/es-es/cloud_manager_sites.htm).

### Mensaje Reducir los límites del sitio

Cuando el panel de administración de la capacidad en la página Capacidades muestra un indicador rojo (error) y la columna Recomendación muestra un mensaje “Reducir los límites del sitio”, los límites del sitio en conjunto superan los límites del inquilino, también conocidos como límites de la nube.

![](/tableau/current/es-es/online/es-es/Img/tcm_ccm_troubleshoot_reduce_site_limits_message.png)

La razón más común de este problema es cuando cambia la cantidad de licencias de Creator y debe resolverse de inmediato para evitar problemas de cumplimiento.Para resolver este problema, puede mover la capacidad de los sitios que están por encima del límite reasignando la capacidad siguiendo los pasos descritos en [Capacidad administrada en Tableau Cloud Manager](#customize).

![Imagen de la página Personalizar límites del sitio que muestra varios sitios cuya capacidad no cumple los requisitos.](/tableau/current/es-es/online/es-es/Img/tcm_ccm_troubleshoot_reduce_limits.png)

**Nota:** Si, después de personalizar los límites, las asignaciones totales de sitios continúan superando los límites de su inquilino, se le pedirá que reduzca las capacidades a sus límites mínimos.Una vez que haya aceptado los límites mínimos, puede ajustar la capacidad en sus sitios dentro de los límites disponibles a nivel de inquilino volviendo a la página Personalizar los límites del sitio.

![Imagen del cuadro de diálogo Restablecer límites mínimos del sitio.](/tableau/current/es-es/online/es-es/Img/tcm_ccm_troubleshoot_reset_limits.png)

### Errores de la API de capacidad de actualización

Cuando utiliza el método de la API de REST [Actualizar capacidades](https://help.tableau.com/current/online/es-es/%3Chttps://help.tableau.com/current/api/cloud-manager/es-es/reference/index.html#tag/Capacity-Methods/ Operation/updateCapacities>) para reasignar límites mediante programación, es posible que se produzcan errores de actualización si la solicitud intenta asignar una capacidad superior a la disponible o inferior al límite mínimo definido por Tableau.

La API puede devolver los siguientes códigos y mensajes de error:

- **207**
    - `errorCode: "POLICY_STORE_INVALID_SITE_LIMIT"`, `message: "Site limit for <siteId> <x> is below minimum <y>"`
    - `errorCode: "POLICY_STORE_SITES_LIMIT_OVERFLOW"`, `message: "Total site limits (<x>) exceeds cloud limit (<y>) for capacity: <capacity_name>"`
- **400**
    - `errorCode: "VALIDATION_ERROR"`, `message: "The following site IDs are suspended and cannot be updated: <siteId1>, <siteId2>, ...`

**Para resolver los errores de actualización 207:**

1. Revise la respuesta de error para identificar qué tipos de capacidad excedieron los límites.
2. Compruebe los límites de nivel de inquilino disponibles en TCM Capacidades antes de realizar llamadas a la API.
3. Asegúrese de que las asignaciones de sitios no superen los límites del inquilino.

**Para resolver los errores de actualización 400:**

- Asegúrese de que está actualizando las capacidades de un sitio activo.No se admiten actualizaciones de capacidad en un sitio con un estado suspendido.

### Demasiadas notificaciónes de correo electrónico

Recibirá muchas notificaciones por correo electrónico del tipo “Acción requerida: la capacidad de visualización al 150 % supera el límite para <nombre\_sitio>”.

Si un sitio supera su capacidad de visualización, se envían notificaciones por correo electrónico a medida que el uso supera los límites de umbral específicos.Estas notificaciones están limitadas a un correo electrónico por hora, por umbral alcanzado, por sitio.Si recibe estas notificaciones con demasiada frecuencia, considere reasignar la capacidad entre sitios o comprar Bloques de Viewer basados en la capacidad adicionales para admitir mejor el uso de sus visualizaciones.

Para reasignar la capacidad, consulte [Personalizar los límites del sitio](#custom).Para comprar bloques de Viewer basados en la capacidad, póngase en contacto con su administrador de cuentas de Tableau (si está disponible).