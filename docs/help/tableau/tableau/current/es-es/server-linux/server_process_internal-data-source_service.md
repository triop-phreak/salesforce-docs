---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6226d92a14c41b9bc34f5e515aa9d3851ffb4ace1c793c279f5b746375639413
title: Servicio de propiedades de fuente de datos interna de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_internal-data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_internal-data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c603086d249c3c009aebf17eeeb1d390a65a208b408073b858fef03fd1f9367
description: Understand the Tableau Server Internal Data Source Properties service.
---
[Saltar al contenido principal](#main-content)

# Servicio de propiedades de fuente de datos interna de Tableau Server

El servicio de propiedades de fuente de datos interna de Tableau Server se introdujo en la versión 2020.1.0 y se comunica con el servicio de propiedades de fuente de datos. Tableau Server lo administra internamente y no lo puede configurar un administrador.

Una instancia del servicio de propiedades de fuente de datos interna se configura automáticamente en cualquier nodo que tenga una instancia del servicio de propiedades de fuente de datos.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Servicio de propiedades de fuente de datos interna</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del servicio de propiedades de fuente de datos interna se puede consultar en la página de estado y desde la línea de comandos mediante el comando <code>tsm status -v</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el servicio de propiedades de fuente de datos interna se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsnativeservice</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

## Archivos de registro para el servicio de propiedades de fuente de datos interna

El servicio de propiedades de fuente de datos interna crea dos conjuntos de archivos de registro:

- `control-tdsnativeservice_*.log`. Estos registros contendrán información sobre el servicio que se va a iniciar y habilitar.
- `nativeapi_tdsnativeservice_*.log`. Cualquier error o problema se registra aquí.

Para obtener más información, consulte [Instantáneas de archivos de registro (Archivar registros)](https://help.tableau.com/current/server-linux/es-es/logs_archive.htm).

## Servicio de propiedades de fuente de datos interna en un clúster de varios nodos

Una instancia de los servicios de propiedades de fuente de datos interna se agrega a cualquier nodo que tenga configurada una instancia del servicio de propiedades de fuente de datos. Dado que Tableau administra internamente el servicio de propiedades de fuente de datos interna, no hay nada que un administrador pueda configurar en relación con el servicio.