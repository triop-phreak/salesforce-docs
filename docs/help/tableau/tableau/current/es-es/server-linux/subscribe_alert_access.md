---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73a481398232243dceb68369d727a938f35b8d0b3b323e817aaadd45401b2b9a
title: Garantizar el acceso a las suscripciones y a las alertas basadas en datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/subscribe_alert_access.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ea41b937a10ffd3608338bb4f717b3841ec659f98515664e14810b1b7fd0aa6
description: Ensure users can access subscriptions and data-driven alerts.
---
[Saltar al contenido principal](#main-content)

# Garantizar el acceso a las suscripciones y a las alertas basadas en datos

Para asegurarse de que los usuarios ven los botones Subscribirse y Alerta en la barra de herramientas de Tableau Server, y que pueden recibir los correos electrónicos correspondientes, haga lo siguiente:

- **Configure las notificaciones SMTP y de eventos en Tableau Server**: Consulte [Configurar un sitio para suscripciones](https://help.tableau.com/current/server-linux/es-es/subscribe.htm).
- **Asegúrese de que los usuarios tienen una dirección de correo electrónico en Tableau Server**: Los usuarios pueden actualizar su dirección de correo electrónico en [la página de configuración de su cuenta](http://onlinehelp.tableau.com/current/pro/desktop/es-es/useracct.htm).
- **Incrustar las credenciales de base de datos o no requerirlas**: Para enviar por correo electrónico los datos de una vista, Tableau Server debe acceder a los datos sin la participación del usuario. Esto se puede realizar usando un libro de trabajo con credenciales de base de datos incrustadas, una fuente de datos de Tableau Server o datos que no requieran credenciales (como un archivo incluido en el libro de trabajo en el momento de la publicación).
- **Asegúrese de que los usuarios pueden acceder a los libros de trabajo y las vistas que necesitan**: el acceso a los libros de trabajo y las vistas del servidor se controla mediante el permiso Ver. Para recibir imágenes del contenido en mensajes de correo electrónico, los usuarios necesitan también el permiso Descargar imagen/PDF. Para obtener más información, consulte [Permisos](https://help.tableau.com/current/server-linux/es-es/permissions.htm#permissioncapabilities).
- **Evitar la autenticación confiable para vistas incrustadas**: Si usa vales restringidos (la opción predeterminada) para representar una vista incrustada, los botones Suscribirse y Alerta no aparecen.
    
    (Solo alertas) Asegúrese de que los usuarios puedan acceder a las fuentes de datos publicadas con las funcionalidades Ver y Conectar.