---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbf7906c3fc9bfe07835764ea8b487726b3068c89209e8dd4b8e3650950b9810
title: Financial Services | Create Case for Transfer Funds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_fsc_create_case_transfer_funds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_create_case_transfer_funds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b3a86e742dc8ace3d8edb47f6183c47941b77c091e45d45ec9c3c7d672c18b1
description: Creates a case to transfer funds between the customer’s financial accounts. Supports transfers between internal-to-internal accounts, external-to-internal accounts, and internal-to-external accounts, including Own Account Transfers, Loan Payments, and Credit Card Payments.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Financial Services | Create Case for Transfer Funds

Creates a case to transfer funds between the customer’s financial accounts. Supports transfers between internal-to-internal accounts, external-to-internal accounts, and internal-to-external accounts, including Own Account Transfers, Loan Payments, and Credit Card Payments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Financial Services Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d213922e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213922e67 ">To use Financial Services Cloud:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213922e67 ">
            <p>Financial Services Cloud Extension</p>
            <p style="margin-bottom:0;">OR</p>
            <p style="margin-bottom:0;">FSC Service</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d213922e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">CreateCaseForTransferFunds</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Integration Procedure</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">TransferFundsToOwnAccount_CreateCase</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>