---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bd93055cac3964de001a1d2686e6507b116bd9de2c50c21fdf785e866fc8876
title: Manufacturing | Summarize Inventory Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_mfg_summarize_inventorydetails.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_summarize_inventorydetails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40ce73fb4e8d5c30fb13d01df582ae56fb0d81a3deff43a78d470ad5f3b2c9e7
description: Summarizes the available inventory for an item at a specific location, including details such as quantity and stock status. The action uses inputs such as product name, inventory location name, and stock status, where stock status values can be shortage, excess, or optimal. Users can provide one or a combination of these inputs to refine the summary.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manufacturing | Summarize Inventory Details

Summarizes the available inventory for an item at a specific location, including details such as quantity and stock status. The action uses inputs such as product name, inventory location name, and stock status, where stock status values can be shortage, excess, or optimal. Users can provide one or a combination of these inputs to refine the summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Manufacturing add-on or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SummarizeInventoryDetails</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>