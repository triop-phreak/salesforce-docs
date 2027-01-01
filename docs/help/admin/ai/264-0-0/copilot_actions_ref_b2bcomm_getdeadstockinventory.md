---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d40b8816d84a1f99041713288353d97365583575d37d7679596ad2b5fe251a5
title: B2B Commerce | Get Dead Stock Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_b2bcomm_getdeadstockinventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_b2bcomm_getdeadstockinventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eccd34708ac82718d68e7af453a3bd28188f0ef08f0e18e6b09081a9d4a8a1dc
description: Identifies products that have not sold within a specified number of days for a given store. Use this action to proactively manage inventory by surfacing slow-moving or stale products, enabling you to implement targeted strategies such as promotional discounts, category reassignments, or inventory clearance to optimize stock levels and improve cash flow. This action requires Salesforce Data Cloud.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# B2B Commerce | Get Dead Stock Inventory

Identifies products that have not sold within a specified number of days for a given store. Use this action to proactively manage inventory by surfacing slow-moving or stale products, enabling you to implement targeted strategies such as promotional discounts, category reassignments, or inventory clearance to optimize stock levels and improve cash flow. This action requires Salesforce Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d174401e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174401e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d174401e77 d174401e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetDeadStockInventory</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant.htm&amp;language=en_US" target="_blank">Agentforce Skills for Merchandising for Commerce</a></td></tr></tbody></table>

#### See Also

- [Agentforce Merchandising for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant.htm&language=en_US)
- [Agentforce for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_agent.htm&language=en_US)