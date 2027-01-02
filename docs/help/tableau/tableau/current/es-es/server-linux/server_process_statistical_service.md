---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4bed7e21b2071ea8e84c2c7a5dc1f9fc459b5d1b0dc5f8d3925cd302bba716d0
title: Servicio de estadísticas de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_statistical_service.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_statistical_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73cebd43cb1145e7c2bcdcb0371cfca1b1c50c7d358b687f6d10b07f189b69c0
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Saltar al contenido principal](#main-content)

# Servicio de estadísticas de Tableau

El servicio de estadísticas de Tableau administra el motor estadístico que hay detrás de las funciones de modelado predictivo y Explique los datos en Tableau Server . Este servicio está disponible desde Tableau Server 2022.1 hasta la versión 2023.1.x.

**Nota:** El servicio estadístico se retiró en la versión 2023.3.0 y ya no aparece en la página de estado ni en la salida del comando tsm status.

## Configuración del servidor

El Servicio de estadísticas de Tableau se instala automáticamente en cualquier nodo en el que esté instalado VizQL.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Statistical Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso  Tableau Statistical Service es visible en la página de estado y se puede acceder usando la interfaz de línea de comandos de TSM para visualizarlo. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  Tableau Statistical Service se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>statsservice</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

## Repercusión si se produce un error en el servicio de estadísticas de Tableau

Si el servicio de estadísticas de Tableau deja de funcionar, Explique los datos no estará disponible y las vistas que contienen cálculos con funciones predictivas MODEL\_PERCENTILE y MODEL\_QUANTILE no se procesarán.

## Rendimiento

Si aumenta el uso de funciones de Explique los datos o de modelado predictivo en Tableau Server, puede ser buena idea que instale instancias adicionales del servicio de estadísticas de Tableau en nodos que ejecutan VizQL. Para obtener más información sobre la configuración de la topología de un nodo Tableau Server, consulte [Configurar nodos](https://help.tableau.com/current/server-linux/es-es/config_nodes.htm) .

## Archivos de registro

El servicio de estadísticas crea dos conjuntos de archivos de registro:

- `control_statsservice*.log`: estos registros contendrán información sobre el servicio que se va a iniciar y habilitar.
- `stdout_statsservice_*.log`: Estos registros incluirán información sobre el estado y los errores.

Para obtener más información, consulte [Registros de Tableau Server y ubicación del archivo de registro](https://help.tableau.com/current/server-linux/es-es/logs_loc.htm).