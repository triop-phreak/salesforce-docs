---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3df5dc38877ef252c6f256a20d5cc603b339ad9b5d5f233112201a1def3e29e
title: Time Series Service
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_timeseries.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_timeseries.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24c0c91f17c40a8cd5fc018b5380ed28e0b396f17afa7135cda744efcd16b74b
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[Saltar al contenido principal](#main-content)

# Time Series Service

**Versión:** se ha añadido en la versión 2026.3.0.

El Time Series Service es compatible con la información de Tableau sobre Tableau Server.Genera información consultando datos a través de VizQL Data Service (Headless BI).En Tableau Server, lo usa la capacidad de información de Tableau Agent para dashboards.Funciona junto con Insights Service, que debe ejecutarse en el mismo nodo.

El Time Series Service está disponible si tiene una licencia de Server+.También se debe implementar VizQL Data Service.

## Configuración del servidor

El Time Series Service se instala automáticamente en el nodo inicial.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Time Series Service (<code>timeseriesservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado de  Time Series Service se puede ver en la página de estado y se puede acceder usando la interfaz de línea de comandos de TSM para visualizarlo.Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por  Time Series Service se encuentran en <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>timeseriesservice</code>.Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.El archivo de registro se llama timeseriesservice_&lt;nodeid&gt;.log y rota a 100 MB, manteniendo 5 copias de seguridad</td></tr></tbody></table>

## ¿Qué sucede si falla el Time Series Service?

Si el servicio se detiene inesperadamente, Tableau Server lo reinicia automáticamente.Si falla más de tres veces en 60 segundos, se deshabilita y no se vuelve a reiniciar automáticamente.Un proceso que sigue ejecutándose pero ha dejado de responder no se reinicia automáticamente.Mientras el servicio esté inactivo, solo Insights no estará disponible; el resto de Tableau Server seguirá funcionando, aunque `tsm status` mostrará que el Time Series Service no se está ejecutando.Las solicitudes que estaban en curso cuando falló devuelven un error y no se reintentan.

## Topología y configuración

El Time Series Service tiene los siguientes requisitos de topología:

- Requerido en el mismo nodo: cada nodo que ejecute Insights Service también debe ejecutar Insights service (insightsservice) y VizQL Data Service (vizqldataservice).A su vez, VizQL Data Service requiere el VizData Service (vizdataservice) en ese nodo.TSM aplica esto cuando cambia la topología y añade automáticamente un servicio requerido que falte.

- Colocación recomendada: ningún servicio adicional aparte de los requeridos anteriormente.
- No debe compartir un nodo con: sin restricciones.
- Número de instancias: de forma predeterminada, se ejecuta una instancia en el nodo inicial (al actualizar, se añade al primer nodo que ejecuta VizQL Data Service).El servicio es opcional y admite varias instancias; se aplica el límite estándar de ocho instancias de un proceso por nodo.

## Alta disponibilidad

El Time Series Service predeterminado es una única instancia que se ejecuta en el nodo inicial.Para que el Time Series Service tenga alta disponibilidad, configure una instancia en cada uno de al menos dos nodos.Cada uno de esos nodos también debe ejecutar Insights Service, VizQL Data Service y el VizData Service.

Se recomienda agregar instancias en nodos adicionales en lugar de ejecutar varias instancias en un nodo.

Si se ejecutan varios procesos de Time Series Service, el fallo de un solo proceso no afecta a las demás instancias y las nuevas solicitudes se pueden enrutar a las instancias restantes en buen estado.Las solicitudes que estaban en curso en la instancia fallida devuelven un error y no se vuelven a intentar.

## Recomendaciones de rendimiento y escala

El Time Series Service es ligero y no tiene opciones de ajuste para administradores. El factor limitante es la CPU de VizQL Server, no el servicio de series de tiempo.Si Insights funciona con lentitud, supervise y escale la capacidad de VizQL Server y VizQL Data Service antes de añadir instancias de Time Series Service.