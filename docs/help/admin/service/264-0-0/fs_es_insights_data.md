---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a285b0681bb5e49273cfbf0ee4526dff7bce2c208a0961280b7158958aa5f2ca
title: Start Populating Data for Enhanced Scheduling and Optimization Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_es_insights_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_es_insights_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cdc88fef6ab3b342b7847ff6a75093344adbebe13f4ca4ca1c981b27230e4de
description: The Start Populating Data toggle in Salesforce Go turns on lifecycle tracking to capture historical service appointment changes in Enhanced Scheduling and Optimization Insights.
products:
  - Field Service
release: "264"
---
# Start Populating Data for Enhanced Scheduling and Optimization Insights

The Start Populating Data toggle in Salesforce Go turns on lifecycle tracking to capture historical service appointment changes in Enhanced Scheduling and Optimization Insights.

## Turn On Lifecycle Tracking

You can activate lifecycle tracking through the guided setup or manually in settings:

- Salesforce Go: Navigate to the **Enhanced Scheduling and Optimization** section, and switch the **Start Populating Data** toggle to **On**.
- Field Service Settings: In Setup, go to **Field Service Settings**, and select **Track the lifecycle of service appointments**.

## How It Works in Enhanced Scheduling and Optimization

Data collection begins immediately upon activation, ensuring all future changes are logged for analysis. Because Enhanced Scheduling and Optimization relies on this specific data stream, turn on this option to ensure your dashboards populate with meaningful metrics. Enable this setting early to build a robust dataset for comprehensive trend analysis, including:

- Status transitions: Movement between stages like Scheduled or In Progress to identify bottlenecks.
- Time variance: Differences between scheduled and actual times to measure plan accuracy.
- Resource allocation: Changes to the assigned resource or service territory to monitor utilization.