---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0175b4b8a9028de098aac1078d9794d77f76236aa8142c246cf46577eace444
title: Send Session Message Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_agent_api_send_session_message.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_agent_api_send_session_message.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 410df665ab9fd5941cd7f91fef05576a628c94c20103337259798dae4f206ec2
description: This action sends a message in a specified session for an AI agent.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Send Session Message Action

This action sends a message in a specified session for an AI agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Required add-on licenses vary by agent type.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View licenses for integrated features.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. Select the **AI Agent API** category. Then, select the **Send Session Message** action.

## Set Input Values

 
| Field | Description |
| --- | --- |
| Message Request Body | Required. An Apex AgentInvAction\_AIAgentAPIV1\_SendMessageRequest record that contains agent data to send a message, including the message to send. |
| Session ID | Required. The ID of the current agent session. |
| Tenant Key ID | Reserved for internal use only. |

## Set Output Values

 
| Set Field | Description |
| --- | --- |
| 200 | Batched response (headless) |
| 400 Exception | Bad request |
| 401 Exception | Access bearer token is missing or invalid |
| 403 Exception | User is forbidden from accessing the resource |
| 404 Exception | Resource not found |
| 422 Exception | Any exception that occurred during the request execution |
| 423 Exception | Server is busy and cannot process the request at this time |
| 429 Exception | Too many requests for the server to handle |
| 503 Exception | Service is unavailable possibly because Apex or flow calls timed out |
| Default Exception | Server is busy and cannot process the request at this time |
| Response Code | The response code associated with the exception message. |

## Usage

This action is available only if the following are true. Otherwise, the action fails.

- Agentforce is enabled.
- The user who runs the flow has the Manage AI Agents permission.
- The specified agent has an active version.

To set the Message Request Body input:

- Create an Apex-defined variable and select the **AgentinvAction\_AlAgentAPIV1\_SendMessageRequest** Apex class.
- Use Assignment elements to set the `message.TextVariable.text` and `message.TextVariable.name` properties. The name property must be set to a context variable.
- Use the AgentinvAction\_AlAgentAPIV1\_SendMessageRequest variable as the Message Request Body input.