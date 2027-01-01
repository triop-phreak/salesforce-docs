---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d750cf9c9e4661b1cda41d96910d2cf59ad959b06fb78689f0c0a27cc7dc422e
title: View Performance Insights in Prompt Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_view_performance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_view_performance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33f2ed28b3463df5fc9ebf9a0d96e3db19f5cb3cf64b6f60ec9cecf1bea2656b
description: Evaluate key generation metrics like response time, token usage, and masked values directly in Prompt Builder to understand how your prompt runs.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# View Performance Insights in Prompt Builder

Evaluate key generation metrics like response time, token usage, and masked values directly in Prompt Builder to understand how your prompt runs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69969e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69969e66 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69969e66 ">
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

Use the Performance Insights panel to gain transparency into what processing occurs behind the scenes when you test a prompt template.

1. In the Prompt Builder canvas, create a prompt template.
2. Click **Preview**.
3. If applicable, enter any inputs needed to preview the prompt, and click **Preview**. The Performance Insights panel opens. From the panel, you can view the generation's response time, token usage, and masked values.
4. Click a metric to see a detailed breakdown within the panel.