---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c951b90b1c9baf4e82c2051d93e97ece573d73a341d6b1c83900477d10208a4
title: Regrello Workflow Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_agentforce_operations_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b64966c5e769118471451464263868da735ead32d6fa935409b897a9ca545867
description: Open a ready-made Apromore dashboard for a running blueprint directly from Regrello to see workflow performance without building a view from scratch.
products:
  - Data 360
release: "264"
---
# Regrello Workflow Dashboards

Open a ready-made Apromore dashboard for a running blueprint directly from Regrello to see workflow performance without building a view from scratch.

## Before You Begin

Before monitoring a blueprint, an analyst creates its event log with the Regrello Pipeline wizard. The dashboard uses this event log as its data source. See [Connect Regrello with Apromore](https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations.htm&release=264.0.0&type=5 "Analyze processes that run in Regrello directly in Apromore without writing code or manually exporting data.").

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_warning.png)

Warning Don't delete the event log for a blueprint that has an active dashboard or running workflows. Without its event log, the dashboard stops working.

## Access

Your Apromore admin decides who gets access to Apromore and sets it up ahead of time. Your admin either creates your user account or turns on automatic setup when you sign in with single sign-on. Salesforce provides a mechanism that your admin can use to optionally upload in the single sign-on configuration. After you gain access, your admin replicates the Regrello permissions for Apromore event logs and dashboards. If you can open a blueprint in Regrello, you can view that specific blueprint's Apromore dashboard and process map.

## Dashboard Levels

Each dashboard builds from the out-of-the-box Regrello template and monitors your process at two levels.

Workflow monitoring

Track how long workflows take, how they progress, and how new work arrives. Metrics include workflow duration, status, straight-through processing rate, and intake trends. Use the workflow explorer to drill into individual workflows.

Task monitoring

View how work gets done at each step. Metrics include average task duration, task completion by resource, automation percentage, and reopened tasks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note The dashboard opens right away and uses the blueprint's event log as its data source. After an analyst creates the pipeline, building the event log takes about 8 to 10 minutes. If the event log isn't ready yet, you see a "No event log found" message. Wait a few minutes and try again. Dashboards are shared, not created per user.

## Default Pipelines and Dashboards

An analyst can create additional pipelines for the same blueprint—for example, to focus on a specific region, team, or set of tasks. Each blueprint has a default pipeline. The default pipeline creates the event log and dashboard that open when you select **Monitor with Apromore**. That dashboard is the blueprint's default dashboard, and its event log opens in Process discoverer.

The most recent pipeline that the wizard creates for a blueprint automatically becomes its default. You can't choose or change the default pipeline, nor can you set a specific event log or dashboard as the default. Because every new pipeline becomes the default, creating another pipeline for a blueprint changes the dashboard everyone sees when selecting **Monitor with Apromore**. To restore an earlier pipeline as the default, contact Salesforce Customer Support. Analysts can still customize dashboards.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_important.png)

Important If a blueprint lacks a default pipeline, or if someone deleted its default dashboard, **Monitor with Apromore** shows an error and the dashboard fails to work. Before deleting a default pipeline's dashboard, create a new pipeline for the blueprint. The new pipeline automatically becomes the default.

- **[Monitor a Regrello Workflow](https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations_monitor.htm&release=264.0.0&type=5)**  
    Open a blueprint's default Apromore dashboard from Regrello to review workflow and task metrics.