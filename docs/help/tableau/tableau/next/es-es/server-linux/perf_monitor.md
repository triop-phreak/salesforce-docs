---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ae44fd90126360b06662408937c0487195c8d33f7ca4de028a9ea20c902f589
title: Información general de supervisión del rendimiento
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/perf_monitor.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c81c998ef52f4112d3828e399cf5db39a69175e1a7b672439849564c641fe90
description: Overview of monitoring Tableau Server performance and resource usage.
---
[Saltar al contenido principal](#main-content)

# Información general de supervisión del rendimiento

Cuando supervisa un servidor, en realidad recopila y analiza datos que indican si el servidor funciona bien o si está detectando problemas. Por ejemplo, si observa que el servidor usa el 100 % de la capacidad de procesamiento durante períodos prolongados, sabe que hay un problema.

Los datos que debe recopilar y analizar se pueden desglosar en las siguientes categorías generales:

- Datos de uso de recursos: cómo usa Tableau Server los recursos de hardware como espacio en disco, memoria y procesadores.
- Datos de sesiones y de tiempos de carga: cómo interactúan con Tableau Server los usuarios, cuánto tardan en cargarse las vistas y cuántos usuarios simultáneos hay.
- Datos de tareas de fondo: cómo ejecuta Tableau Server las tareas que no están directamente vinculadas con una acción de usuario. Por ejemplo, entre las tareas de fondo se incluyen las tareas de actualización de extractos, tareas de suscripción, etc.

Algunos de estos datos, incluidos los datos de tiempo de carga y los datos de actualización de extractos, ya están disponibles en las vistas administrativas predefinidas de Tableau Server. Sin embargo, para recopilar los datos de uso de recursos, debe utilizar herramientas de supervisión del rendimiento externas. Para recopilar datos adicionales de tiempo de carga y de tareas de fondo, puede conectarse al repositorio de Tableau Server.

Para obtener más información sobre las vistas administrativas integradas, consulte [Vistas administrativas](https://help.tableau.com/v0.0/server-linux/es-es/adminview.htm) .

**Nota:** Debe tener Tableau Desktop para poder utilizar el libro de trabajo de muestra y publicar las vistas en Tableau Server.

## Otros artículos de esta sección