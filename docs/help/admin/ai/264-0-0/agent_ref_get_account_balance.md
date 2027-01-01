---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16f89e040adc740a5695f6e9a9fb85dba1e03f78b3f0c17345b557bb70b76243
title: Communications | Get Account Balance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_get_account_balance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_account_balance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 813e4b1963a8d50211828cd61f5c4c6ca95bae94ab611acdbba5018b7f19328e
description: Fetches and shows the balance and service details for a given account number whenever the user requests their account balance.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Communications | Get Account Balance

Fetches and shows the balance and service details for a given account number whenever the user requests their account balance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Communications add-on or included in Agentforce 1 Communications Edition. Requires each user to have the Agentforce for Communications add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98790e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98790e70 ">To use agent actions:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98790e70 ">Einstein for Communications</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d98790e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetAccountBalance</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Prompt</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Get Account Balance</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.comms_agentforce_for_communications_billing_resolution.htm&amp;language=en_US" target="_blank">Agentforce for Communications Billing Resolution</a></td></tr></tbody></table>

## Get Account Balance and Prompt Templates

This agent action calls the Get Account Balance prompt template for extracting the account balance and related details associated with billing using a list of services or assets and their individual balances.

## Guidelines and Considerations

- This action is a template containing example information. Customize it to your use case.