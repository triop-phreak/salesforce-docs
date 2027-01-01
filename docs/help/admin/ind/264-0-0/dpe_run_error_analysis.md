---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 397480954ee06e2ee2abbb3aaec26910c9c2d946fc92b2f8c3bcb531cfe97ec3
title: Troubleshoot Data Processing Engine Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_run_error_analysis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_run_error_analysis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fb93332b561965f3c2761923559bee011a6d3d61d836fb3ea98a329160c5447
description: Find resolutions for commonly encountered issues during the configuration, design, and execution of your Data Processing Engine (DPE) definitions. When a run fails, use the error code in Monitor Workflow Services to identify the root cause and apply the matching fix. For most system-level errors, running the definition again resolves the issue.
products:
  - Cross Cloud
release: "264"
---
# Troubleshoot Data Processing Engine Issues

Find resolutions for commonly encountered issues during the configuration, design, and execution of your Data Processing Engine (DPE) definitions. When a run fails, use the error code in Monitor Workflow Services to identify the root cause and apply the matching fix. For most system-level errors, running the definition again resolves the issue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

- **[Troubleshoot Setup and Configuration Issues](https://help.salesforce.com/s/articleView?id=ind.dpe_run_error_analysis_license.htm&release=264.0.0&type=5)**  
    A Data Processing Engine definition run can fail when the user who ran the definition or the writeback user of the definition don't have the required permissions. Learn how to resolve user access issues for definition runs.
- **[Troubleshoot Design Errors](https://help.salesforce.com/s/articleView?id=ind.dpe_troubleshoot.htm&release=264.0.0&type=5)**  
    A definition can fail during design or when you activate it. Learn how to resolve common design issues.
- **[Troubleshoot Failed Data Processing Engine Runs](https://help.salesforce.com/s/articleView?id=ind.dpe_troubleshoot_failed_runs.htm&release=264.0.0&type=5)**  
    When a run fails, find the error code on the Analysis tab in Monitor Workflow Services. Each error code maps to a specific resolution in this topic. This reference covers errors across data sync, data transformation, writeback, and runtime platform utilization.

#### See Also

- [Monitor Workflow Services](https://help.salesforce.com/s/articleView?id=ind.dpe_monitor_workflow_tabs.htm&language=en_US)