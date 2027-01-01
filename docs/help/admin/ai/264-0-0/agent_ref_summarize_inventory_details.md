---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52ba297b4e9eeb7ff3e68445badfcb5eda19b7c2ec5161a56204aa4c941186b5
title: Inventory Management | Summarize Inventory Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_summarize_inventory_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_summarize_inventory_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 677f63d56b9543f94c4f51acc9407718a5ba0051d2edd2525a7a004251c395b4
description: Summarizes the available inventory for an item at a specific location, including details such as quantity and stock status. The action uses inputs such as product name, inventory location name, and stock status, where stock status values can be shortage, excess, or optimal. Users can provide one or a combination of these inputs to refine the summary.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Inventory Management | Summarize Inventory Details

Summarizes the available inventory for an item at a specific location, including details such as quantity and stock status. The action uses inputs such as product name, inventory location name, and stock status, where stock status values can be shortage, excess, or optimal. Users can provide one or a combination of these inputs to refine the summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> , and <strong>Developer</strong> Editions with the Agentforce for Automotive or Manufacturing add-on or included in Agentforce 1 Automotive and Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Automotive or Manufacturing add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SummarizeInventoryDetails</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>