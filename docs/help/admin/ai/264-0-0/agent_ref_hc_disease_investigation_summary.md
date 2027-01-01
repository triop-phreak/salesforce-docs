---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 257a41f09bf76caafe885838cc5368b404479718d3224eed3effd1bb5d113fd1
title: Health | Summarize Disease Investigation Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_hc_disease_investigation_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_disease_investigation_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1878a2ae091f3c5ea3499bb6253009fd7b03d96e069bccc4a4f4e5f2fa36bbf9
description: Summarizes a disease investigation, including reported symptoms and onset date, possible exposure sources such as travel history and recent contacts, and any relevant inspection findings or other investigative details.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Health | Summarize Disease Investigation Details

Summarizes a disease investigation, including reported symptoms and onset date, possible exposure sources such as travel history and recent contacts, and any relevant inspection findings or other investigative details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Health add-on or included in Agentforce 1 Health Edition. Requires each user to have the Agentforce for Health add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89871e85">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89871e85 ">To use this action:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89871e85 ">
            <p>Use Disease Surveillance AI Assistive Agent</p>
            <p>AND</p>
            <p>Disease Surveillance AI Assistive
              Agent permission set</p>
            <p>AND</p>
            <p>Prompt Template User</p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;">Data Cloud User</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d89871e85 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent Actions</a>.</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note The user interface of this product is available only in English and may not be fully supported in other languages.

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">DiseaseInvestigationSummary</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Summarize Disease Investigation Details (SummarizeDiseaseIstgnDtl)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action run one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_ds_agentforce_for_public_health.htm&amp;type=5&amp;language=en_US" target="_blank">Agentforce for Public Health</a></td></tr></tbody></table>

## Summarize Disease Investigation Details and Prompt Templates

This action uses the Summarize Disease Investigation Details prompt template to generate a concise, structured summary of a disease investigation.

## Considerations

This action uses a Large Language Model to summarize a disease investigation. We provide explanations and sources to support the model's response where possible, but the summary must always be reviewed by a human to ensure accuracy.