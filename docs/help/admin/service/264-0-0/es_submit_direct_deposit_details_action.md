---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 842f8c7b1b865ce891955d9c8fdbe3a3869e76090592f64d9af44684297ad323
title: Submit Direct Deposit Details Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_submit_direct_deposit_details_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_submit_direct_deposit_details_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 231562b5f64c315629b0ce2c9a408e1f7821ca785362a51e2d728f6783d176f7
description: Submit an employee's request to update their direct deposit details, such as bank account number, routing number, deposit type, and payment order.
products:
  - Service Cloud
release: "264"
---
# Submit Direct Deposit Details Action

Submit an employee's request to update their direct deposit details, such as bank account number, routing number, deposit type, and payment order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Unlimited</strong> Edition with Employee Service</td></tr></tbody></table>

## Action Details

To use this action, customize it according to your business’s security standards. We recommend configuring your agent to confirm the requester's identity before completing this action on their behalf. See [Maintain Trust with Agentforce Actions](https://help.salesforce.com/s/articleView?id=service.service_agentforce_trusted_private_actions.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SubmitDirectDepositDetails</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Submit Direct Deposit Details</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Inputs</td><td class="slds-cell-wrap" style="vertical-align:top;">Product ID (User needs to update product ID), Country Code, Currency Code, Payment Elections.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Outputs</td><td class="slds-cell-wrap" style="vertical-align:top;">Status Message, Case Reference ID.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>

## Examples of Utterances that Trigger This Action

- "I need to update my direct deposit account details."
- "Set my payroll deposit to Wells Fargo savings account."
- "I want to link my salary direct deposit to my Wells Fargo account, number 5678."