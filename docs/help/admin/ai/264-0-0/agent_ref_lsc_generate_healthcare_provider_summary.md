---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c149396b20f2a25befd43b65064e61b207fb01ed569ad6a97bf3e3456a38ff54
title: Life Sciences | Generate Healthcare Provider Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_lsc_generate_healthcare_provider_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_lsc_generate_healthcare_provider_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0cb7f858a64b3dee424fce6b09adabbb1363d05f3839e5a94e0229d9b8b5b73
description: The Generate Healthcare Provider Summary action provides contextual summaries of the latest changes, interactions, and insights related to healthcare provider accounts.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Life Sciences | Generate Healthcare Provider Summary

The Generate Healthcare Provider Summary action provides contextual summaries of the latest changes, interactions, and insights related to healthcare provider accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Life Sciences add-on or included in Agentforce 1 Life Sciences Edition. Requires each user to have the Agentforce for Life Sciences add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" id="d110325e70">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110325e73">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110325e70 ">To execute actions for Account Summarization:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d110325e73 ">
            <p>Life Sciences Key Account Management</p>
            <p>OR</p>
            <p>Life Sciences Field Medical</p>
            <p>OR</p>
            <p>Life Sciences Field Sales Representative</p>
            <p>AND</p>
            <p>Life Sciences Core</p>
            <p>Prompt Template User</p>
            <p>Health Cloud Starter</p>
            <p style="margin-bottom:0;">Access Life Sciences Customer Engagement Agentforce</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110325e70 ">To run flows associated with agent actions: </td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d110325e73 ">
            <p>App Permission: Run Flows</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Grant access to individual flows</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d110325e70 d110325e73 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GenerateHealthcareProviderSum</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">GenerateAccountSum</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_agentforce.htm&amp;type=5&amp;language=en_US" target="_blank">Agentforce for Account Summarization</a></td></tr></tbody></table>

## Guidelines and Considerations

The user interface of this product is available in English only and may not be fully supported in other languages.