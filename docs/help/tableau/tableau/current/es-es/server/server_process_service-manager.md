---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8637c244fece13814326f4be581d9289791ab161e975c1a5d0196119f4da3b32
title: Tableau Server Service Manager
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/current/server/es-es/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8526af9356c6bbc0332501dcc82f8c261f95c76b5d2eb4ba3ac74127f7f3e76
description: Understand the Tableau Server Service Manager process.
---
[Saltar al contenido principal](#main-content)

# Tableau Server Service Manager

Service Manager gestiona el ciclo de vida de los procesos empresariales de Tableau Server:

- Puerta de enlace
- Controlador de clúster y repositorio
- Almacén de archivos
- Servicio de aplicaciones
- Servicio SAML
- Procesador en segundo plano
- Servidor de datos
- VizQL Server
- Motor de datos
- Servidor de caché
- Buscar y explorar

Este proceso se configurará automáticamente en cada nodo del clúster durante la instalación.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso de  Service Manager no se ve en la página Estado. Use la interfaz de línea de comandos de TSM para ver el estado. Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  Service Manager se encuentran en <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

¿Qué sucede cuando se produce un error en un proceso de Service Manager? Todos los servicios empresariales de ese nodo también generarán un error. En función de los servicios que se ejecuten en el nodo, Tableau Server podrá ejecutarse en un estado degradado.

Service Manager se reiniciará automáticamente por sí mismo si la máquina está en buen estado. Si Service Manager se inicia en el nodo, puede intentar iniciar los servicios manualmente ejecutando el siguiente comando:

`sc start tabsvc_0`