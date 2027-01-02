---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5634f42e85f6924f7f23d894d47bce58eb987788dd97bb6193f6ef27812bd369
title: "Paso 5: Configurar y administrar Slack y los resúmenes de información de métricas"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/tableau-next/tableau_next_setup_guide_slack_insights.md
canonical_url: https://help.tableau.com/current/tableau-next/es-es/tableau_next_setup_guide_slack_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99fff42ea3288c31b3e88a10bf119dda6a10df3ebff85fd9d7ce8c8f41f869f7
description: "Step 5 of Tableau Next setup: set up Slack and metric insight summaries."
products:
  - Tableau Next
---
[Saltar al contenido principal](#main-content)

# Paso 5: Configurar y administrar Slack y los resúmenes de información de métricas

> [!WARNING]
> 
> A partir del 14 de octubre de 2025, Data Cloud pasará a llamarse Data 360. Durante esta transición, es posible que vea referencias a Data Cloud en nuestra aplicación y documentación. Si bien el nombre es nuevo, la funcionalidad y el contenido permanecen sin cambios.

**¿Quién realiza este paso?** Administrador de Tableau Next, administrador de Salesforce, administrador de Slack o propietario de la organización de Slack

**Información sobre este paso:** Si bien es opcional, conectar Slack y los resúmenes de información de métricas permite a los usuarios compartir enlaces con vistas previas de métricas de Tableau Next en Slack.

## Habilitar integraciones de Slack para Tableau Next

**Por qué:** Para compartir dashboards y métricas a través de Slack.

**Nota:** Conectar Slack a Salesforce requiere que el propietario o administrador de la organización de Slack se coordine con el administrador de Salesforce.

Cómo hacerlo

1. [Conectar Slack a Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce).
    
    1. En Slack: Solicitar una conexión de Salesforce en Slack
    2. En Salesforce: Aprobar la solicitud en Salesforce
    3. En Slack: Activar la conexión en Slack
2. En Tableau Next, haga clic en Administración y luego en Configuración.
3. En la página General, confirme que se ha habilitado Colaborar con Slack y Tableau Next.

Más información: [Habilitar la integración de Slack para Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)

## Habilitar resúmenes de información de métricas

**Por qué:** Los resúmenes de información de métricas brindan a los usuarios información sobre las métricas de Tableau Next que siguen.

Cómo hacerlo

1. Habilitar resúmenes de información de métricas
    
    1. En Tableau Next, haga clic en Administración y luego en Configuración.
    2. En la página General, habilite Resúmenes de información de métricas.
2. Asignar el permiso de usuario Seguir métricas de Tableau Next.
    
    1. En Configuración, en el cuadro Búsqueda rápida, escriba los usuarios y seleccione Usuarios.
    2. Seleccione un usuario.
    3. Haga clic en Editar.
    4. Habilitar el permiso de usuario Seguir métricas de Tableau Next.
    5. Haga clic en Guardar.

Más información: [Habilitar resúmenes de información de métricas](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)

## ¡Listo!

Enhorabuena. Ha conectado Tableau Next y Slack para permitir que los usuarios vean y compartan métricas y resúmenes de métricas en el flujo de trabajo.

_Continuar al_ [Paso 6: Conectar, transformar y armonizar los datos en Data Cloud](https://help.tableau.com/current/tableau-next/es-es/tableau_next_setup_guide_data_cloud.htm)

## Recursos

- [Habilitar resúmenes de información de métricas](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)
- [Habilitar integraciones de Slack para Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)
- [Conectar Slack a Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)