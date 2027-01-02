---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc9cea98480724da6f6353e508426b4d94b6bedee62274b0f38e48aca4fde14f
title: Tableau Prep Conductor
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_prep_conductor.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_prep_conductor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 361ae4e1a6223977b80cfab5ee2abf52a528e714280de5855a1782a7902331da
description: Understand the Tableau Prep Conductor process that runs flows.
---
[Saltar al contenido principal](#main-content)

# Tableau Prep Conductor

El proceso de Tableau Prep Conductor ejecuta flujos y procesa flujos para ingestarlos usando Data Catalog. Aprovecha la funcionalidad de programación y seguimiento de Tableau Server para permitirle automatizar la ejecución de los flujos para actualizar el resultado. A partir de 2020.4, Data Management solo es necesario para programar flujos que se ejecuten en Tableau Server. Para obtener más información, consulte [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/es-es/prep_publishserver_overview.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Conductor</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso de Tableau Prep Conductor se ve en la página Estado. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de Tableau Prep Conductor se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>flowprocessor</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

Tableau Prep Conductor utiliza los siguientes componentes para ejecutar flujos:

- **Procesador en segundo plano:** Tableau Prep Conductor usa el proceso Procesador en segundo plano para ejecutar flujos. Procesador en segundo es un subproceso único, por lo que cada instancia del proceso Procesador en segundo en un nodo puede ejecutar un flujo cada vez. Al agregar más procesadores en segundo plano a un nodo, puede aumentar el número de flujos que se pueden ejecutar en paralelo en ese nodo. Los procesos Procesador en segundo pueden ser hasta la mitad del número de núcleos físicos de ese nodo.
- **Conectores:** Prep Conductor usa los conectores de datos de Tableau compatibles para conectarse a los datos. Para obtener una lista de conectores compatibles, consulte [Conectores compatibles](https://www.tableau.com/es-es/products/techspecs).
- **Motor de datos:** cualquier cambio en los datos o pasos de transformación del flujo que no se puedan insertar en la fuente de datos subyacente se procesa mediante el proceso Motor de datos. Por ejemplo, SQL Server no admite de forma nativa expresiones regulares. Al conectarse a SQL Server, Tableau Prep permite escribir cálculos de expresiones regulares. Prep Preparar Conductor utiliza el motor de datos para cargar temporalmente los datos y luego realizar la expresión regular.

## Recomendaciones de rendimiento y escala

- **Aislar flujos en un nodo independiente:** la ejecución de Tableau Prep Conductor en un nodo independiente aísla los flujos de trabajo de otras cargas de trabajo de Tableau. Esto es muy recomendable, ya que los flujos de preparación hacen un flujo intensivo de la CPU y la RAM.
- **Administrar programas de flujo:** puede controlar la ejecución del flujo mediante la creación de programas de flujos. Estos programas permiten determinar cuándo se ejecutan los flujos, la frecuencia con la que se ejecutan, la prioridad de ese programa y si se deben ejecutar los elementos en serie o en paralelo.
- **Agregar recursos:** cuando se escala el entorno de Tableau Prep Conductor, se recomienda escalar hasta un cuadro de 8 núcleos físicos por nodo que ejecute hasta 4 procesadores en segundo plano en cada uno de ellos. A medida que se necesiten más recursos, se recomienda agregar más nodos al entorno de servidor.

Puede supervisar la actividad y el rendimiento de los flujos con las vistas administrativas. Para obtener más información, consulte [Supervisar el estado y el rendimiento de flujos](https://help.tableau.com/current/server-linux/es-es/prep_conductor_monitor_flow.htm).

## Topología y configuración

De forma predeterminada, Tableau Prep Conductor se habilita automáticamente en un nodo donde está habilitado un procesador en segundo plano. Si la función de nodo está configurada para excluir flujos, Tableau Prep Conductor no se instala en ese nodo. Para obtener más información, consulte [Gestión de la carga de trabajo mediante roles de nodo](https://help.tableau.com/current/server-linux/es-es/server_node_roles.htm).

Se recomienda habilitar Tableau Prep Conductor en un nodo dedicado para ejecutar flujos. Para obtener más información, consulte los siguientes temas:

- Para nuevas instalaciones de Tableau Server, consulte [Paso 1 (nueva instalación): instalar Tableau Server con Tableau Prep Conductor](https://help.tableau.com/current/server-linux/es-es/prep_conductor_new_install.htm).
- Para habilitar Tableau Prep Conductor en una instalación existente de Tableau Server, consulte [Paso 1 (instalación existente): habilitar Tableau Prep Conductor](https://help.tableau.com/current/server-linux/es-es/prep_conductor_add_to_existing_install.htm).