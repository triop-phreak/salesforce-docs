---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdcf0818a0a37e07c2c18d106876960716be758ed463f4152605726b59855da9
title: Digital Lending | Analyze Estimated Loan Amount
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_digital_lending_analyze_estimated_loan_amount.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_digital_lending_analyze_estimated_loan_amount.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0239dc02a4137f813bf7805748f09623a831c9a89678f243d383fd222cab3630
description: Determines the estimated loan amount based on the monthly payment and loan tenure you provide. The action uses the product list rate of the specified product or a nominal rate to calculate the annual interest rate.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Digital Lending | Analyze Estimated Loan Amount

Determines the estimated loan amount based on the monthly payment and loan tenure you provide. The action uses the product list rate of the specified product or a nominal rate to calculate the annual interest rate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Financial Services Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163870e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163870e67 ">To access Digital Lending and Access Loan Product Assistance template:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163870e67 ">
            <p>DigitalLendingAddOn</p>
            <p>AND</p>
            <p style="margin-bottom:0;">DigitalOriginationAgentforceAddOn</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d163870e67 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">AnalyzeEstimatedLoanAmount</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Analyze Estimated Loan Amount</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr></tbody></table>