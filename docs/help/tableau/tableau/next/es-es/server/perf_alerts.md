---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f7d872b9d3c645501a12d009d31c0af295f4406b076376d4efa0abba020a445
title: Notificaciones de Tableau Server
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/perf_alerts.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26655048bffcff7767701268d73277fb8ff129085e0644897700499dc08f1245
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Notificaciones de Tableau Server

Puede configurar el envío de notificaciones por correo electrónico cuando el servidor se esté quedando sin espacio en disco y cuando se detengan o inicien procesos del servidor. Estas condiciones a menudo indican que hay un problema inminente.

Para enviar notificaciones, Tableau Server debe poder conectarse a un servidor de correo, también conocido como servidor SMTP (Protocolo simple de transferencia de correo). Un servidor SMTP es un servicio al que puede enviar mensajes de correo electrónico salientes (no administra el correo electrónico entrante). Antes de configurar las notificaciones, debe hacerlo con Tableau Server para que se comunique con su servidor de correo SMTP. Para obtener más información, consulte [Configurar la instalación de SMTP](https://help.tableau.com/v0.0/server/es-es/config_smtp.htm).

Una vez que haya configurado su servidor de correo SMTP, puede hacerlo con las notificaciones para supervisar los eventos de estado del servidor. Para obtener más información, consulte [Configurar notificaciones de eventos del servidor](https://help.tableau.com/v0.0/server/es-es/email.htm).