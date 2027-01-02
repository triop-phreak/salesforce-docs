---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27fefa7102a6a284e829e054426b0c592c656dafb1b67bbf5fd4429de376fcec
title: Creación de flujos de Tableau Prep
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_prep_flow_authoring.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_prep_flow_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1df9403db714166580c724c4a3727076c62cb5eb0c8638b79645fbfc4ca862af
description: Understand the Tableau Prep Flow Authoring process for web flow creation.
---
[Saltar al contenido principal](#main-content)

# Creación de flujos de Tableau Prep

El proceso de creación de flujos de Tableau Prep proporciona la experiencia interactiva de flujos de Prep en el navegador, que permite a los usuarios crear e interactuar con flujos en Tableau Server para limpiar y preparar datos. Para obtener más información, consulte [Crear flujos e interactuar con ellos en Internet](https://help.tableau.com/current/server-linux/es-es/web_author_flows.htm). Se añadió en la versión 2020.4.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Flow Authoring </p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso de Tableau Prep Flow Authoring se ve en la página Estado. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de Tableau Prep Flow Authoring se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>floweditor</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

La creación de flujos de Tableau Prep está habilitada de forma predeterminada. Utiliza estos componentes:

- **Servicio Minerva de Tableau Prep**: se utiliza en la creación de flujos de Tableau Prep para consultar fuentes de datos. De forma predeterminada, se habilita automáticamente en un nodo donde está habilitada la creación de flujos de Tableau Prep.
- **Motor de datos**: el motor de datos crea extracciones de datos y procesa consultas. De forma predeterminada, se habilita automáticamente en un nodo donde está habilitada la creación de flujos de Tableau Prep.
- **Puerta de enlace**: el proceso de la puerta de enlace gestiona todas las solicitudes de Tableau Server desde los navegadores, Tableau Desktop y otros clientes. De forma predeterminada, se habilita automáticamente en un nodo donde está habilitada la creación de flujos de Tableau Prep.

## Recomendaciones de rendimiento y escala

La creación de flujos de Tableau Prep puede consumir CPU y RAM. Se recomienda supervisar el servidor y ajustar la implementación según sea necesario aislando la creación de flujos a un nodo independiente o agregando recursos de servidor.

### Aislar la creación de flujos en un nodo independiente

La ejecución de la creación de flujos de Tableau Prep en un nodo independiente aislará los flujos de trabajo de creación de flujos de otras cargas de trabajo de Tableau. Si tiene un servidor ocupado con muchas actualizaciones de extracciones y una gran cantidad de trabajos de edición y visualización de vistas y no desea causar interrupciones en esta carga de trabajo, se recomienda aislar la creación de flujos de Prep en su propio nodo de servidor. Esto significa que toda la edición de flujos se dirige a un nodo dedicado. Para obtener más información, consulte [Configurar nodos](https://help.tableau.com/current/server-linux/es-es/config_nodes.htm).

**Nota:** La creación web de Prep utiliza servicios compartidos como el servidor de aplicaciones (VizPortal), el repositorio de PostgreSQL, el servidor de caché y Hyper. Si esos servicios ya están al máximo de su capacidad, es posible que también necesiten recursos adicionales debido a la carga adicional de la creación web de Prep. Para que la Creación web de Prep funcione, el servidor de caché debe estar ejecutándose en el nodo con el número más bajo donde esté configurado. Por ejemplo, si el servidor de caché está configurado en los nodos 2, 3 y 4, pero no funciona en el nodo 2, Creación web de Prep no funcionará. Para obtener más información, consulte [El servidor de caché no se ejecuta en el nodo con el número más bajo](https://help.salesforce.com/s/articleView?id=003962421&type=1) en la base de conocimientos.

Si está ejecutando Tableau Server en un clúster de varios nodos, puede dedicar uno o más nodos para ejecutar el procesador en segundo plano. Al usar el procesador en segundo plano, puede aislar todas las cargas de trabajo en segundo plano, como Tableau Prep Conductor, de todas las cargas de trabajo interactivas, como la creación de flujos de Prep y VizQL Server. Para obtener más información, consulte [Proceso del procesador en segundo plano de Tableau Server](https://help.tableau.com/current/server-linux/es-es/server_process_backgrounder.htm) y [Gestión de la carga de trabajo mediante roles de nodo](https://help.tableau.com/current/server-linux/es-es/server_node_roles.htm).

Para las implementaciones básicas y basadas en el usuario, se recomienda encarecidamente que al menos un nodo se dedique a los flujos para obtener el mejor rendimiento. Si bien puede ejecutar flujos en cualquier núcleo Server con licencia, las compras de núcleos de recursos adicionales solo deben ejecutar Tableau Prep Conductor y no extraer actualizaciones ni procesos VizQL.

### Añadir recursos

A medida que se necesiten más recursos, puede agregar más nodos al entorno de su servidor. Al planificar los nodos, varios factores pueden influir en su decisión sobre la cantidad de hardware adicional que necesita asignar.

 Las principales cosas que debe tener en cuenta al planificar los nodos son:

- El número de usuarios simultáneos o sesiones simultáneas que espera durante las horas punta. El número de sesiones simultáneas por usuario se puede establecer mediante la opción TSM `maestro.sessionmanagement.maxConcurrentSessionPerUser`. Para obtener más información, consulte [Opciones de tsm configuration set](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm).
- El número de nodos de entrada de datos que tienen los flujos en promedio y la cantidad de datos que tienen. El límite máximo de muestreo de filas que se puede establecer mediante la opción TSM `maestro.app_settings.sampling_max_row_limit`. Para obtener más información, consulte [Opciones de tsm configuration set](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm).
- La complejidad de los flujos que se están creando y el número de nodos. Los tipos de nodos como las uniones de filas y columnas, las agregaciones y las tablas dinámicas requerirán, en general, más recursos.

### Licencia de ofertas adicionales

Se requieren licencias para Data Management y Advanced Management para configurar los nodos.

<table style="width: 100%;"><colgroup><col style="width: 206px;"><col></colgroup><thead><tr><th>OFERTA</th><th>Permite:</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.DM_sku variable">Data Management</span></td><td><p>Configure un nodo para ejecutar solo flujos o configure un nodo para ejecutar todos los trabajos excepto los flujos. Tableau Prep Conductor debe ejecutarse en el nodo.</p><p>La licencia de <span class="mc-variable Variables.DM_sku variable">Data Management</span> incluye Tableau Prep Conductor, que le permite programar y realizar un seguimiento de los flujos. La licencia es para una única implementación de Tableau Server, que puede basarse en roles o en núcleos.</p><p>Con una licencia de Creator, no se necesita <span class="mc-variable Variables.DM_sku variable">Data Management</span> para crear y editar flujos directamente en su servidor.</p></td></tr><tr><td><span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>Configure dónde se procesan los diferentes tipos de cargas de trabajo mediante reglas de nodo. Por ejemplo, puede ejecutar flujos en un nodo y suscripciones y alertas en otro nodo.</td></tr></tbody></table>

## Topología y configuración

Para que la creación de flujos de Tableau Prep tenga una amplia disponibilidad, configure dos instancias de este servicio en los nodos al habilitarlo.

A continuación se muestra un ejemplo de una configuración de dos nodos:

![Ejemplo de una configuración de dos nodos](/tableau/current/es-es/server-linux/es-es/Img/prep_flow_authoring_config2.png)

A continuación se muestra un ejemplo de una página de estado de una configuración de dos nodos:

![Ejemplo de estado de una configuración de dos nodos](/tableau/current/es-es/server-linux/es-es/Img/prep_flow_authoring_status2.png)

A continuación se muestra un ejemplo de una configuración de cuatro nodos:

![Ejemplo de una configuración de dos nodos](/tableau/current/es-es/server-linux/es-es/Img/prep_flow_authoring_config4.png)

A continuación se muestra un ejemplo de una página de estado de una configuración de cuatro nodos:

![Ejemplo de estado de una configuración de dos nodos](/tableau/current/es-es/server-linux/es-es/Img/prep_flow_authoring_status4.png)