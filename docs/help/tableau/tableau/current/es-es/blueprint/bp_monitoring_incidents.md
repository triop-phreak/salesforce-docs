---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 095e2490436d573f20071f48a97b27711fd41eb6453ae25d7173c320b6a5d59b
title: Incidentes en Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_monitoring_incidents.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_monitoring_incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba435dc6f4a57bde5c61ab0c90cb4a0d69287ba58c3d588ac8d2143cb5888e5b
description: Blueprint overview of the Resource Monitoring Tool for tracking Tableau Server health and incidents.
---
[Saltar al contenido principal](#main-content)

# Incidentes en Tableau Resource Monitoring Tool

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

Nota: Este tema solo es aplicable a Tableau Server.

A partir de la versión 2019.3 e incluida con la licencia de [Tableau Advanced Management](https://help.tableau.com/current/server/es-es/itm_intro.htm), [Tableau Resource Monitoring Tool](https://help.tableau.com/v0.0/server/es-es/rmt-intro.htm) proporciona una visión integral del estado de Tableau Server con una interfaz de usuario web para todas sus funcionalidades. [Tableau Resource Monitoring Tool Agent](https://help.tableau.com/current/server/es-es/rmt-concepts.htm#agent-service) se ejecuta en cada uno de los nodos del clúster de Tableau. De esta manera, permite controlar los datos del rendimiento y las actividades del hardware recopilados por el [servidor maestro de Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/es-es/rmt-concepts.htm#master-service).

Se deben configurar y usar los incidentes para detectar cuándo ocurren situaciones inusuales, que incluyen una variedad de eventos tanto para Tableau Server como para el servidor en el que se ejecuta. Es posible configurar incidentes globales y anularlos por entorno. Hay tres niveles de incidentes: información, advertencia y crítico. Para obtener más información, consulte [Tableau Resource Monitoring Tool: Incidencias](https://help.tableau.com/v2019.3/server/es-es/rmt-incidents-index-incidents.htm).

Además de los incidentes relacionados con el hardware o el funcionamiento del entorno, que se describen en [Supervisión del hardware](https://help.tableau.com/current/blueprint/es-es/bp_hardware_monitoring.htm), debe registrar incidentes en las siguientes situaciones:

- [Errores de extracción](https://help.tableau.com/current/server/es-es/rmt-incidents-extract-failure.htm): se registran como una advertencia cuando ocurre un error de extracción en Tableau.
- [Consultas lentas](https://help.tableau.com/current/server/es-es/rmt-incidents-slow-query.htm): se registra si el tiempo de ejecución de una consulta excede el umbral. De manera predeterminada, un incidente de este tipo iniciará una advertencia si la consulta de datos tarda al menos 30 segundos en ejecutarse.
- [Vista lenta](https://help.tableau.com/current/server/es-es/rmt-incidents-slow-view.htm): se registra si el tiempo de solicitud de la vista excede el umbral. De manera predeterminada, un incidente de este tipo iniciará una advertencia si la solicitud de una vista tarda al menos 1 minuto en cargar.
- [Agentes sin licencia](https://help.tableau.com/current/server/es-es/rmt-incidents-agents-unlicensed.htm): se registra como un incidente crítico si el aprovisionamiento de licencias de Tableau Server no se realizó correctamente para usar Tableau Resource Monitoring Tool.