---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcdbea11fe1c109424c2e8a0ac80690df37cb6d0a537b437bfcc8d0283d1ce6c
title: Education Cloud | Get Learning Program Data (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_ec_get_learning_program_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_ec_get_learning_program_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05a7a7ea3f4740a6a046a28562b5072e85d8fd6390656aabd39a56248dc406d5
description: Use this action to get the learning program data based on the learning program name and academic term ID.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Education Cloud | Get Learning Program Data (Beta)

Use this action to get the learning program data based on the learning program name and academic term ID.

### Required Editions

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_example.png)

Example

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Student Recruitment Agent is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Education add-on or included in Agentforce 1 Education Edition. Requires each user to have the Agentforce for Education add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d213563e84">Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213563e84 ">To use Education Cloud:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213563e84 ">
            <p>Education Cloud Full Access</p>
            <p>OR</p>
            <p>Education Cloud - Limited
              Access</p>
            <p>OR</p>
            <p>Education Cloud for Experience Cloud
              User</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Education Cloud - Guest Access</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d213563e84 ">To use Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d213563e84 ">
            <p>Agentforce Foundations</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Einstein for Education Cloud</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d213563e84 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&amp;type=5&amp;language=en_US" target="_blank">Common User Access for Standard Agent
              Actions</a>.</td>

        </tr>
      </tbody>
    </table>

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetLearningProgram_Data</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr></tbody></table>

## Get Learning Program Data (Beta) and Prompt Templates

This action uses the Get Learning Programs prompt template to provide a list of available learning programs that matches the user's search criteria.