---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8dcbcf7830d01f6f17c2f035039a0cb147f5c02055babb30ce13037ab74df45
title: "Resource Monitoring Tool de Tableau: incidencias"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-incidents-index-incidents.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-incidents-index-incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3011d8d58839712322ac7e8c501edc9549f74ed9dfec1938491ac5541bd938ff
description: Understand system-defined and configurable incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Resource Monitoring Tool de Tableau: incidencias

Las incidencias se notifican por eventos que son inusuales y pueden requerir atención humana. Las incidencias se pueden configurar para una variedad de eventos a nivel global o se pueden personalizar para cada entorno.

Para ver las incidencias actuales notificadas para un entorno, después de seleccionar un entorno, en el menú Incidencias, seleccione Todas las incidencias para ver una lista de todas las incidencias registradas y notificadas.

También puede recibir una notificación por correo electrónico o Slack, según su configuración de notificaciones. Para obtener más información sobre cómo funcionan las notificaciones, consulte [Notificaciones](https://help.tableau.com/current/server-linux/es-es/rmt-config-configGui.htm#notifications).

En general, puede clasificar las incidencias en dos tipos:

1. Incidencias que se establecen de forma predeterminada y no se pueden cambiar. Nos referiremos a estas como "**incidencias definidas por el sistema**".
2. Incidencias que puede configurar el usuario: Nos referiremos a estas como "**incidencias configurables**".

Todas las incidencias tienen un nivel de gravedad de incidencia. El nivel de gravedad es algo que se define de forma específica. Para incidencias definidas por el sistema, Resource Monitoring Tool establece los niveles de gravedad y, para las incidencias configurables, usted establece el nivel de gravedad según lo que sea adecuado para su entorno.

Aquí está la lista de niveles de gravedad:

| Nivel de gravedad | Clave | Descripción |
| --- | --- | --- |
| Información | `information` | Cuando desee ser informado de una incidencia que no produzca una interrupción del servicio. |
| Advertencia | `warning` | Incidencias que provocan posibles interrupciones del servicio. |
| Crítico | `critical` | Incidencias que causan una interrupción importante del servicio o que el servicio se interrumpe por completo. |

## Incidencias definidas por el sistema

La siguiente es una lista de incidencias del sistema que están configuradas de forma predeterminada y no se pueden cambiar.

<table class="simple-table"><thead><tr class="header"><th style="text-align: left;">Incidente</th><th style="text-align: left;">Nivel de incidente</th><th style="text-align: left;">Descripción</th></tr></thead><tbody><tr class="odd"><td style="text-align: left;">Agente caído</td><td style="text-align: left;"><p><code>warning</code></p></td><td style="text-align: left;">Un incidente se registra y notifica cuando uno o más agentes están caídos y el servidor de RMT no puede comunicarse con ellos.</td></tr><tr class="odd"><td style="text-align: left;">Agentes sin licencia</td><td style="text-align: left;"><code>critical</code></td><td style="text-align: left;"><p>Esto puede suceder si Tableau Server no tiene la licencia adecuada para utilizar Resource Monitoring Tool de Tableau o debido a problemas de conexión. Para obtener más información sobre las posibles causas, consulte <a href="https://help.tableau.com/current/server-linux/es-es/rmt-incidents-agents-unlicensed.htm" class="xref">Incidentes con agentes</a>.</p></td></tr><tr class="even"><td style="text-align: left;">Entorno caído</td><td style="text-align: left;"><code>critical</code></td><td style="text-align: left;">Un incidente se registra y notifica cuando Tableau Server no tiene conexión.</td></tr></tbody></table>

## Incidencias configurables

Estas incidencias se pueden configurar según las características de su entorno y las prioridades de la organización. Estos son los eventos para los que puede configurar los niveles de gravedad o los umbrales. Los enlaces proporcionan más detalles sobre lo que puede configurar para cada uno de los eventos.

- [Incidencias de fallo de extracción](https://help.tableau.com/current/server-linux/es-es/rmt-incidents-extract-failure.htm)
- [Incidencias de hardware](https://help.tableau.com/current/server-linux/es-es/rmt-incidents-hardware.htm): incluyen el uso de la CPU, uso de la memoria, disponibilidad de la memoria, espacio en el disco y longitud de la cola del disco.
- [Incidencias de puesta en cola de Hyper](https://help.tableau.com/current/server-linux/es-es/rmt-incidents-hyper-spooling.htm)
- [Incidencias de consulta lenta](https://help.tableau.com/current/server-linux/es-es/rmt-incidents-slow-query.htm)
- [Incidencias de vista lenta](https://help.tableau.com/current/server-linux/es-es/rmt-incidents-slow-view.htm)

Para configurar incidencias a nivel global:

1. En el menú Admin, seleccione Configuración global.
2. En la pestaña Incidencias, configure el umbral y los niveles de gravedad de las incidencias.

Las configuraciones globales se aplican a los entornos existentes o a los nuevos entornos creados, a menos que el entorno utilice umbrales personalizados.

## Otros artículos de esta sección