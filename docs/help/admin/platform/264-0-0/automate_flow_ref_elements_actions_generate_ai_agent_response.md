---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edf433469b38ed0ba4cac574564ce48868fd59d47c3d57ee50f7d417295ab696
title: AI Agent Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_generate_ai_agent_response.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_generate_ai_agent_response.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1253685735539d067ef07ba38a1dd1651e964f7c9065b7e6c258d4eaf39fb05a
description: Create an AI agent response for the specified user message. The agent must be active.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# AI Agent Actions

Create an AI agent response for the specified user message. The agent must be active.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Required add-on licenses vary by agent type.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View licenses for integrated features.</a></td></tr></tbody></table>

In Flow Builder, add the Run Agent element to your flow. Select the **AI Agent Actions** category. Then, select the name of the agent to create a response with.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Starting in API version 67.0, AI Agent actions are no longer available from the Action element. Use the Run Agent element to work with agents. When you open a flow with an Action element that references an AI Agent action, it automatically appears as the Run Agent element. Your original configuration is preserved.

The API name for each action is prefixed with `generateAIAgentResponse`.

## Set Input Values

 
| Input Parameter | Description |
| --- | --- |
| **Agent Request** | A question or request to send to the agent that generates the output for this action. This field is available in version 1.1.0 and later. |
| **User Message** | A question or request to send to the agent that generates the output for this action. This field is available in version 1.0.0 and earlier. |
| **Session ID** | The ID of the conversation session to send agent responses in. |

## Configure Structured Output

To configure structured output, use the action version 1.1.0 and later.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.825311942959%">
          <col style="width:82.174688057041%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d317281e171">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d317281e174">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d317281e171 "><strong class="uicontrol">Field Name</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d317281e174 ">Required. The unique alphanumeric name for the structured output
              field. The name can’t contain special characters or spaces.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d317281e171 "><strong class="uicontrol">Description</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d317281e174 ">A brief description used with the field name to increase large
              language model (LLM) accuracy.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d317281e171 "><strong class="uicontrol">Data Type</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d317281e174 ">
              <p>Required. The data type of the field. Valid values:</p>
              <ul>
                <li>String</li>

                <li>Number</li>

                <li>Boolean</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d317281e171 "><strong class="uicontrol">Required</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d317281e174 ">Indicates that the LLM must generate a response for this output
              field. Requiring output rows can result in inaccurate or harmful
              responses by the LLM.</td>

          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Field | Description |
| --- | --- |
| **Agent Response** | The unstructured response from the agent. Returns `null` if structured output is configured. |
| **Session ID** | The ID of the conversation session that the agent response is in. |
| **Structured Agent Response** | The structured output from the agent. Returns `null` if no structured output is configured. This field is available in version 1.1.0 and later. |

## Usage

This action is available only if these criteria are met. Otherwise, the action fails.

- Agentforce is enabled.
- The user who runs the flow has the Manage AI Agents permission.
- The specified agent has an active version.

Inputs specific to the selected custom agent action are listed after the Configure Structured Output section.

## Structured Output Usage

Before you configure structured output, confirm the generated label for the Run Agent element. Edit it manually if needed, and then save the flow. The API name populates based on the label.

When you configure structured output, define at least 1 structured output field before you save.

When a custom agent action has configured structured output, Current Structured Output shows the associated structured data type.

For each defined structured output field, two fields are created: one with the defined name and a related, Boolean \_set field. For example, if you defined a structured output field named `summary`, then a Boolean field named `summary_set` is also created.

 
| Variable Value | Description |
| --- | --- |
| True | The field was included in the structured agent response, but it had no set value. |
| False | The field wasn’t included in the structured agent response. |

When a defined structured output returns `null`, use its related \_set field later in the flow to determine why the field is `null`.