---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 829af3986d69bad84ac390a89fd3926b44e1d75cd29f816a7088b0a7ef0b8707
title: Cancel Agent Engagement Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_cancel_agent_engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_cancel_agent_engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6558c4286789c9c7f7f8f9c10e2fe3ff7b6d48dd93f939fe848267f64b8bee40
description: Cancels an agent’s engagement with a specified target. This action is available in flows running API version 68.0 and later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Cancel Agent Engagement Action

Cancels an agent’s engagement with a specified target. This action is available in flows running API version 68.0 and later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action panel, search for Cancel Agent Engagement, and then select **Cancel Agent Engagement**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| Field | Description |
| --- | --- |
| **Agent Definition ID** | Required. The ID of the agent whose engagement to cancel. |
| **Target ID** | Required. The ID of the target record to remove from the agent. |

## Store Output Values

 
| Field | Description |
| --- | --- |
| **Error Message** | The error message returned when the action can’t cancel the agent engagement. |

## Usage

The Cancel Agent Engagement action is primarily used with Buyer Engagement Agent. This action works with the out-of-the-box flow that Salesforce creates for each version of your agent. The agent must be active. If you build your own flow for an agent, you don’t need this action.

You need the Manage Customer Engagement Agent or Use Customer Engagement Agent user permission and access to Buyer Engagement Agent.