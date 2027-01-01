---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce12ca18b05c9478a8170a0e81cec643f6731826978b517e11300b6159994042
title: Accelerate Process Insights with Process Catalog Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_apromore_2027_winter_process_catalog_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_apromore_2027_winter_process_catalog_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed8020a21e65d82254e7e34fe802f7f3ba962cb6ed392c6c22bec0e5a1f99c50
description: Select a standard Salesforce business process, and Apromore automatically configures your data pipeline and analytics.
products:
  - Cross Cloud
release: "264"
---
# Accelerate Process Insights with Process Catalog Templates

Select a standard Salesforce business process, and Apromore automatically configures your data pipeline and analytics.

In Salesforce Flow, select a standard Salesforce business process, such as Lead Qualification or Case to Resolution, and Apromore automatically configures your data pipeline and analytics. Schedule a ready-made pipeline template, and select the dashboards, KPIs, and metrics to generate. Previously, you built each pipeline and analytics asset manually.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Apromore.

**When:** This functionality is available on a rolling basis starting in December 2026.

**How:** In your workspace, click **\+ Add new**, select **From process catalog**, and choose a process. Select **From Salesforce** as the extraction source, and then **Create from template and schedule**. Name the pipeline, set the schedule, and select the dashboards, KPIs, and metrics to create. Apromore creates the assets after the pipeline runs the event log.