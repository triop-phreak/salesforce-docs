---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2450b3b0d9136df7591e118754a04712a512ecde64bde4bec8d6de1b5db6f832
title: Send Sales Management Agent Notification in Slack Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_send_sales_agent_ntfcn_in_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_send_sales_agent_ntfcn_in_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47baa89ab12622d2fee8b5e9617e3142ed53eeb83f94e027765f772fe2c2906c
description: Sends notifications from the Sales Management Agent to a user in Slack. This action is available in flows running API version 65.0 and later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send Sales Management Agent Notification in Slack Action

Sends notifications from the Sales Management Agent to a user in Slack. This action is available in flows running API version 65.0 and later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action panel, search for Slack, and then select **Send Sales Management Agent Notification in Slack**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| Field | Description |
| --- | --- |
| **Additional Instructions** | Optional. Additional instructions for the agent to follow when posting Slack notifications. |
| **AI-Generated Action Item ID** | Required. The ID of the AiGenActionItem record. |
| **User ID** | Optional. The ID of the user to send the Slack notification to. If not provided, the notification is sent to the related opportunity owner. |

## Store Output Values

 
| Field | Description |
| --- | --- |
| **Agent Response** | The response from the Agentforce agent. |
| **Session ID** | The Agentforce agent session ID. |

## Usage

This action is primarily used with Agentforce Sales Management flows.

## Limitations

This action is limited to usage within autolaunched flows. It can’t be invoked through screen flows, schedule-triggered flows, or record-triggered flows, or through other methods such as Apex, REST API, or Prompt Studio.