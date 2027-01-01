---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c49ef4bf8f39e6c77fe9745c31276e0055e8880dee58c0b5c54f96684e91bbe7
title: Configure the Generated Response Format
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_configure_response.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_configure_response.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa90f361068526308dff6d4cf1ef75bdc4176ca94db7055c5944f874e4bb8389
description: Select JSON or HTML to control the format of generated responses.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Configure the Generated Response Format

Select JSON or HTML to control the format of generated responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106109e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106109e69 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106109e69 ">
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
2. Click **Template Settings**.
3. In the Response section, select the format for the generated response.
4. Click **Save & Preview**.

Each time you click Preview, the LLM generates a new response with the selected format.