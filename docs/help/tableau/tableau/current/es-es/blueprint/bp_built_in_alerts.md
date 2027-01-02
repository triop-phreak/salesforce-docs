---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77798a8f11db05245d2c518fade1cff2048edaf56fccaaada4e82032703dbb26
title: Alertas incorporadas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4aab6016f9b33b3ebd0421029cfe26bfe9b901aa30f6ec9dfdfe5df1d74b92ba
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[Saltar al contenido principal](#main-content)

# Alertas incorporadas

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Si un proceso de Tableau Server falla, el estado de la aplicación se degradará o incluso fallará según de qué proceso de trate. Durante la instalación y configuración ([Windows](https://help.tableau.com/current/server/es-es/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/es-es/install_config_top.htm)) de Tableau Server, este se [configuró con un servidor de correo electrónico de SMTP](https://help.tableau.com/current/server/es-es/config_smtp.htm) que permite enviar notificaciones a una lista de distribución de correo electrónico específica sobre [alertas y errores del sistema](https://help.tableau.com/current/server/es-es/email.htm). Con las alertas del sistema habilitadas, recibirá una notificación por correo electrónico sobre los procesos que se ejecutan correctamente o fallan, los eventos de conmutación por error y las limitaciones de espacio de la unidad. A continuación se indican las configuraciones recomendadas.

![Un cuadro de diálogo para configurar notificaciones por correo electrónico para eventos del servidor.](/tableau/current/es-es/blueprint/es-es/Img/bp_built_in_alerts.png)

PRÁCTICA RECOMENDADA:

Habilite la supervisión del estado del sistema en Tableau Services Manager para procesos que se ejecutan correctamente o fallan, eventos de conmutación por error, informes de licencias y espacio en disco. Para las notificaciones, use una lista de distribución de correo electrónico que incluya la dirección de un grupo de administradores, en lugar de las direcciones de usuarios individuales. Si utiliza [Tableau Resource Monitoring Tool](https://help.tableau.com/v0.0/server/es-es/rmt-intro.htm), asegúrese de mantener los umbrales sincronizados.

## Tableau Cloud

Los administradores de sitio de Tableau Cloud deben suscribirse a las actualizaciones de [Salesforce Trust](https://status.salesforce.com/products/tableau) para recibir notificaciones por correo electrónico o SMS cuando Tableau cree un incidente, lo actualice o lo resuelva. En cualquier momento, puede visitar la página de [Salesforce Trust](https://status.salesforce.com/products/tableau) para ver el estado del sistema.

El administrador de sitio de Tableau Cloud debe configurar Tableau Cloud para que envíe un correo electrónico al propietario de la fuente de datos cuando una actualización de extracción programada no se complete correctamente. Luego, el propietario de la fuente de datos puede optar por excluirse individualmente en la configuración de la cuenta. Si desea obtener más información, consulte [Notificar a los propietarios cuando se produzca un error en las actualizaciones de las extracciones](https://help.tableau.com/current/online/es-es/to_refresh_enable_emails.htm). En el caso de las fuentes de datos que se actualizan a través de Tableau Bridge, las notificaciones son diferentes. Para obtener más información, consulte [Administrar alertas de correo electrónico para Bridge](https://help.tableau.com/current/online/es-es/to_bridge_alerts.htm).