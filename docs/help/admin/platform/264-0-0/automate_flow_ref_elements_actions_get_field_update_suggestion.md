---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52e68b6ebf8741c6c3bde8e16aafcdd7a048b6a1f2b415effa005981281215b9
title: Get or Execute Field Update Suggestion Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_get_field_update_suggestion.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_get_field_update_suggestion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c06c72b2f30663bca654bb3eb234b808f1e1654fb80844df847b2ebf376ad021
description: Enqueue requests to get a field update suggestion from a field generation prompt template, or update a field based on a generated suggestion if the agent is configured to make updates autonomously. This action is used in the Process Field Update Suggestions flow as part of Agentforce Pipeline Management.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get or Execute Field Update Suggestion Action

Enqueue requests to get a field update suggestion from a field generation prompt template, or update a field based on a generated suggestion if the agent is configured to make updates autonomously. This action is used in the Process Field Update Suggestions flow as part of Agentforce Pipeline Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, search for Field Update Suggestion, and then select **Get or Execute Field Update Suggestion**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d270733e86">field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d270733e89">description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d270733e86 "><strong class="uicontrol">Agent User ID</strong></td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270733e89 ">Required. The ID of the agent user calling this invocable action.</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d270733e86 ">
              <strong class="uicontrol">Field API Names</strong>
            </td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270733e89 ">
              <p>Required. The API names of the fields to update.</p>
              <p>When the Update Fields Autonomously
                setting is turned on, only fields specified in this parameter are updated.</p>
              <p style="margin-bottom:0;">When the
                Update Fields Autonomously setting is turned off, specify the field in both this parameter
                and the fieldApiNameForCustomAutonomousUpdates parameter for it to be updated
                automatically.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d270733e86 "><strong class="uicontrol">Field AI Names for Custom Autonomous Updates</strong></td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270733e89 ">
              <p>Optional. The API names of the fields to update when the Update Fields Autonomously
                setting is turned off. </p>
              <p>Use this parameter if you want more granular control over
                automatic updates to fields.</p>
              <p style="margin-bottom:0;">Specify the field in both this parameter and the
                fieldApiNames parameter for it to be updated automatically. You can specify up to 5 fields.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d270733e86 ">
              <strong class="uicontrol">Prompt Template API Names</strong>
            </td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270733e89 ">The API names of the field generation prompt templates to use for the field update.
              You can specify up to 5 prompt templates.</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d270733e86 ">
              <strong class="uicontrol">Record ID</strong>
            </td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d270733e89 ">Required. The record IDs to retrieve data for.</td>

          </tr>
        </tbody>
      </table>

## Store Output Values

 
| field | description |
| --- | --- |
| **Current LLM Usage** | The number of Large Language Model (LLM) calls used by this instance of the invocable action. |
| **Daily LLM Limit** | The number of LLM calls that can be made by the invocable action within a 24-hour period. |
| **Enqueued Status** | A string indicating whether the invocable action request was successfully enqueued for processing. |

## Usage

The Get or Execute Field Update Suggestion action is a part of the Process Field Update Suggestions flow. It’s primarily used with Agentforce Pipeline Management.

## Limitations

This action is limited to usage within a flow. It can’t be invoked through other methods such as Apex, REST API, Agentforce, Prompt Studio, or Einstein Bots. While actions can typically be invoked through frameworks such as InvocableActionService, this specific action is restricted to flows.