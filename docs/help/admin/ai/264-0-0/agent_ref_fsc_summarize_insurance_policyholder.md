---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97605c247843e0a4ae916fbcd10cf944aebf4be502e6b334e5b4676e42a80166
title: Insurance | Summarize Insurance Policyholder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_fsc_summarize_insurance_policyholder.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_fsc_summarize_insurance_policyholder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ee20859ae248b0499f6c8af9a7e73423086ff0cb7d87a29ab6d3912f3ec4706
description: Retrieves a summary of a policyholder account along with its policy, participant, asset, coverage and claim details.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Insurance | Summarize Insurance Policyholder

Retrieves a summary of a policyholder account along with its policy, participant, asset, coverage and claim details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations, or <strong>Agentforce 1</strong> or <strong>Einstein 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99366e77">Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99366e77 ">To use Financial Services Cloud:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99366e77 ">
            <p>Financial Services Cloud Extension</p>
            <p>OR</p>
            <p>FSC Foundation</p>
            <p>OR</p>
            <p>FSC
              Sales</p>
            <p style="margin-bottom:0;">OR</p>
            <p style="margin-bottom:0;">FSC Service</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99366e77 ">To use Insurance Service Assistance:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99366e77 ">Einstein for Financial Services user permission</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d99366e77 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99366e139">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99366e139 ">To execute actions in Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99366e139 ">Insurance Service Assistance Agent&nbsp;</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SummarizeInsurancePolicyholder</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_agent_intro_fsc.htm&amp;language=en_US" target="_blank">Agentforce for Financial Services: Insurance Service Assistance</a></td></tr></tbody></table>

## SummarizeInsurancePolicyholder and Prompt Templates

Creates a summary of a policyholder account along with its policy, participant, asset, coverage and claim details.

## Guidelines and Considerations

See [Considerations for Agentforce for Financial Services: Insurance Service Assistance](https://help.salesforce.com/s/articleView?id=ind.insurance_summarization_considerations.htm&language=en_US)