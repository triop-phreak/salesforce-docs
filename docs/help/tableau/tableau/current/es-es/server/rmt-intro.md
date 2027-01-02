---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 773e7aef0dbc541324f074b19cf06b7b47f70cee58a488eed25f5c045dc0d1e8
title: Acerca de Resource Monitoring Tool
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-intro.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e03655da0250ec8b872133c2f805e25ee67f80ebb9724d78f2c31a2409b2bc8b
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Acerca de Resource Monitoring Tool de Tableau

Este documento le ofrece una descripción general de Resource Monitoring Tool de Tableau

## ¿Qué es Resource Monitoring Tool?

Resource Monitoring Tool es una herramienta que puede utilizar para supervisar el estado y el rendimiento de Tableau Server. Recopila datos de Tableau Server para proporcionar una visión completa del estado de Tableau Server. Con esta herramienta se puede identificar qué causa tiempos de carga lentos, fallos de extracción y otros problemas críticos. Para utilizar el Resource Monitoring Tool, debe tener Advanced Management habilitado en el servidor. Para obtener más información sobre Advanced Management, consulte [Acerca de Tableau Advanced Management en Tableau Server](https://help.tableau.com/current/server/es-es/itm_intro.htm)

Resource Monitoring Tool tiene dos componentes principales: el servidor de Resource Monitoring Tool (servidor de RMT) y el agente.

- El servidor de RMT es donde los datos de Tableau Server se recopilan y se entregan a través de una interfaz web. Aquí también es donde puede configurar, supervisar y analizar el estado y el rendimiento de Tableau Server.
- Un agente se ejecuta en cada uno de los nodos de su clúster de Tableau para supervisar el rendimiento y la actividad. En el diagrama siguiente se muestra la interacción entre un nodo de Tableau Server y el servidor de RMT.

![Un diagrama que ilustra el flujo de datos desde un servidor principal a un nodo.](/tableau/current/es-es/server/es-es/Img/rmt-data-flow.png)

## Otros artículos de esta sección