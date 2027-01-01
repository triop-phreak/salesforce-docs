---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b1929d4698767c4582856a24046f85e99663c1148c50b021611b0a197b6b5d4
title: Developer Edition Limits and Guidelines for Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_limits_and_guidelines_dev_ed.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines_dev_ed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21ec77f34efaa2b7571b9959db1153e15687b97110c4d6958442efd968c10f58
description: Developer Edition orgs with Agentforce and Data 360 have certain limits and guidelines for Data 360 usage.
products:
  - Data 360
release: "264"
---
# Developer Edition Limits and Guidelines for Data 360

Developer Edition orgs with Agentforce and Data 360 have certain limits and guidelines for Data 360 usage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong> Edition</td></tr></tbody></table>

This table is a partial list of limits. For other feature limits and guidelines related to Agentforce in Developer Edition orgs, see [Developer Edition with Agentforce and Data 360](https://help.salesforce.com/s/articleView?id=xcloud.overview_developer_edition_agentforce_datacloud.htm&type=5&language=en_US). For Developer Edition org allocations, see [Salesforce Developer Edition Allocations](https://help.salesforce.com/s/articleView?id=xcloud.overview_limits_developer.htm&type=5&language=en_US).

  
| Feature | Limits and Guidelines | Notes |
| --- | --- | --- |
| Number of data spaces | 1 | The default data space is the only data space available. |
| Total data size limit | 10 GB |   |
| Total number of data models | 300 |   |
| Total number of data streams | 100 |   |
| Total number of data lake objects (DLOs) | 100 | This limit applies to data lake objects created as part of data streams or in a standalone manner. |
| Total number of streaming data transforms per org | 3 |   |
| Maximum number of batch transforms that can be created in an org | 5 |   |
| Maximum number of data model objects | 300 |   |
| Maximum scheduled job frequency per ruleset | 0 | When using Data 360 in a Developer Edition org, ruleset runs aren’t scheduled. Use Run Ruleset to kick off a ruleset job manually. |
| Total number of calculated insights per org | 10 | This limit includes calculated insights in active, inactive, and draft statuses. |
| How often calculated insights are processed | 0 | When using Data 360 in a Developer Edition org, schedules are ignored. Use Publish Now to kick off a refresh manually. |
| Total number of active segments | 25 | An active segment is a created segment with all functionality available. These limits are enforced by the UI. Learn more in [Create a Standard Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&type=5&language=en_US) and [Segment Types and Statuses](https://help.salesforce.com/s/articleView?id=data.c360_a_segment_types_statuses.htm&type=5&language=en_US). |
| Maximum number of scheduled publishes per standard segment per day | 0 | When using Data 360 in a Developer Edition org, segment publishes aren’t scheduled. Use Publish Now to kick off publication manually. |
| Total number of activation targets | 15 | An activation target is information stored for a given activation platform, which is where a segment’s data is sent during the activation process. |
| Total number of identity resolution rulesets per org | 2 |   |
| Total number of data actions per org | 5 |   |
| Total number of queries per day | 1,000, with 2 concurrent queries allowed |   |
| Maximum number of scheduled refreshes per data stream per day | 0 | When using Data 360 in a Developer Edition org, data stream refreshes aren’t scheduled. Use Refresh Now to kick off data ingestion manually. |