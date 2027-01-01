---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b45cfabeb4fd23b5b5dcfb407e233148212a9797e08fdc2ba96d508d01f5a050
title: Enable Open Response Language for Prompt Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_enable_automatic_language.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_enable_automatic_language.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c0af44e410f363283c0b4ee4d0c027c4d561d2c86ea29cc63450a33ae8bedbd
description: Use the Automatic toggle to allow the LLM to interpret language directly from your prompt instructions instead of using system-managed language selection.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Enable Open Response Language for Prompt Templates

Use the Automatic toggle to allow the LLM to interpret language directly from your prompt instructions instead of using system-managed language selection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d175964e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d175964e69 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d175964e69 ">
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

1. In Setup, enter Prompt Builder in the Quick Find box, then select **Prompt Builder**.
2. Select an existing prompt template or create a new one.
3. In the Prompt Template Workspace, click the **Template Settings** icon.
4. Scroll to the **Response** section.
5. Find the **Automatic** toggle.
6. Disable the Automatic toggle to enable Open Response Language mode.
7. Click **Save & Preview**.