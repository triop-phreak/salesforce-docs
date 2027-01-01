---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bca2c10fca36c3cc33b485d81843a37372297cce6a7e09c9c19ff33b256196c
title: Add a New Input to an Existing Prompt Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_add_new_input.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_add_new_input.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d301a083ae6d5930e4b1fb447d0ae29ef18c9f32a2f67af80741782ef5a7c3a9
description: Add a new object, free text input, or data model object to an existing prompt template.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Add a New Input to an Existing Prompt Template

Add a new object, free text input, or data model object to an existing prompt template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212951e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212951e69 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212951e69 ">
              <p>Prompt Template Manager permission set</p>
              <ul>
                <li>Manage Prompt Templates</li>

                <li>Execute Prompt Templates</li>

              </ul>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Add a new input to an existing prompt template:

1. In the Prompt Builder canvas, click **Properties** ![Add icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/prompt_builder_properties_icon.png).
2. Click **Resources** and then the ![Add icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/prompt_builder_add_icon.png) icon.
3. Select the input type that you want to create and all related details to the input.
4. Deselect **Require when template runs** checkbox to make the input optional.
5. Click **Next**. Add the new input from the Inputs section in Resources to your prompt template.