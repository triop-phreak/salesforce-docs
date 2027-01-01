---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9009a803d20d265b423437194adb336c2202c03b7f0ac0f91359860923633d0
title: Enable Global Language Support in Prompt Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_enable_global_lang.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_enable_global_lang.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 666788198d7a1fbdbc9de54fb989e4ec68afcd6a4d33943ef6b8b80a10a43d50
description: Enable, manage, and test global language settings for your prompt templates.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Enable Global Language Support in Prompt Builder

Enable, manage, and test global language settings for your prompt templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92508e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92508e67 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92508e67 ">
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

1. In Setup, in the Quick Find box, enter Einstein Setup.
2. Turn on **Global Language Support for Prompt Builder**.
3. To test language output in Prompt Builder, enter Prompt in the Quick Find box in Setup, and then select **Prompt Builder**.
4. Select an existing prompt template or create a new one.
5. In the Prompt Template Workspace, click ![Template Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/prompt_builder_template_settings.png) to open Template Settings.
6. Scroll down to the Response section and click **Allowed Languages** to see all available Prompt Builder global languages.

#### See Also

- [Supported Languages in Prompt Template Responses](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_localize_responses.htm&release=264.0.0&type=5 "A prompt template can use any language that Prompt Builder offers. Supported languages are optimized for business-appropriate phrasing and are integrated with the Einstein Trust Layer to use its data masking and toxicity scoring features.")
- [Configure Language Selection for Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_single_template_languages.htm&release=264.0.0&type=5 "Manage which languages your prompt template can generate in and how the language is selected. Configure system-managed language selection based on user and org settings, or enable instruction-driven language selection where the LLM interprets response language directly from prompt instructions.")