---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36424874ac4a5f3d526dcf7dfc341692f271bd513c08446eb84ed8cd2f543c09
title: Education Cloud | Get Fee Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_ec_get_fee_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_ec_get_fee_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7e74d89dcf8910f34adde18500234e257ad6cd728ad380428d76528e60f8187
description: Retrieves the details of how a fee was calculated for a specified order details ID and order item ID. The action explains what the fee covers and any policies relevant to the calculation.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Education Cloud | Get Fee Details

Retrieves the details of how a fee was calculated for a specified order details ID and order item ID. The action explains what the fee covers and any policies relevant to the calculation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Education add-on or included in Agentforce 1 Education Edition. Requires each user to have the Agentforce for Education add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130816e70">Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130816e70 ">To use Education Cloud:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130816e70 ">
            <p>Education Cloud Full Access</p>
            <p>OR</p>
            <p>Education Cloud - Limited
              Access</p>
            <p>OR</p>
            <p>Education Cloud for Experience Cloud User</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Education
              Cloud - Guest Access</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130816e70 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130816e70 ">
            <p>Agentforce Foundations</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Einstein for Education Cloud</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d130816e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetFeeDetails</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Invocable Action</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>