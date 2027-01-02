---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a47e74b7dea6ed61a4a788199251e2f5305a937b7b7750a885283b99720291fd
title: Controlador de administración de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_tsm-admin-controller.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_tsm-admin-controller.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47a5184fbed2806bdb92ae78211186bc1d8c480dd480753f1a80cf29dc17994b
description: Understand and manage the Tableau Server Administration Controller (TSM Controller).
---
[Saltar al contenido principal](#main-content)

# Controlador de administración de Tableau Server

El proceso de Administration Controller hospeda la API de REST de TSM para configurar y gestionar la implementación de Tableau Server. Sólo puede haber una instancia única de Administration Controller en todo el clúster.

Este proceso se configurará automáticamente en el nodo inicial del clúster durante la instalación; no se requiere ninguna configuración explícita.

El controlador de administración también se denomina _controlador de TSM_ y _controlador de administración de TSM_.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Controller</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso de  Administration Controller se ve en la página Estado como <span class="uicontrol">TSM&nbsp;Controller</span>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  Administration Controller se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tabadmincontroller</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

## ¿Qué sucede cuando el proceso del controlador de administración falla?

Si se produce un error en el controlador de administración, el clúster de Tableau Server debería seguir funcionando; sin embargo, los comandos de tsm y la interfaz de usuario web de TSM no estarán disponibles. No podrá realizar cambios ni actualizaciones en la configuración ni en la topología hasta que el Administration Controller vuelva a estar operativo. Como en el caso de otros servicios de TSM, Administration Controller se reinicia automáticamente si se detiene o genera un error.

Si el controlador de administración no se inicia en el nodo, puede intentar iniciar el servicio manualmente ejecutando el siguiente comando:

`sudo su -l tableau`

`systemctl --user start tabadmincontroller_0`

## Mover el controlador de administración

Si se produce un error en el nodo inicial, debe mover el controlador de administración y el servicio de licencias a un nodo diferente para que Tableau Server pueda seguir funcionando. Para obtener más información sobre cómo hacerlo, consulte [Recuperación a partir de un error de un nodo inicial](https://help.tableau.com/current/server-linux/es-es/distrib_ha_init_node_fail.htm).

## Reiniciar el controlador de administración

Reinicie el controlador de administración de TSM (con la cuenta del sistema _tableau_):

`sudo su -l tableau -c "systemctl --user restart tabadmincontroller_0.service"`

**Nota:** puede que tabadmincontroller tarde unos minutos en reiniciarse. Si intenta aplicar los cambios pendientes en el paso siguiente antes de que se haya reiniciado por completo el controlador, TSM no podrá conectarse al controlador. Puede comprobar que el controlador se está ejecutando utilizando el comando `tsm status -v`. En el controlador de administración de Tableau Server debe aparecer "Se está ejecutando".