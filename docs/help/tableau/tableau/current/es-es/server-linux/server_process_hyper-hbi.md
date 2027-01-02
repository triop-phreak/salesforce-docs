---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d94bbd0cb973aa493e6498690609e4b948dfc73703b80c4142dcd1342abf14b2
title: Hyper HBI Service
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_hyper-hbi.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_hyper-hbi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b074fc91c20716386bef0a4108a78c9431be37f75842b0b769e09c30d8e0adf
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Saltar al contenido principal](#main-content)

# Hyper HBI Service

El Hyper HBI Service admite consultas en lenguaje natural de WAII.Ejecuta un proceso Hyper dedicado que procesa el SQL generado por IA producido por el servicio Waii y llama a HBI (VizQL Data Service) a través de las UDF de Arrow Flight.Es independiente del proceso Hyper estándar que atiende consultas de extracción.

El Hyper HBI Service está disponible si tiene una licencia Server+ y la funcionalidad WAII está habilitada.No está disponible cuando el modo FIPS está habilitado, porque el servicio Waii no es compatible con FIPS.

**Importante:** Este servicio requiere una configuración específica de PostgreSQL (el repositorio) y no se puede instalar ni habilitar si falta.Para obtener más información, consulte [Acerca de Tableau Server y la extensión pgvector en PostgreSQL](https://help.tableau.com/current/server-linux/es-es/server_repository_pgvector.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> HyperHBI Service (<code>hyperhbi</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del  Hyper HBI Service se puede ver en la página de estado de TSM y desde la línea de comandos mediante el comando <code>tsm status -v</code>.Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  Tableau Statistical Service se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>hyperhbi</code>.Los archivos de registro tienen el prefijo hyperhbi_0.Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

## Impacto si el Hyper HBI Service falla

Si falla el Hyper HBI Service, el administrador de servicios de TSM lo reinicia automáticamente después de 300 segundos.Mientras Hyper HBI esté inactivo, no se pueden ejecutar consultas WAII.Las consultas estándar de Hyper y de extracción no se ven afectadas porque utilizan un proceso independiente.

## Topología y configuración

- De forma predeterminada, Hyper HBI se instala en el nodo inicial.
- Hyper HBI se limita a una sola instancia en una instalación Tableau Server y no se puede configurar con alta disponibilidad en este momento.
- Le recomendamos que ejecute el WAII Service y VizQL Data Service en el mismo nodo que Hyper HBI, de modo que coincida con la topología predeterminada de un solo nodo.
- Ninguna restricción de topología impide que cualquier servicio comparta un nodo con Hyper HBI.
- Hyper HBI se empareja de uno a uno con el WAII Service, y TSM permite como máximo una instancia.Cuando la funcionalidad WAII está habilitada (de forma predeterminada) y el servidor tiene una licencia Server+, TSM requiere una instancia.La licencia lo añade automáticamente a la topología.Cuando se añade una instancia de Hyper HBI, debe aplicar el cambio de configuración, lo que reinicia el servidor e inicia el servicio Hyper HBI.Si dispone de licencia, puede mover Hyper HBI a un nodo diferente, pero no puede eliminarlo por completo de la instalación de su servidor.

## Alta disponibilidad

El Hyper HBI predeterminado es una sola instancia que se ejecuta en el nodo inicial.Hyper HBI está limitado a una sola instancia, por lo que no puede tener alta disponibilidad en este momento.

En clústeres de varios nodos, le recomendamos mover Hyper HBI, el WAII Service y HBI del nodo inicial a un nodo dedicado para aislar la carga de inteligencia artificial.

Solo se ejecuta un proceso Hyper HBI, por lo que su fallo detiene la ejecución de consultas WAII hasta que se reinicie.Las solicitudes no se redirigen a otra instancia.Otras funciones del servidor no se ven afectadas.

## Recomendaciones de rendimiento y escala

Hyper HBI puede hacer un uso intensivo de la CPU y la RAM.Se recomienda supervisar Tableau Server y ajustar la implementación según sea necesario aislando Hyper HBI en un nodo independiente o agregando recursos de servidor.

Como está limitado a una sola instancia de Hyper HBI, no puede añadir instancias adicionales para escalar entre nodos.