---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2535ac2512548698efb2c3cb9469fad41c00576f23c6b5708f53d2030e08231b
title: Get AI-Generated Recommendations Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_get_ai_gen_rcmd.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_get_ai_gen_rcmd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fb835bef4c92cc433b5ab843a124b774bfbe76b68a390563161d15ab9c649a6
description: Get ‌AI-generated recommendations based on the provided context, and then save the recommendations as AI-generated action items. This action is used in the Get AI Recommendations from Call Transcripts flow as part of Agentforce Pipeline Management.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get AI-Generated Recommendations Action

Get ‌AI-generated recommendations based on the provided context, and then save the recommendations as AI-generated action items. This action is used in the Get AI Recommendations from Call Transcripts flow as part of Agentforce Pipeline Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the New Action window, search for AI-Generated Recommendations, and then select **Get AI-Generated Recommendations**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| field | description |
| --- | --- |
| **Context Payload** | Required. The context required to get AI-generated recommendations, in JSON format. |
| **Bot Version ID** | Required. The version ID of the agent. |
| **Agent Bot ID** | Required. The ID of the agent. |
| **Recommendation Limit** | The maximum number of recommendations the invocable action can process and save as AI-generated action items in a single run. |
| **Parent Record ID** | Required. The ID of the parent record that identifies what object to generate recommendations for. |
| **Agent User ID** | Required. The ID of the agent user that owns the AI-generated action item record. |

## Store Output Values

 
| field | description |
| --- | --- |
| **AI-Generated Action Item Record IDs** | The collection of IDs of AI-generated action item records created from AI-generated recommendations. |

## Usage

The Get Opportunity Stage Details action is a part of the Get AI Recommendations from Call Transcripts flow. It’s primarily used with Agentforce Pipeline Management.

## Limitations

This action is limited to usage within a flow. It can’t be invoked through other methods such as Apex, REST API, Agentforce, Prompt Studio, or Einstein Bots. While actions can typically be invoked through frameworks such as InvocableActionService, this specific action is restricted to flows.