---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc45e6b9af61c3565542752fd7c88682c58bdd29719f50cfb6b6c783f7ab9a1a
title: Servicio de métricas de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_metrics.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d0fd5545c2d08c053f7c4107d552aff1d07d1f271c35d2902b2480264797b17
description: Understand the retired Tableau Server Metrics Service.
---
[Saltar al contenido principal](#main-content)

# Servicio de métricas de Tableau Server

**Retiro de la funcionalidad de métricas heredadas**

La funcionalidad Métricas heredada de Tableau se retiró de Tableau Cloud en febrero de 2024 y de Tableau Server en la versión 2024.2. En octubre de 2023, Tableau eliminó la capacidad de insertar métricas en Tableau Cloud y Tableau Server 2023.3 Con Tableau Pulse, hemos desarrollado una experiencia mejorada para realizar un seguimiento de las métricas y hacer preguntas sobre sus datos. Para obtener más información, consulte [Crear métricas con Tableau Pulse (en inglés)](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm) para conocer la nueva experiencia y [Crear y solucionar problemas de métricas (retirado)](https://help.tableau.com/current/online/es-es/metrics_create.htm) para la funcionalidad retirada.

El servicio de métricas es quien lee y escribe datos de métricas en Tableau Server. El servicio es necesario para que las métricas funcionen correctamente. Para que el servicio de métricas esté siempre disponible, configure uno o más procesos del servicio en varios nodos del clúster. Se recomienda configurar al menos una instancia en cada nodo que ejecute el servidor de aplicaciones (VizPortal).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Metrics Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del Metrics Service se puede ver en la página de estado de TSM y desde la línea de comandos mediante el comando <code>tsm status -v</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  Metrics Service se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>metrics</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

## Impacto si el servicio de métricas falla

El servicio de métricas es necesario para que las métricas funcionen correctamente en Tableau Server. Para minimizar los posibles problemas, instale varias instancias del servicio en la instalación del servidor. Si tiene una instancia de un solo nodo de Tableau Server, configure al menos dos instancias del servicio en el nodo. Si el servicio de métricas deja de funcionar, se producirá un error en las solicitudes de métricas que estén en proceso. Las solicitudes posteriores se enrutarán a una instancia en buen estado del servicio.

## Servicio de métricas en un clúster multinodo

El servicio de métricas es necesario para que las métricas funcionen correctamente en Tableau Server. Para minimizar los posibles problemas, instale varias instancias del servicio en la instalación del servidor. En instalaciones distribuidas, se recomienda configurar al menos una instancia del servicio de métricas en cada nodo que ejecute el Servidor de aplicaciones (VizPortal). Esto hace que el servicio sea redundante y consigue el mejor rendimiento posible.

## Archivos de registro para el servicio de métricas

El servicio de métricas crea dos conjuntos de archivos de registro:

- `control-metrics*.log`. Estos registros contendrán información sobre el servicio que se va a iniciar y habilitar.
- `metrics_*.log`. Cualquier error o problema se registra aquí.

Para obtener más información, consulte [Instantáneas de archivos de registro (Archivar registros)](https://help.tableau.com/current/server-linux/es-es/logs_archive.htm).