---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e69ff2013b068aa8274ef0d9f54d24d07f249f9e30385f218d65755b09de9b0f
title: Servicio de propiedades de fuente de datos de Tableau Server
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/server_process_data-source_service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/server_process_data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e41f0a546802a89a7607a789a9e00e0635ac7922dc419306449c60ab950493c1
description: Understand the Tableau Server Data Source Properties service.
---
[Saltar al contenido principal](#main-content)

# Servicio de propiedades de fuente de datos de Tableau Server

El servicio Propiedades de fuente de datos de Tableau Server, introducido en la versión 2020.1.0, proporciona metadatos para la fuente de datos publicada desde el servidor de aplicaciones (VizPortal) a servicios cliente como Pregunte a los datos.

> [!WARNING]
> 
> **Nota**: La funcionalidad Pregunte a los datos de Tableau se retiró de Tableau Cloud en febrero de 2024 y de Tableau Server en la versión 2024.2.

Una instancia del servicio Propiedades de fuente de datos se configura en el nodo inicial de Tableau Server. Puede agregar instancias adicionales en el nodo inicial o en otros nodos en una instalación de varios nodos. Debe configurar al menos una instancia del servicio Propiedades de fuente de datos en cualquier nodo que tenga una instancia del Servidor de aplicaciones.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Servicio de propiedades de fuente de datos</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del servicio de propiedades de fuente de datos se puede consultar en la página de estado y desde la línea de comandos mediante el comando <code>tsm status -v</code>. Para obtener más información, consulte <a href="https://help.tableau.com/v0.0/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el servicio de propiedades de fuente de datos se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsservice</code>. Para obtener más información, consulte <a href="https://help.tableau.com/v0.0/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

## Archivos de registro para el servicio de propiedades de fuente de datos

El servicio de propiedades de fuente de datos crea dos conjuntos de archivos de registro:

- `control-tdsservice*.log`. Estos registros contendrán información sobre el servicio que se va a iniciar y habilitar.
- `tdsservice_*.log`. Cualquier error o problema se registra aquí.

Para obtener más información, consulte [Instantáneas de archivos de registro (Archivar registros)](https://help.tableau.com/v0.0/server-linux/es-es/logs_archive.htm).

## Servicio de propiedades de fuente de datos en un clúster de varios nodos

La forma de configurar el servicio de propiedades de fuente de datos en un clúster de varios nodos depende de cómo configure los nodos. En cualquier instalación de Tableau Server, debe tener al menos una instancia del servicio. Además, debe configurar al menos una instancia de las Propiedades de fuente de datos en cualquier nodo configurado con el servidor de aplicaciones (VizPortal).