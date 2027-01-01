---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46587e1d8b4f3c40105571a0ea3ab8c7dfb09f6582ceeab6a63073011c2a530b
title: Flow Integration with Apromore
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_salesforce_flow_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_salesforce_flow_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a443d3ca0f495a28b061b88c6b83f4d758ac9e520beabb41004c43e85f32f537
description: To find bottlenecks and deviations in an orchestrated flow process, build an event log from its execution data. Apromore uses a predefined schema to map columns automatically. Apromore creates the event log when you turn on execution data ingestion in Salesforce Flow.
products:
  - Data 360
release: "264"
---
# Flow Integration with Apromore

To find bottlenecks and deviations in an orchestrated flow process, build an event log from its execution data. Apromore uses a predefined schema to map columns automatically. Apromore creates the event log when you turn on execution data ingestion in Salesforce Flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>. <a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View supported editions for Flow Orchestration</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note You must enable persistent logging to Data 360 on the target flow version in Flow Builder before Apromore can ingest execution data. See [_Salesforce Help_: Log Flow Data Persistently to Data 360](https://help.salesforce.com/s/articleView?id=platform.automate_flow_data_cloud_logging.htm&type=5&language=en_US).

After persistent logging is active, turn on flow execution data ingestion for the flow you want to analyze.

A flow pipeline produces a single event log from the execution footprint of an orchestrated Flow process.

The event log uses the standard process event log fields, including Case ID, Activity, and the timestamps mapped from the flow execution data. The pipeline filters the data by Flow ID and retains the Flow Version ID. You can analyze a single flow and track which version produced each case.

- **[Connect Flow with Apromore](https://help.salesforce.com/s/articleView?id=data.pi_connect_salesforce_flow.htm&release=264.0.0&type=5)**  
    Turn on data streaming from a flow to create a pipeline and event log in Apromore, with no manual configuration.
- **[Stream and Analyze Flow Execution Data in Apromore](https://help.salesforce.com/s/articleView?id=data.pi_connect_salesforce_flow_analyze.htm&release=264.0.0&type=5)**  
    Stream flow execution data to Apromore, discover the process model, and monitor performance in dashboards. Visualize how a flow runs, find bottlenecks, and analyze rework loops.