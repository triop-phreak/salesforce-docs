---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 144c8ac4e9340a96c41cb408a52f3d924da64f7341cbf9ce5d014172ede40dea
title: Analyze Salesforce Processes with the Process Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_process_catalog_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_catalog_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85e58f527ac8fa98dcd7c4ccb26af33f28de036c0b2e47b43eb31337c78f5620
description: Use the process catalog to set up a data pipeline and analytics for standard Salesforce processes, such as lead qualification and case resolution, without building them from scratch.
products:
  - Data 360
release: "264"
---
# Analyze Salesforce Processes with the Process Catalog

Use the process catalog to set up a data pipeline and analytics for standard Salesforce processes, such as lead qualification and case resolution, without building them from scratch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions with <span>Apromore</span>.</td></tr></tbody></table>

## Process Catalog Components

The process catalog provides prebuilt data extraction pipelines and analytics asset bundles for common Salesforce workflows:

- Lead Qualification (Sales Cloud)
- Case to Resolution (Service Cloud)
- Field Service Management and Dispatching (Field Service)
- Loan Origination (Financial Services Cloud)

Apromore provisions catalog entries during deployment. Entries are read-only. You can't add, edit, or delete them in Apromore. Each catalog entry requires an extraction pipeline template. Analytics asset bundles are optional. They include dashboards with embedded KPIs and custom metrics. A catalog entry can provide a runnable pipeline even if it includes no analytics assets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note Apromore creates only the asset types you have permission to create. For example, if you can create KPIs but not dashboards, Apromore creates the KPIs without a dashboard.

- **[Set Up Process Intelligence from the Process Catalog](https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_catalog.htm&release=264.0.0&type=5)**  
    Use the process catalog to start analyzing a standard business process without building a data pipeline and analytics from scratch. Choose a process, schedule its pipeline template, and select the dashboards, KPIs, and metrics you want Apromore to create. The pipeline extracts data from Salesforce and produces an event log: a record of the activities team members perform for each case in your process. Apromore then creates your selected analytics against that log.
- **[Troubleshoot Process Catalog Setup](https://help.salesforce.com/s/articleView?id=data.pi_analyze_process_catalog_troubleshoot.htm&release=264.0.0&type=5)**  
    Get tips for solving the most common process catalog setup errors in Apromore.