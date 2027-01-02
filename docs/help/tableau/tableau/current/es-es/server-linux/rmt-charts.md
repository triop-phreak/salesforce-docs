---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a33031add0b9d452f75353ffe9ca0d7ee6bb19639bae1c4b2b302969c78bcd2
title: Supervisar el rendimiento de Tableau Server con Resource Monitoring Tool de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-charts.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fbaba328584601c5db5b55cb64c4d0760905374fe742239e42d61c9d843ae98
description: Monitor Tableau Server performance using prebuilt and custom RMT charts.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Supervisar el rendimiento de Tableau Server con Resource Monitoring Tool de Tableau

Resource Monitoring Tool de Tableau facilita la detección y resolución de problemas de rendimiento y estado en los entornos de Tableau Server. Una instancia de Resource Monitoring Tool puede proporcionar una única interfaz unificada para que los administradores supervisen varias situaciones de Tableau Server.

Resource Monitoring Tool consta de dos componentes:

- Agente, que recopila el uso de recursos y el registro del rendimiento de las interacciones en Tableau Server.
- Servidor RMT, que agrega y muestra estos datos de rendimiento en forma de gráficos en una interfaz web.

Es posible que Resource Monitoring Tool no pueda proporcionar información para los procesos de Tableau Server que son externos:

- Repositorio externo: el estado del proceso no se monitorea y no se incluye en los gráficos
- Almacén de archivos externo: el estado del proceso no se supervisa y la información del tamaño del archivo de extracción no se rastrea. El error de extracción y el tiempo que se tardó en completarse aún están disponibles.
- Puerta de enlace externa: el estado del proceso no se monitorea y no se incluye en los gráficos.

## Gráficos prediseñados

La interfaz web del servidor RMT tiene dashboards y gráficos integrados que se pueden utilizar para identificar problemas de cuellos de botella y de rendimiento. Estos gráficos y métricas integrados se pueden encontrar en las páginas **Rendimiento**, **Actividad** y **Contenido.** También puede configurar alertas (llamadas **incidencias**) para informar de valores atípicos o comportamientos inusuales según los umbrales que configure.

Aquí hay una lista completa de las capacidades que Resource Monitoring Tool ofrece para ayudar a supervisar Tableau Server:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Funcionalidad</th><th>Componente</th><th>Dónde encontrarlo en el servidor&nbsp;RMT</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/es-es/rmt-incidents-index-incidents.htm">Configurar incidencias/alertas</a></td><td><ul><li>Recursos de hardware a nivel de proceso y nodo de Tableau Server.</li><li>Ver tiempos de carga.</li><li>Tiempos de consulta.</li><li>Eventos de inactividad de nodo de Tableau Server.</li></ul></td><td><p><b>Administrador</b> &gt; <b>Entornos</b> &gt; <b>Editar entorno</b> &gt; Pestañas <b>Incidencias</b> o <b>Notificaciones.</b></p><ul><li><p>Utilice la <b>pestaña Incidencias</b> para configurar los umbrales.</p></li><li>Utilice la <b>pestaña Notificaciones</b> para configurar cuándo y cómo desea recibir notificaciones.</li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/es-es/rmt-performance-charts.htm">Recursos de hardware</a></td><td><ul><li>CPU</li><li>Memoria</li><li>Disco</li><li>Red</li></ul></td><td><p>Para una vista de alto nivel, vaya a <b>Rendimiento</b> &gt; <b>Seleccionar entorno</b> &gt; <b>Entorno</b></p><p>Para obtener una vista más detallada, vaya a <b>Rendimiento</b> &gt; <b>Seleccionar entorno</b> &gt; <b>Servidores</b></p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/es-es/rmt-performance-charts.htm">Uso de Tableau Server</a></td><td><ul><li>Usuarios simultáneos</li><li>Tiempos de carga de vista agregados en todo el servidor</li><li>Tareas de fondo<ul><li>Duración, estado y errores detallados de las tareas fallidas.</li><li>Fragmentos de registro para tareas fallidas.</li></ul></li><li>Detalles de consulta<ul><li>Duración, estado y texto de consulta para consultas costosas o de larga duración.</li></ul></li><li>Información de registro para:<ul><li>Tiempos de carga de vistas individuales.</li><li>Información de sesiones VizQL.</li><li>Duración de los eventos durante las cargas de vistas.</li><li>Texto de la consulta, tiempo de carga y número de filas devueltas</li><li>Tareas en segundo plano y tiempos de ejecución.</li></ul></li></ul></td><td><p>La mayor parte de esta información se encuentra en la pestaña <b>Entorno</b> del dashboard Rendimiento.</p><p><b>Rendimiento</b> &gt; <b>Seleccionar entorno</b> &gt; <b>Entorno</b></p><p>Para ver los detalles de la consulta, vaya a <b>Actividad</b> &gt; <b>Consultas de datos</b> y seleccione una consulta para obtener más detalles.</p><p>Para ver la información del registro, vaya a <b>Actividad</b> &gt; y seleccione una de la lista para ver más detalles.</p></td></tr></tbody></table>

## Gráficos personalizados

También puede descargar los datos que se utilizan para crear los gráficos predefinidos y explorarlos más a fondo en Tableau. Para obtener más información, consulte [Explorar la supervisión de datos utilizando archivos de origen de datos de Tableau](https://help.tableau.com/current/server-linux/es-es/rmt-tds-files.htm).

## ¿Quién puede hacer esto?

Cualquier usuario de Resource Monitoring Tool puede ver los gráficos.

## Otros artículos de esta sección