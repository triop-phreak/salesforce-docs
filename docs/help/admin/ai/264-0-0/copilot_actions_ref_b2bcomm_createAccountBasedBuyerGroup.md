---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f7b03b17b64c39d1ebbb14d107de35b3b771e625722db039fdaad588149bfdd
title: B2B Commerce | Create Account Based Buyer Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_b2bcomm_createAccountBasedBuyerGroup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_b2bcomm_createAccountBasedBuyerGroup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a72abbe7ee07da4c965120b7bf5271cae4c39bf3c0539b02ff9e46f814ef9870
description: Creates an account-based buyer group for a store. Use this action to save a new buyer group with the AccountBased role, link it to the specified web store, and return a Setup Complete card that previews the buyer group and includes its ID so the agent can offer to configure access. Buyer group membership is configured separately and is outside the scope of this action.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# B2B Commerce | Create Account Based Buyer Group

Creates an account-based buyer group for a store. Use this action to save a new buyer group with the AccountBased role, link it to the specified web store, and return a Setup Complete card that previews the buyer group and includes its ID so the agent can offer to configure access. Buyer group membership is configured separately and is outside the scope of this action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d221040e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221040e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d221040e77 d221040e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">createAccountBasedBuyerGroup</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant.htm&amp;language=en_US" target="_blank">Agentforce Merchandising for B2B Commerce</a></td></tr></tbody></table>