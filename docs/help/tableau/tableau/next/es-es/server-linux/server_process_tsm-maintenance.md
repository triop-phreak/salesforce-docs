---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a7c7719a34861f96f44e948abef5415747aa563a3f07dacc74c7e497e74496a
title: Servicios de mantenimiento de TSM de Tableau Server
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e32e3eb3ba4d667f83eadb69bce0d8e25398edf853448979c6a3d61f9962fb1c
description: Understand the Tableau Server TSM Maintenance Services.
---
[Saltar al contenido principal](#main-content)

# Servicios de mantenimiento de TSM de Tableau Server

Hay tres servicios de mantenimiento de TSM instalados en cada nodo del clúster: mantenimiento de base de datos, copia de seguridad/restauración e importación y exportación de sitios.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Procesos</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Backup/Restore y Site Import/Export.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado de los servicios de mantenimiento de TSM no se ve en la página Estado. Use la interfaz de línea de comandos de TSM para ver el estado. Para obtener más información, consulte <a href="https://help.tableau.com/v0.0/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de Service Manager se encuentran en<code> <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code></code>, en los directorios <code>databasemaintenance</code>, <code>backuprestore</code> y <code>siteimportexport </code>. Para obtener más información, consulte <a href="https://help.tableau.com/v0.0/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

Estos servicios estarán inactivos a menos que el administrador inicie una tarea de mantenimiento específica que los requiera. No se requiere configuración adicional de alta disponibilidad para estos servicios. Estos servicios solo se usan para tareas de mantenimiento, como copias de seguridad y restauración, y no deben afectar al funcionamiento de Tableau Server para los usuarios finales.