---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb059612189f8c75e727fa53d739562552c8f214d2995015031d6b38b55572d5
title: Financial Services | Create Account Plan Objective
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/copilot_actions_ref_create_accountplanobj.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_create_accountplanobj.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6a6e7711546065682a5a0e7800b0023cabacade45339cf2fc272604e0dae0df
description: Use Agentforce to create account plan objective records for strategic initiatives pursued by a relationship team with a client or a partner.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Financial Services | Create Account Plan Objective

Use Agentforce to create account plan objective records for strategic initiatives pursued by a relationship team with a client or a partner.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Financial Services add-on or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85946e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85946e70 ">To create an account plan objective based on meeting discussion:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85946e70 ">
            <p>Access Banking Relationship Assistance</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Einstein for Financial
              Services</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d85946e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CreateAccountPlanObj</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Create Account Plan Objective</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Considerations

- The action creates records automatically to keep the conversation smooth. If you need user confirmation for record creation, clone the action and add the necessary confirmation steps.