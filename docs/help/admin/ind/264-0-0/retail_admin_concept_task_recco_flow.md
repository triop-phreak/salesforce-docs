---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbd0577e84245e558d4e6aca927618559ca5276bc91408de3d6672f5ad20c6b2
title: Understand the Sample Task Recommendation Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_concept_task_recco_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_concept_task_recco_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dbb36e0a1d4bc2ad3304730055d8d64a9feb1ddca2742ea5222d8f455f5b630
description: How does a task-recommendation flow work? This sample demonstrates how to bolster your business goals with task recommendations.
products:
  - Consumer Goods
release: "264"
---
# Understand the Sample Task Recommendation Flow

How does a task-recommendation flow work? This sample demonstrates how to bolster your business goals with task recommendations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

To see the sample flow, in Flow Builder, go to Task Recommendation - Sample Flow. Activate the flow before using it. To activate the flow, open the sample flow, click **Save As**, then click **Activate**. When you create a flow, enable the appropriate settings for objects that you want to use in your flow.

These rules are considered in the sample flow.

- If there’s a promotion for a product, recommend the same set of metrics that were more than {n%} non-compliant during a previous visit to the same store. To execute this rule, you must turn on Einstein Visit Recommendations.
- If there’s an open survey invitation for a store, recommend an In-Store Survey task. To execute this rule, you must turn on Survey Settings.
- If a product in a store is identified as out of stock during a previous visit, recommend the Order Capture task.

#### See Also

- [Flow Limits and Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations.htm&type=5&language=en_US)