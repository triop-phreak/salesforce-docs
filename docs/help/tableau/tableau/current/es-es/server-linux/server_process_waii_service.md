---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 106cefcbf87e14a1e0534a46cf359d81aa7accf7b869e4ec911f7f1ae0617e18
title: Tableau Server WAII Service
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_waii_service.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_waii_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf95462fbc3b1fa25ae4311f493f53f2129b71d6110e123017f413f2ba1710f4
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Saltar al contenido principal](#main-content)

# Tableau Server WAII Service

El WAII Service se instala a partir de Tableau Server 2026.3.0 y admite la funcionalidad Análisis conversacional para usuarios corporativos.

El WAII Service está disponible si tiene una licencia de Server+.

**Importante:** Este servicio requiere una configuración específica de PostgreSQL (el repositorio) y no se puede instalar ni habilitar si falta.Para obtener más información, consulte [Acerca de Tableau Server y la extensión pgvector en PostgreSQL](https://help.tableau.com/current/server-linux/es-es/server_repository_pgvector.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Server WAII Service (<code>waiiservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del  Tableau Server WAII Service se puede ver en la página de estado de TSM y desde la línea de comandos mediante el comando <code>tsm status -v</code>.Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  Tableau Statistical Service se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>waiiservice</code>.Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

## Impacto si el WAII Service falla

Si el WAII Service deja de funcionar, Tableau Agent para dashboards mostrará errores y no estará disponible.

## Topología y configuración

De forma predeterminada, el WAII Service se instala en el nodo inicial, junto con el servicio [Hyper HBI Service](https://help.tableau.com/current/server-linux/es-es/server_process_hyper-hbi.htm).Le recomendamos que mueva estos servicios a un nodo diferente (uno que no aloje el servicio de administración de Tableau) y que ambos estén ubicados en el mismo nodo.

Está limitado a una sola instancia del WAII Service.Para obtener más información sobre la configuración de la topología de un nodo Tableau Server, consulte [Configurar nodos](https://help.tableau.com/current/server-linux/es-es/config_nodes.htm) .

## Recomendaciones de rendimiento y escala

El WAII Service puede hacer un uso intensivo de la CPU y la RAM.Recomendamos supervisar Tableau Server y ajustar su implementación según sea necesario aislando los servicios WAII y HyperHBI en un nodo independiente o agregando recursos de servidor.Se recomienda un nodo con 64 GB de RAM para un clúster grande.