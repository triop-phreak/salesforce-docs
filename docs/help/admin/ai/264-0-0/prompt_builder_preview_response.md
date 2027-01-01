---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 056c1affccb17d1ca6b68843f4fdb0632ca24703f52c4761f6ea32173b45a23e
title: Preview a Generated Response
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_preview_response.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_preview_response.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf68a4747bc923e7bfbf489becb5abdd235eeb03088e7ab9047a26e7be208923
description: In the Response section of your workspace, you can review a response that’s grounded with real Salesforce record data.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Preview a Generated Response

In the Response section of your workspace, you can review a response that’s grounded with real Salesforce record data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d101799e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d101799e63 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d101799e63 ">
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
3. In the Inputs section, select the test data for your merge fields.
4. In the Output section, select Generate Response.

Each time you click Preview, the LLM generates a new response, even if you haven’t changed your prompt template. To ensure that your prompt template yields consistent results, generate multiple responses per record, and then compare the responses.

#### See Also

- [Evaluate the Quality of a Response](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_evaluate_response.htm&release=264.0.0&type=5 "When you preview a generated response, evaluate how well the response meets the goals of the prompt. Make sure that the response is factually accurate and doesn’t contain harmful content or bias.")
- [Troubleshoot Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_troubleshoot.htm&release=264.0.0&type=5 "Solve common prompt template issues.")