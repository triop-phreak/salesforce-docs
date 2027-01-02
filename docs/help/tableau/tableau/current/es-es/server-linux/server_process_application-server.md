---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6e7fe547b4c0893834d76ba72d529fff55e257089bc37d1d3cd610703cb8e99
title: Servidor de aplicaciones de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_application-server.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_application-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f15c18ad5c5c0f52d181c240078abe52c8d7d1c4d021420b8a8242bb66a51eb
description: Understand and troubleshoot the Tableau Server Application Server (VizPortal) process.
---
[Saltar al contenido principal](#main-content)

# Servidor de aplicaciones de Tableau Server

El servidor de aplicaciones (VizPortal) controla las llamadas de la aplicación web y la API de REST. El servidor de aplicaciones también permite examinar y buscar. Para garantizar una alta disponibilidad del servidor de aplicaciones, configure instancias en cada nodo del clúster de Tableau Server.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Application Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso de  Application Server se ve en la página Estado. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  Application Server se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizportal</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

¿Qué sucede cuando un proceso de servidor de aplicaciones genera errores? Las solicitudes que se controlan con esa instancia generarán un error, pero las solicitudes posteriores se dirigirán a otros procesos del servidor de aplicaciones que se estén ejecutando. Si presuponemos que el nodo que contiene el servidor de aplicaciones con errores todavía se está ejecutando, el proceso con errores debe reiniciarse automáticamente en segundos.

## Solución de problemas con el servidor de aplicaciones

A partir de la versión 2024.2.0, los administradores pueden habilitar los datos de seguimiento de actividad y recursos (ART) para solucionar problemas con el servidor de aplicaciones. Los datos ART capturados proporcionan información detallada sobre el uso de la memoria y la CPU. Esto puede ser útil si su servidor está experimentando reinicios del [Administrador de recursos del servidor (SRM)](https://help.tableau.com/current/server-linux/es-es/perf_guidelines.htm#SRM) debido a la saturación de la memoria nativa con el servidor de aplicaciones (VizPortal).

**Importante:** Cuando habilita ART, se escriben entradas adicionales en los registros de vizportal java y cpp. No debe dejar ART habilitado una vez que haya terminado de investigar. Asegúrese de desactivar ART para evitar el uso de espacio adicional en el disco.

### Habilitar datos de ART en Tableau Server

Para habilitar los datos ART:

1. Abra un símbolo del sistema como administrador en el nodo inicial (nodo en el que TSM está instalado).
2. Ejecute los siguientes comandos de tsm:
    
    1. tsm configuration set -k [vizportal.enable\_art](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#vizportal_enable_art) -v true
    2. tsm configuration set -k [vizportal.log\_art\_java](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#vizportal_lot_art_java) -v true
    3. tsm configuration set -k [vizportal.art\_skip\_list](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#vizportal_art_skip_list) -v "/v1/reportEventUnauthenticated,/v1/getSessionInfo,/v1/hasUnseenNotifications,/v1/refreshSession,/v1/getViews,/v1/getUsers,/v1/getWorkbooks,/v1/getView,/v1/getServerSettingsUnauthenticated,/v1/getProjectAncestors,/v1/getWorkbook"
    4. tsm restart

Los registros del servidor de aplicaciones se encuentran aquí de forma predeterminada:

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\logs\\vizportal

### Desactivar ART

Desactive los datos ART después de completar su investigación. Para deshabilitar ART, ejecute los siguientes comandos en el símbolo del sistema:

1. tsm configuration set -k vizportal.enable\_art -v false
2. tsm configuration set -k vizportal.log\_art\_java -v false
3. tsm configuration set -k vizportal.art\_skip\_list -v ""
4. tsm restart