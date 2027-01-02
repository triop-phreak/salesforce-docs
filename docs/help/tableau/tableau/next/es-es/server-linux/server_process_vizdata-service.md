---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48de94dfe145b6f38e1ddc176e0c4a2603bf4fd7d0f7fbefbc9a00f2d413342b
title: Tableau Server VizData Service
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/server_process_vizdata-service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/server_process_vizdata-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a226ba727b0bc2125e1eee2dfd4ae45cb08456442507ab600b0dd939241b1b3
description: Understand the Tableau Server VizData Service for published data sources.
---
[Saltar al contenido principal](#main-content)

# Tableau Server VizData Service

El VizData Service (vizdataservice) es el nuevo servicio que maneja las conexiones a fuentes de datos publicadas en Tableau Server. Las consultas del libro de trabajo a las fuentes de datos publicadas en Tableau Server son procesadas por VizData Service. El servidor de datos gestiona las consultas de Prep Flow y Data Catalog.

Para garantizar una alta disponibilidad de VizData Service, configure uno o más procesos de VizData Service en varios nodos del clúster de Tableau Server.

**Nota:** A partir de 2024.2.3, se requiere al menos una instancia de VizData Service para una instalación de Tableau Server.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso de  VizData Service se ve en la página Estado. Para obtener más información, consulte <a href="https://help.tableau.com/v0.0/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  VizData Service se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdataservice</code>. Para obtener más información, consulte <a href="https://help.tableau.com/v0.0/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

¿Qué sucede cuando un VizData Service genera errores? Las solicitudes a las fuentes de datos publicadas que maneja esa instancia fallarán (no se podrá representar la vista del libro de trabajo), pero las solicitudes posteriores se enrutarán a otras instancias de VizData Service en ejecución. Si presuponemos que el nodo que contiene el VizData Service con errores todavía se está ejecutando, los procesos con errores deben reiniciarse automáticamente y Tableau Server se encargará de ello.

`control_vizdataservice_node*.log` contiene información sobre los servicios que se van a iniciar y habilitar.

El `vizdataservice_node*.log` contiene los errores o problemas encontrados.

El VizData Service reemplazará una parte del tráfico del cliente desde el servidor de datos al VizData Service cuando los clientes consulten y se conecten a las fuentes de datos publicadas en Tableau Server. Si el proceso de VizData Service falla, las consultas que se ejecutan a través del servicio VizData fallarán. Los libros de trabajo perderán la capacidad de consultar o conectarse a las fuentes de datos publicadas.

### Recomendaciones

Le recomendamos que configure una instancia de VizData Service en un nodo con las mismas instancias quel Servidor de datos y que tenga ambos servicios habilitados en un nodo para proporcionar y administrar conexiones para publicar fuentes de datos en Tableau Server para varios clientes.

Se recomienda configurar una instancia de VizData Service en cada uno de los nodos en los que implemente el Servidor de datos. Los servicios proporcionarán y administrarán conexiones a fuentes de datos publicadas en Tableau Server. Añadir instancias adicionales del VizData Service en otros nodos ofrece una duplicación de los procesos, con lo cual se reduce la posibilidad de tiempos de inactividad del libro de trabajo con los nodos de VizData Service.

Con el tiempo, VizData Service reemplazará al servidor de datos en términos de la conexión a la fuente de datos publicada en Tableau Server. Mientras tanto, seguirá coexistiendo con el servicio de servidor de datos para lograr compatibilidad con versiones anteriores.