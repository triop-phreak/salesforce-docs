---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6181cbb492e5f02c479cff6d476f4f418a3f3510d843b94368f71a55dfb09fe
title: B2B Commerce | Update Buyer Group Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_b2bcomm_UpdateBuyerGroupDetails.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_b2bcomm_UpdateBuyerGroupDetails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd06107bbc63f66b3f6aa54bdd935b97b78ce23b67ae6ccc2c26863a4acbead8
description: Reconciles the buyer group's linked members, entitlement policies, price books, and promotion segments to exactly match the merchant's finalized selections for each type provided, and returns a confirmation or error message.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# B2B Commerce | Update Buyer Group Details

Reconciles the buyer group's linked members, entitlement policies, price books, and promotion segments to exactly match the merchant's finalized selections for each type provided, and returns a confirmation or error message.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d234408e77">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d234408e80">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d234408e77 d234408e80 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">updateBuyerGroupDetails</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_agent_merchant.htm&amp;language=en_US" target="_blank">Agentforce Merchandising for B2B Commerce</a></td></tr></tbody></table>