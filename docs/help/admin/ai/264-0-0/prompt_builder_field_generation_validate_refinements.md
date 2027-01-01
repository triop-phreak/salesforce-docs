---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10fddbfbf13e2ffe2fa220cb717c8d481137e96d66be04df0526e171ca32f4f4
title: Limit Field Generation Responses to Business-Related Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_field_generation_validate_refinements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_field_generation_validate_refinements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dcaa37150c3fe4785945a9867c08a6eabb62cba6fae376edab5ce12e2ac8a8d
description: By default, field generation follow-up refinement requests aren't validated to ensure relevance to business requests. This means users can make unrelated, non-business requests within the field generation panel, such as "Write a haiku." Use the Validate Field Generation Refinements setting and prompt template to make sure that user follow-up requests stay focused on business use cases and protect your Einstein credits from being spent on unrelated tasks.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Limit Field Generation Responses to Business-Related Activity

By default, field generation follow-up refinement requests aren't validated to ensure relevance to business requests. This means users can make unrelated, non-business requests within the field generation panel, such as "Write a haiku." Use the Validate Field Generation Refinements setting and prompt template to make sure that user follow-up requests stay focused on business use cases and protect your Einstein credits from being spent on unrelated tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d190969e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190969e71 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190969e71 ">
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

1. Turn on the Validate Field Generation Refinements setting.
    1. From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
    2. In the Prompt Builder Settings section, turn on **Validate Field Generation Refinements**.
        
        Field generation refinement follow-up responses are then validated using a Salesforce default model.
2. To customize how field generation responses are refined under this setting, use the Validate Field Generation Refinements prompt template.
    
    With this prompt template, you can change the model used for response refinement or adjust response parameters to better fit your business needs.
    
    1. From Setup, in the Quick Find box, enter Prompt Builder, and select **Prompt Builder**.
    2. Open the **Validate Field Generation Refinements** template.
    3. Click **Save As** | **Save As a New Version**.
    4. Customize the template parameters, model, or prompts as needed.
    5. Save and activate the template.

When the Validate Field Generation Refinements setting is enabled, the Validate Field Generation Refinements prompt template evaluates response refinements for all instances of field generation.

#### See Also

- [Field Generation Prompt Templates in Action](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_templates_in_action_field_gen.htm&release=264.0.0&type=5 "With generative AI-enabled fields, you can get real-time data from across your org without leaving a Lightning page. Generative AI-enabled fields use field generation prompt templates to provide dynamic summaries, descriptions, and more.")