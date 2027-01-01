---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c96b062488dc1588e24d902eccf433c26889fe9bac601f7f72f3d2ec49fa5bc
title: Assign Target to Agent Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_assign_target_to_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_assign_target_to_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c57b087a85dfc1a607def32bc9b0a72bdcf8b6b76c4b8e99323481f68690004
description: Assigns a target to an agent for the specified channel and returns the ID of the flow run. This action is available in flows running API version 68.0 and later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Assign Target to Agent Action

Assigns a target to an agent for the specified channel and returns the ID of the flow run. This action is available in flows running API version 68.0 and later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action panel, search for Assign Target to Agent, and then select **Assign Target to Agent**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| Field | Description |
| --- | --- |
| **Agent Definition ID** | Required. The ID of the agent to assign the target to. |
| **Channel Type** | Optional. The channel to assign the target on. Valid values include Email and Text. |
| **Target ID** | Required. The ID of the target record to assign to an agent. |

## Store Output Values

 
| Field | Description |
| --- | --- |
| **Error Message** | The error message returned when the action can’t assign the target to the agent. |
| **Flow Run ID** | The ID of the flow run created to assign the target to the agent. |

## Usage

The Assign Target to Agent action is primarily used with Buyer Engagement Agent. This action works with the out-of-the-box flow that Salesforce creates for each version of your agent. The agent must be active. If you build your own flow for an agent, you don’t need this action.

You need the Manage Customer Engagement Agent or Use Customer Engagement Agent user permission and access to Buyer Engagement Agent.