---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7afe7e050f0d86c49a9844d6f3ba497dd6c4dc6fd0a899d35c87dbaed5cc7b69
title: Páginas de actividad de Resource Monitoring Tool de Tableau
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/rmt-activity-charts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/rmt-activity-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2ae816b29d40cf21a707ddfe4a0d5016915467600a952d0620d4beb7139575a
description: Understand the Resource Monitoring Tool activity pages and performance metrics.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Páginas de actividad de Resource Monitoring Tool de Tableau

Resource Monitoring Tool de Tableau incluye dashboards que ayudan a supervisar y analizar diversas métricas de rendimiento, como el uso de recursos de hardware, la actividad del usuario y el estado de los procesos de Tableau Server. Pueden ser útiles para identificar cuellos de botella en el rendimiento y el estado general de Tableau Server.

Este tema describe la información de la página **Actividad.** La página de actividad proporciona el siguiente nivel de detalle de lo que se ve en los gráficos de la página **Rendimiento.** Las selecciones de filtro en cualquiera de estos dashboards se transfieren al otro para que pueda ver la información correspondiente mientras intenta identificar cualquier problema de rendimiento.

La página de actividad incluye información detallada sobre lo siguiente:

- Sesiones VizQL
- Tareas en segundo plano
- Consultas de datos
- Cargas de vistas
- Vistas más lentas

![Pestaña de actividad de Tableau Resource Monitoring Tool.](/tableau/next/es-es/server-linux/es-es/Img/rmt-activity-tabs.png)

## Sesiones VizQL

Muestra una lista de todas las sesiones VizQL en el intervalo de tiempo seleccionado. Una sesión VizQL es un conjunto de interacciones que tiene un usuario con un libro de trabajo en Tableau Server.

Haga clic en un ID de sesión para ver un gráfico de resumen y más detalles, como las solicitudes realizadas durante la sesión, la duración de la solicitud y las sesiones del libro de trabajo relacionadas. También puede ver las consultas de datos relacionados, los incidentes de los que se ha informado y la actividad del entorno filtrada al mismo período de tiempo que el período de tiempo de la sesión de VizQL.

## Tareas en segundo plano

Muestra una lista de todas las tareas en segundo plano en el intervalo de tiempo seleccionado.

Haga clic en la hora de inicio de la tarea para ver más detalles sobre la tarea en segundo plano, incluido un resumen que muestra una comparación del tiempo que tomó completar la tarea con la duración promedio del tiempo que se tomó para completar tareas similares. También puede ver cualquier incidente relacionado del que se haya informado y la actividad general del entorno durante el tiempo que se ejecutó esta tarea.

Haga clic en el nombre del sitio para ver más información sobre el sitio, incluida la cantidad de libros de trabajo, vistas y sesiones de VizQL para cada proyecto.

## Consultas de datos

Muestra una lista de todas las consultas de datos durante el intervalo de tiempo seleccionado.

Haga clic en una consulta para ver los detalles del rendimiento de la consulta, el texto completo de la consulta y los detalles de la conexión.

## Cargas de vistas

Muestra la lista de vistas representadas en el intervalo de tiempo seleccionado.

El **filtro Categoría de gravedad del tiempo de carga** permite filtrar las vistas que tardan mucho más en cargarse de lo que normalmente se espera. Esto usa el mismo concepto de línea de base y comparaciones que se usan en el gráfico de **solicitudes de carga de vista lenta.** La línea de base se establece calculando el valor medio de las primeras 10 veces que se representa un libro de trabajo específico. Una vez que se establece la línea de base, cada vez que ese mismo libro se procesa en el futuro, el tiempo que tarda un libro en cargarse se compara con su línea de base.

Las categorías para la gravedad del tiempo de carga son las siguientes:

- **Normal:** <=línea de base x2
- **Largo:** >=línea de base x2
- **Muy largo:** >=línea de base x4
- **Fallido:** no se ha podido cargar o da error
- **Procesando:** el cálculo de la línea de base está en proceso y aún no se ha establecido.

## Vistas lentas

Muestra la lista de todas las vistas que han tardado más tiempo en orden descendente. Esta lista se basa en el tiempo de duración de carga promedio en lugar de una comparación con una línea de base. Puede limitar esta lista filtrando por duración, editor, sitio o una vista específica.

- Haga clic en la vista para ver más detalles sobre los tiempos de carga. También puede ver cualquier incidente relacionado del que se haya informado y la actividad general del entorno durante el tiempo que se ejecutó esta tarea.
- Haga clic en el libro de trabajo para ver más detalles sobre un libro de trabajo específico.

## ¿Quién puede hacer esto?

Cualquier usuario de Resource Monitoring Tool puede ver los gráficos.

## Temas relacionados

- [Supervisar el rendimiento de Tableau Server con Resource Monitoring Tool de Tableau](https://help.tableau.com/v0.0/server-linux/es-es/rmt-charts.htm)
- [Gráficos de rendimiento de Resource Monitoring Tool de Tableau](https://help.tableau.com/v0.0/server-linux/es-es/rmt-performance-charts.htm)
- [Páginas de contenido de Resource Monitoring Tool de Tableau](https://help.tableau.com/v0.0/server-linux/es-es/rmt-content-pages.htm)