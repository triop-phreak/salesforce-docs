---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66977f7d42cd6aaa942c5b94545c07c73c401fe18de3aa721f7c80f820267546
title: Communications | Create Billing Dispute Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_create_billing_dispute_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_create_billing_dispute_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5c2f8b47f5c6e5a9674d2675dd4f9a8d0f2a3a70c75252a60fe3cdb6af22e4b
description: Creates a case to raise a billing dispute after running the Get Account Record, Get All Invoices, Get Invoice Details, and Get Invoice Charges actions. Check the invoice number and charge for the line item in the invoice that requires a case. After the case is created, the Case Record URL is shown in the conversation.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Communications | Create Billing Dispute Case

Creates a case to raise a billing dispute after running the Get Account Record, Get All Invoices, Get Invoice Details, and Get Invoice Charges actions. Check the invoice number and charge for the line item in the invoice that requires a case. After the case is created, the Case Record URL is shown in the conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Communications add-on or included in Agentforce 1 Communications Edition. Requires each user to have the Agentforce for Communications add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34652e70">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34652e70 ">To use agent actions:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34652e70 ">Einstein for Communications</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d34652e70 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CreateBillDsptCase</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Create Billing Dispute Case</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.comms_agentforce_for_communications_billing_resolution.htm&amp;language=en_US" target="_blank">Agentforce for Communications Billing Resolution</a></td></tr></tbody></table>

## Guidelines and Considerations

- This action is a template containing example information. Customize it to your use case.