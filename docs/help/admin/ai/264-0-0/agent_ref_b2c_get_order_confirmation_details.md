---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2dc3e604fb9428dd0cd0233fdcf5da833e93971700b356bf6e717dcbabb7692
title: B2C Commerce | Get B2C Order Confirmation Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_b2c_get_order_confirmation_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_b2c_get_order_confirmation_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d07b0cb464f4b903e2554ccbc7a1841c95f9fca441c9325f42f5ccc92690c0f8
description: Retrieves order confirmation details for a successfully placed B2C Commerce order. Returns an order summary including items, totals, shipping, and payment information.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# B2C Commerce | Get B2C Order Confirmation Details

Retrieves order confirmation details for a successfully placed B2C Commerce order. Returns an order summary including items, totals, shipping, and payment information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Foundations or <strong>Agentforce 1</strong> Editions. Also requires B2C Commerce.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d220807e70">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220807e73">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d220807e70 d220807e73 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetB2COrderConfirmationDetails</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=cc.b2c_agent_guided_shopping.htm&amp;language=en_US" target="_blank">Shopper Agent for B2C Commerce</a></td></tr></tbody></table>