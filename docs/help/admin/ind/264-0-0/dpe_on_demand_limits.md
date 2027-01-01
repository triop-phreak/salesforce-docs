---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02a9c74f75a25874a969814a8cbdf0a511d997694801afe6f3e4cd1cdecaf478
title: On-Demand Processing Execution Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_on_demand_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_on_demand_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3094a414f873cc1f7a1a61bcadf568978edb4a2d46df5ff8cb6e05409f9e01c2
description: Salesforce Apex guardrails govern on-demand processing of Data Processing Engine (DPE) definitions and are designed for low to moderate data volumes. Review the processing limits and record caps to determine when to use on-demand mode instead of scheduled batch processing.
products:
  - Cross Cloud
release: "264"
---
# On-Demand Processing Execution Limits

Salesforce Apex guardrails govern on-demand processing of Data Processing Engine (DPE) definitions and are designed for low to moderate data volumes. Review the processing limits and record caps to determine when to use on-demand mode instead of scheduled batch processing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

## Execution Limits

On-demand definition run limits depend on whether the run is synchronous (immediate) or asynchronous (batch). The table lists the limits for each mode.

  
| Description | Synchronous Limit | Asynchronous Limit |
| --- | --- | --- |
| Maximum context JSON output limit | 14 MB | 14 MB |
| Maximum processing time in milliseconds | 10,000 ms | 60,000 ms |
| Maximum size for an uploaded CSV file | 6 MB | 12 MB |
| Total number of input records after filtering | 50,000 | 50,000 |
| Total number of nodes in an on-demand definition | 25 | 25 |
| Total number of CSV file upload data sources in an on-demand definition | 5 | 5 |
| Total number of parallel DPE executions | 5 | 1 |
| Total number of records processed during writeback | 10,000 | 10,000 |
| Total number of records uploaded across all CSV imports | — | 50,000 |
| Total number of records uploaded during a single CSV import | — | 10,000 |