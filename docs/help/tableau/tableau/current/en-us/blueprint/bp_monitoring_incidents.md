---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4c9a17527f20f1136fcad90294577b484c621e6454cb51aac1576826bc7121e
title: Resource Monitoring Tool Incidents
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/blueprint/bp_monitoring_incidents.md
canonical_url: https://help.tableau.com/current/blueprint/en-us/bp_monitoring_incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc4bfaf1a1c65791f0f9bd77466197c6968888f8fdf700edfe45a0d675f50cd2
description: Blueprint overview of the Resource Monitoring Tool for tracking Tableau Server health and incidents.
---
[Skip to main content](#main-content)

# Resource Monitoring Tool Incidents

> [!TIP]
> 
> This content is part of Tableau Blueprint—a maturity framework allowing you to zoom in and improve how your organization uses data to drive impact. To begin your journey, take our [assessment](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment).

Note: This topic applies to Tableau Server only.

Beginning with 2019.3 and licensed as part of the [Tableau Advanced Management](https://help.tableau.com/current/server/en-us/itm_intro.htm), the [Resource Monitoring Tool](https://help.tableau.com/current/server/en-us/rmt-intro.htm) provides a comprehensive look at the health of Tableau Server using a web user interface for all of its features. The [Resource Monitoring Tools Agent](https://help.tableau.com/current/server/en-us/rmt-concepts.htm#agent-service) runs on each of the nodes in your Tableau cluster to monitor their performance and activity, which are collated by the [Resource Monitoring Tool Master Server](https://help.tableau.com/current/server/en-us/rmt-concepts.htm#master-service).

Incidents should be configured and used to help detect when unusual situations occur, which include a variety of events for both Tableau Server and the server it is running on. Global incidents can be configured, but they may be overridden per environment. There are three levels of incidents: Info, Warning, and Critical. For more information, see [Tableau Resource Monitoring Tool - Incidents](https://help.tableau.com/v2019.3/server/en-us/rmt-incidents-index-incidents.htm).

In addition to Hardware and Environment Down that are described in [Hardware Monitoring](https://help.tableau.com/current/blueprint/en-us/bp_hardware_monitoring.htm), incidents will be logged for the following reasons:

- [Extract Failures](https://help.tableau.com/current/server/en-us/rmt-incidents-extract-failure.htm) - logged as a warning when there is an extract failure in Tableau.
- [Slow Queries](https://help.tableau.com/current/server/en-us/rmt-incidents-slow-query.htm) - logged if a query exceeds threshold. By default, a Slow Query incident will trigger a warning if any data query takes at least 30 seconds to execute.
- [Slow View](https://help.tableau.com/current/server/en-us/rmt-incidents-slow-view.htm) - logged if view request exceeds threshold. By default, a Slow View incident will trigger a warning if any view request takes at least 1 minute to load.
- [Agents Unlicensed](https://help.tableau.com/current/server/en-us/rmt-incidents-agents-unlicensed.htm) - logged as critical if Tableau Server has not been properly licensed to use Tableau Resource Monitoring Tool.