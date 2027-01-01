---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ad923cd48da2ccb6b9034bd3e8b7b28ce39763a7cc966ed522c1515808eea15
title: Nodes and in Retrieval Limits in Provider Cards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_management_provider_card_nodes_retrieval_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_provider_card_nodes_retrieval_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba3d8cd5d6984eda7c373afe347d8213ae6d5ed119c9c6d29cc9c3c39fa9e7c2
description: Find out about how nodes and retrieval limits are used in the card interface.
products:
  - Life Sciences
release: "264"
---
# Nodes and in Retrieval Limits in Provider Cards

Find out about how nodes and retrieval limits are used in the card interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Nodes

- Nodes represents objects in the ARC graph. A root node is the primary node in the ARC graph. A root node can have several child nodes. Child nodes have a lookup to the root node.
- You can add any object to the root node but you can add the ARC Relationship Graph Lightning App Builder component only on the record page of the object that you select as the root node. To configure cards in Life Sciences Cloud, the root node must be the account object, and the card must be added to the account’s record page.
- A key difference between a pill group and a repeater is that a repeater fetches records (data fields) from only one node (source object) in an element, whereas pill group can fetch records from multiple nodes in an element. For example, in a repeater element, you fetch the specialty name, effective start date, and the date of creation of a healthcare provider’s specialty. In a pill group element, you fetch data about whether the account is a target account (Provider Account Territory Information’s Targeted Account field), key opinion leader (Healthcare Provider’s Classification field), and speaker (Healthcare Provider’s Speaker field).

## Retrieval Limits

- The record retrieval limit indicates the maximum number of records that you can fetch for a node and whether you can use operators for your elements. The retrieval limit also determines whether you can use a pill group or a repeater.
- The record retrieval limit is only available for graphs of type Card View.
- The record retrieval limit doesn’t apply to the root node of a graph, as the graph automatically retrieves the record details of the record page it is added to.
- The pill group can only be applied to the root node and nodes that have the record retrieval limit of 1. The repeater can be applied to records of all nodes, irrespective of the retrieval limit.
- For field items in a pill group type element, you can add visibility conditions for all nodes, regardless of the retrieval limit. However, if the node has retrieval limit of none or more than 1, you can only check whether records were fetched.
- You can use operators to add filter conditions only if the node has a retrieval limit of 1. If a node doesn’t have a record retrieval limit or the limit is more than 1, you can only check whether records were fetched at a section, element, or item level.