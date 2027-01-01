---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23393e1470ea9853b7fc761f4253759a2227677f975295385a1efdf63c0d9d5e
title: Guidelines and Limits for Automations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_guidelines_and_limits_for_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_guidelines_and_limits_for_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0312904abf98d73e35f8ee6147ae0976ef0fb3af89551224943b966e9f9edf15
description: You can configure automations based on your requirements using the Data 360 actions. When planning an automation, make sure to review the guidelines and limits. Throttling limits the maximum number of API requests triggered within a specified time period.
products:
  - Data 360
release: "264"
---
# Guidelines and Limits for Automations

You can configure automations based on your requirements using the Data 360 actions. When planning an automation, make sure to review the guidelines and limits. Throttling limits the maximum number of API requests triggered within a specified time period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

 
| Item | Throttling Limit |
| --- | --- |
| Data ingestion (Salesforce CRM and Amazon S3 data streams) | 4 times in a 24-hour period per data stream |
| Calculated insights | 3 times in a 24-hour period per calculated insight |
| Identity resolution | 4 times in a 24-hour period per ruleset job |
| Segmentation and activation | 6 times in a 24-hour period per segment |

The API requests are triggered from a flow, a schedule, and manually from the UI by clicking **Run**. You can disable schedule (if available) for an action to avoid triggering API requests multiple times.

   
| Item | Trigger from Flow | Manually Trigger from UI | Trigger from Schedule |
| --- | --- | --- | --- |
| Amazon S3 data streams | Yes | Yes | Yes |
| Salesforce CRM data streams | Yes | Yes | No |
| Marketing Cloud Engagement connector | No | No | No |
| B2C commerce connector | No | No | No |
| Google Cloud storage connector | No | No | No |
| Calculated insights | Yes | Yes | No |
| Identity resolution | Yes | Yes | No |
| Segmentation and activation | Yes | Yes | Yes |