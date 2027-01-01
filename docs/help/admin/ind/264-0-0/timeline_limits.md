---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b35ac3b14add8034ba8f50a8f2b1fd1c87fa4af9a1ff6988aafbb868b2fef8b
title: Timeline Considerations and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/timeline_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.timeline_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2125f72dd4c8d77baf4f1193a393f3121b593a63d495c4089ad9cfb0160f68da
description: Limitations are boundaries beyond which features are unavailable, performance is throttled, or usage billing charges are applied. Work with your account executive to find a solution that meets your goals.
products:
  - Industry Solutions
  - Cross Cloud Packages Solutions
release: "264"
---
# Timeline Considerations and Limitations

Limitations are boundaries beyond which features are unavailable, performance is throttled, or usage billing charges are applied. Work with your account executive to find a solution that meets your goals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions with Industry Service Excellence permission set licenses</td></tr></tbody></table>

Understand the objects that Timeline supports.

- Timeline doesn’t support Notes or other objects with a unique user interface for creating and showing records.

Consider these limitations while you use Timeline.

- For optimal timeline performance, limit the Data Cloud data ingestion rate to 2 million records per day.
- For the limit on the total number of concurrent Data Cloud API queries, see [Data Cloud Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&type=5&language=en_US).
- For the Unified Individual data model object, Timeline can show only the Data Cloud data graph events.
- For a Data Cloud data model object, Timeline can show up to 100 engagement events that occurred within the past 30 days.