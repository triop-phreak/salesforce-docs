---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f89c146a116bc27d386abc45a872a7326c882c33247bc000057742aa13d8a3e6
title: Información general de supervisión del rendimiento
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/perf_monitor.md
canonical_url: https://help.tableau.com/current/server/es-es/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5c40d93af9ef26ce13127f5890c6766cea8a05fdbc09606150143c9f8ed099b
description: Overview of monitoring Tableau Server performance and resource usage.
---
[Saltar al contenido principal](#main-content)

# Información general de supervisión del rendimiento

Cuando supervisa un servidor, en realidad recopila y analiza datos que indican si el servidor funciona bien o si está detectando problemas. Por ejemplo, si observa que el servidor usa el 100 % de la capacidad de procesamiento durante períodos prolongados, sabe que hay un problema.

Los datos que debe recopilar y analizar se pueden desglosar en las siguientes categorías generales:

- Datos de uso de recursos: cómo usa Tableau Server los recursos de hardware como espacio en disco, memoria y procesadores.
- Datos de sesiones y de tiempos de carga: cómo interactúan con Tableau Server los usuarios, cuánto tardan en cargarse las vistas y cuántos usuarios simultáneos hay.
- Datos de tareas de fondo: cómo ejecuta Tableau Server las tareas que no están directamente vinculadas con una acción de usuario. Por ejemplo, entre las tareas de fondo se incluyen las tareas de actualización de extractos, tareas de suscripción, etc.

Algunos de estos datos, incluidos los datos de tiempo de carga y los datos de actualización de extractos, ya están disponibles en las vistas administrativas predefinidas de Tableau Server. Sin embargo, para recopilar los datos de uso de recursos, debe utilizar una herramienta de supervisión del rendimiento externa (Para la finalidad de esta sección, usaremos el Monitor de rendimiento de Windows como ejemplo, ya que se incluye con Windows Server). Para recopilar datos adicionales de tiempo de carga y de tareas de fondo, puede conectarse al repositorio de Tableau Server.

Después de recopilar los datos de rendimiento que quiere analizar, puede usar el libro de trabajo de ejemplo que se incluye en esta sección como un punto de inicio para analizar los datos de rendimiento. Para que el análisis de los datos de rendimiento resulte más sencillo, puede publicar las vistas que cree en Tableau Server como vistas administrativas personalizadas.

Para obtener más información sobre las vistas administrativas integradas, consulte [Vistas administrativas](https://help.tableau.com/current/server/es-es/adminview.htm) .

Para obtener más información sobre las vistas administrativas personalizadas, consulte [Creación de vistas administrativas personalizadas](https://help.tableau.com/current/server/es-es/adminview_postgres.htm).

Para obtener más información sobre las herramientas de supervisión avanzada, consulte [Acerca de Resource Monitoring Tool de Tableau](https://help.tableau.com/current/server/es-es/rmt-intro.htm).

**Nota:** Debe tener Tableau Desktop para poder utilizar el libro de trabajo de muestra y publicar las vistas en Tableau Server.

## Otros artículos de esta sección