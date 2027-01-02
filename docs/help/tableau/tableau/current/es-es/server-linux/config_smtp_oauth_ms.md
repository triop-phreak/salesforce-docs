---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8ed8f8cc737e6f207768168fca015f66bd84509175c4ca7b8ef1de86af96ea7
title: Configurar OAuth de SMTP para un buzón compartido de Microsoft
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/config_smtp_oauth_ms.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/config_smtp_oauth_ms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e28cfdd7723fd753a213e60be8865ba622566a07a65b73eef614138c2daadd3a
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Saltar al contenido principal](#main-content)

# Configurar OAuth de SMTP para un buzón compartido de Microsoft

A partir de Tableau Server 2025.1.11, puede utilizar SMTP con OAuth para enviar correos electrónicos a los administradores de servidor sobre los fallos del sistema y a los usuarios del servidor sobre las vistas suscritas y las alertas basadas en los datos.Tras configurar SMTP con OAuth, complete los pasos para configurar las notificaciones ([Configurar notificaciones de eventos del servidor](https://help.tableau.com/current/server-linux/es-es/email.htm)); después, cuando inicie o reinicie el servidor, activará una notificación de correo electrónico, que confirma que ha establecido las notificaciones correctamente.

Para configurar SMTP con OAuth, debe reiniciar los servicios de Tableau Server.

## SMTP con OAuth

En este ejemplo se explica cómo configurar Tableau Server para enviar correos electrónicos mediante SMTP configurado con OAuth (credenciales de cliente) en nombre de un buzón compartido de Microsoft 365.

Información importante: esta documentación incluye una breve descripción general de los pasos de configuración externa necesarios, pero se centra en la configuración en Tableau Server.Usted es responsable de configurar correctamente el buzón de correo compartido externo.Puede encontrar instrucciones detalladas en la [documentación de Microsoft](https://learn.microsoft.com/es-es/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application "Autenticar una aplicación IMAP, POP o SMTP mediante OAuth").

### Pasos externos en Microsoft para configurar SMTP con OAuth

Los pasos de configuración externa que debe realizar pueden incluir algunos o todos estos:

1. Registrar una aplicación en Microsoft Entra.Los pasos incluyen crear un registro de aplicación, añadir permisos de API y crear un secreto de cliente:
2. Instalar los módulos de PowerShell necesarios y conectarse.
3. Obtención de la entidad de servicio de la aplicación Entra.
4. Crear una entidad de servicio de Exchange Online.
5. Crear un buzón compartido (si no existe).
6. Asignación de permisos a la aplicación: Acceso completo (opcional) y Enviar como (obligatorio).
7. Habilitar la autenticación SMTP.

### Configurar Tableau Server para OAuth de SMTP con Microsoft Office 365

1. Habilitar OAuth en Tableau Server:
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.enabled -v true
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.oauth\_feature\_enabled -v true
2. Configure SMTP:
    
    tsm configuration set -k svcmonitor.notification.smtp.server -v smtp.office365.com
    tsm configuration set -k svcmonitor.notification.smtp.ssl\_enabled -v true
3. Configure las credenciales de cliente:
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_host -v login.microsoftonline.com
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_endpoint -v /oauth2/v2.0/token
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.scope -v https://outlook.office365.com/.default
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.tenant\_id -v \[TENANT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_id -v \[CLIENT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_secret -v \[CLIENT\_SECRET\]
    tsm configuration set -k svcmonitor.notification.smtp.from\_address -v \[SHARED\_MAILBOX\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.send\_account -v \[SHARED\_MAILBOX\_ID\]
4. Ejecute el comando `tsm pending-changes apply` para aplicar los cambios.Consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).
5. Ejecute el comando `tsm email test-smtp-connection` para ver y verificar la configuración de la conexión.Consulte [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/es-es/cli_email.htm#tsm).