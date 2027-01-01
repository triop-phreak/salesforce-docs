---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5de235164b7056e0ecb7ba713981463a5575932e14d4186697f2a1535daa8b27
title: Remove a Template Reference in an Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_remove_template_reference_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_remove_template_reference_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41ac04012441332e0f640fb9df1c8ad86c3bab98d7b86c12862b7439b2259cd2
description: Remove dependencies on a prompt template so you can safely delete or modify the template without breaking other components.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Remove a Template Reference in an Agent

Remove dependencies on a prompt template so you can safely delete or modify the template without breaking other components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d208011e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208011e69 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208011e69 ">
              <p>Prompt Template Manager permission set
              </p>
              <ul>
                <li>Manage Prompt Templates</li>

                <li>Execute Prompt Templates</li>

              </ul>
              <p>
                OR
              </p>
              <p style="margin-bottom:0;">Customize Application permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. For each agent listed, go to Agentforce Builder, and then open the agent.
2. Navigate to the subagent that uses the template.
3. Remove or replace the template reference.
4. Click **Save**, and then click **Publish**.
5. Return to Prompt Builder, and then repeat the steps to open the Delete Template modal.
6. Verify that no references appear.
7. Delete the template version, or update the template as needed.