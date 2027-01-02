---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a4563e02ff861c7bf913e1689e417d535061a1b33a4fec35b75919bf7b699ed
title: Resource Monitoring Tool incidents
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/blueprint/bp_monitoring_incidents.md
canonical_url: https://help.tableau.com/current/blueprint/en-gb/bp_monitoring_incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fffad23c591a54d44edbd6d6d5d85f69caaf515dc11cdb11f08b0c4bb47bbc2f
description: Blueprint overview of the Resource Monitoring Tool for tracking Tableau Server health and incidents.
---
[Skip to main content](#main-content)

# Resource Monitoring Tool incidents

> [!TIP]
> 
> This content is part of Tableau Blueprint – a maturity framework allowing you to zoom in and improve how your organisation uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-gb/learn/webinars/tableaus-blueprint-self-assessment).

Note: This topic applies to Tableau Server only.

Beginning with 2019.3 and licensed as part of [Tableau Advanced Management](https://help.tableau.com/current/server/en-gb/itm_intro.htm), the [Resource Monitoring Tool](https://help.tableau.com/current/server/en-gb/rmt-intro.htm) provides a comprehensive look at the health of Tableau Server using a web user interface for all of its features. The [Resource Monitoring Tools Agent](https://help.tableau.com/current/server/en-gb/rmt-concepts.htm#agent-service) runs on each of the nodes in your Tableau cluster to monitor their performance and activity, which are collated by the [Resource Monitoring Tool Master Server](https://help.tableau.com/current/server/en-gb/rmt-concepts.htm#master-service).

Incidents should be configured and used to help detect when unusual situations occur, which include a variety of events for both Tableau Server and the server it is running on. Global incidents can be configured, but they may be overridden per environment. There are three levels of incidents: Info, Warning and Critical. For more information, see [Tableau Resource Monitoring Tool – Incidents](https://help.tableau.com/v2019.3/server/en-gb/rmt-incidents-index-incidents.htm).

In addition to Hardware and Environment down, which are described in [Hardware monitoring](https://help.tableau.com/current/blueprint/en-gb/bp_hardware_monitoring.htm), incidents will be logged for the following reasons:

- [Extract failures](https://help.tableau.com/current/server/en-gb/rmt-incidents-extract-failure.htm) – Logged as a warning when there is an extract failure in Tableau.
- [Slow queries](https://help.tableau.com/current/server/en-gb/rmt-incidents-slow-query.htm) – Logged if a query exceeds the threshold. By default, a Slow Query incident will trigger a warning if any data query takes at least 30 seconds to execute.
- [Slow view](https://help.tableau.com/current/server/en-gb/rmt-incidents-slow-view.htm) – Logged if a view request exceeds the threshold. By default, a Slow View incident will trigger a warning if any view request takes at least 1 minute to load.
- [Agents unlicensed](https://help.tableau.com/current/server/en-gb/rmt-incidents-agents-unlicensed.htm) – Logged as critical if Tableau Server has not been properly licensed to use the Tableau Resource Monitoring Tool.