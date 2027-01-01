---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 407b2729081ef923934c7c45075ef5e45e328da47cd64c26af6871c9416fb3c2
title: Territory Type Priority
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_territory_type_priority.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_territory_type_priority.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c575e6bab81c86a0c9be75ca0bb19cf4794f843a2334f8375c6578cf0967e785
description: Specifying and managing territory type priority information helps you choose the appropriate territory type for territories you create or edit. You create your own priority scheme. For example, 001 can indicate that a territory type is the highest priority or the lowest. Make sure that your scheme can scale as you add more territory types.
products:
  - Sales Cloud
release: "264"
---
# Territory Type Priority

Specifying and managing territory type priority information helps you choose the appropriate territory type for territories you create or edit. You create your own priority scheme. For example, 001 can indicate that a territory type is the highest priority or the lowest. Make sure that your scheme can scale as you add more territory types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

When you create a territory, you select a territory type from the Territory Type lookup field. From the lookup, you can view the territory type’s assigned priority.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_example.png)

Example Your organization uses territory type priority to reflect your sales strategy for the year. Your organization expects more opportunities within the US east coast than the US west coast in the coming year, so the East Coast territory type is assigned priority 001 and the West Coast territory type is assigned 005. These priority assignments help those creating territory records make the right territory type choice. At mid-year, you project unexpected growth opportunities in the Great Lakes region, so you create a territory type called Great Lakes and assign it priority 003 to reflect the change in your sales strategy.

#### See Also

- [Territory Type](https://help.salesforce.com/s/articleView?id=sales.tm2_territory_type.htm&release=264.0.0&type=5 "Territory types help you organize your territories by key characteristics important to your company. Every territory you create has a territory type. Territory types are used for organizing and creating territories only. They don’t appear on territory model hierarchies.")