---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3293662f34b90b859d7235ba3c29006b402df54cdcc2b456bce23c3763e72f26
title: Rendimiento de ejecuciones de flujo
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/adminview_performance_flows.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/adminview_performance_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c3b0909e3ca34f84b8ea3a5ba8bab81b31388573c4a456a5b3eeadd1ccc2437
description: Use the Performance of Flow Runs view to see run history and scheduling for all flows on a site.
---
[Saltar al contenido principal](#main-content)

# Rendimiento de ejecuciones de flujo

Utilice esta vista para ver el historial de rendimiento de todos los flujos de un sitio. Puede filtrar por Nombre de flujo, Nombre de paso de salida, Propietario de flujo, Tipo de ejecución (programada o ad hoc) y el momento en que se inició la ejecución del flujo. Para obtener información acerca de otras vistas administrativas disponibles para los flujos, consulte [Supervisar el estado y el rendimiento de flujos](https://help.tableau.com/v0.0/server/es-es/prep_conductor_monitor_flow.htm).

![Una vista administrativa que muestra el rendimiento del flujo a lo largo del tiempo. Cada punto del gráfico corresponde a una ejecución de flujo específica, mostrando el nombre del flujo, el paso de salida, el propietario del flujo, el tipo de ejecución y las horas de inicio y finalización.](/tableau/next/es-es/server/es-es/Img/prep_conductor_admin_views_flow_performance.png)

Estas son algunas preguntas que puede responder mediante esta vista:

- **¿Qué tareas de flujo están programadas actualmente?** – Para responder, utilice el filtro Hora de inicio y seleccione el intervalo de tiempo que desee examinar. Por ejemplo, para ver las tareas de flujo programadas en las próximas tres horas, seleccione **Horas** -> **Siguientes** -> e introduzca **3**.
- **¿Cuál es la duración de las tareas de flujo?** – Para responder, haga clic en una marca de la vista y verá los detalles, incluida la duración de la tarea.

**¿Cuántos flujos se han ejecutado ad hoc y cuántos fueron programados?** – Para responder, utilice el filtro **Tipo de ejecución** y seleccione **Ad hoc** o **Programada**.

**Nota:** No está operativo en esta versión, por lo que no filtrará realmente los datos.

Además de las preguntas descritas anteriormente, aquí se muestran algunos ejemplos de información que puede obtener:

- Los flujos que se ejecutan con mayor frecuencia tendrán la mayor cantidad de marcas.
- Para ver cuántos flujos se están ejecutando actualmente al mismo tiempo, mantenga el cursor sobre una marca que muestre “**En curso**” o “**Pendiente**” y seleccione “**Mantener solamente**” para filtrar todas las ejecuciones de flujo que se están ejecutando en ese momento.
- Para ver cuántos flujos se ejecutan al mismo tiempo durante un intervalo de tiempo específico, seleccione un intervalo para el filtro **Hora de inicio**. Por ejemplo, puede elegir “**Próximas tres horas**” para ver qué flujos se ejecutarán en las próximas tres horas.