---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 407b328bd42c30b75d8de415ea6d9a60378efcd742ec0454f6961bb1bc03b5b4
title: Preview a Resolved Prompt
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_preview_resolved_prompt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_preview_resolved_prompt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13451e7802003d33d8488f28043ca9f7240ad01af970b825a7f0a2079a62939b
description: In the Resolved Prompt section of your workspace, you can review a prompt that’s grounded with real Salesforce record data.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Preview a Resolved Prompt

In the Resolved Prompt section of your workspace, you can review a prompt that’s grounded with real Salesforce record data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34449e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e66 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34449e66 ">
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

1. Create a prompt template with merge fields.
2. Click **Preview Settings**.
3. In the Inputs section, select test data for your merge fields.
4. In the Display section, click **Display Resolution**.
5. Click **Preview**.

Each time you click Preview, the prompt is displayed with the grounding data that was selected in the Preview Settings. To ensure your prompt template yields your expected results, modify the prompt template and preview again before sending the prompt template (with masked data) to the LLM.

#### See Also

- [Evaluate the Quality of a Response](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_evaluate_response.htm&release=264.0.0&type=5 "When you preview a generated response, evaluate how well the response meets the goals of the prompt. Make sure that the response is factually accurate and doesn’t contain harmful content or bias.")