---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c6c043cf720886ceb0cd38404a091f40e5d7da70e755884aec96e7a93279c86
title: Notificaciones de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/perf_alerts.md
canonical_url: https://help.tableau.com/current/server/es-es/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bb5313c429a1ea0b7a85ecf8423a8bd867c035ce12c92e8b5562157406fbc07
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Notificaciones de Tableau Server

Puede configurar el envío de notificaciones por correo electrónico cuando el servidor se esté quedando sin espacio en disco y cuando se detengan o inicien procesos del servidor. Estas condiciones a menudo indican que hay un problema inminente.

Para enviar notificaciones, Tableau Server debe poder conectarse a un servidor de correo, también conocido como servidor SMTP (Protocolo simple de transferencia de correo). Un servidor SMTP es un servicio al que puede enviar mensajes de correo electrónico salientes (no administra el correo electrónico entrante). Antes de configurar las notificaciones, debe hacerlo con Tableau Server para que se comunique con su servidor de correo SMTP. Para obtener más información, consulte [Configurar la instalación de SMTP](https://help.tableau.com/current/server/es-es/config_smtp.htm).

Una vez que haya configurado su servidor de correo SMTP, puede hacerlo con las notificaciones para supervisar los eventos de estado del servidor. Para obtener más información, consulte [Configurar notificaciones de eventos del servidor](https://help.tableau.com/current/server/es-es/email.htm).