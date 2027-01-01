---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd6ecd4ed30976cc0f5690fd69740fa51fb017a8b75d6e9d4802f9bb0a89818f
title: Forward to Bot/Agent Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_forward_to_bot_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_forward_to_bot_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d52ddbaa5b44a4849c322df2f79c248e9df49c1a13ab313f8f13669fc7787cc7
description: This action hands off customer engagement to either an AI agent or a human agent.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Forward to Bot/Agent Element

This action hands off customer engagement to either an AI agent or a human agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Usage

In Flow Builder, from the elements list, select **Forward conversations to Bot or Agent**. You can also select the **Action** element, then select **Forward to Bot/Agent**.

The configuration options differ depending on the type of agent that you select. For example, if you select a Buyer Engagement agent, you can edit channel settings to override some of the default settings for the agent.

## Considerations

Supported flow types:

- Audience flows
- On-demand flows

## Set Input Values

 
| Input Parameter | Description |
| --- | --- |
| **Label** | Descriptive label for the action. |
| **API Name** | API name for the action. |
| **Description** | Description for the action. |
| **Channel** | The communication channel used by the agent. |
| **Routing Type** | Determines how work is assigned to the agent. You can select your default routing type or a different option. |
| **Agent** | The agent that receives the forwarded conversation. If you don’t see the AI agent that you want to select, make sure it’s active. |
| **Mode** | Determines whether the agent initiates conversations or only manages replies. Initiate Conversation mode is available for Buyer Engagement agents only. |
| **Associated Wait Configuration** | If you select the Manage Replies mode, this setting specifies the Wait Until Event element that occurs before the agent sends a reply. |
| **From Name and Address** | If the channel selection is Email, this is the From address used by the agent. You can edit this setting only if you selected a Buyer Engagement agent and set the Mode to Initiate Conversation. |
| **SMS Code** | If the channel selection is SMS, this is the short or long code used to send messages. |
| **Communication Subscription** | If you select the Initiate Conversation mode, this setting determines whether a potential recipient has given consent to receive the message. |
| **Tone** | Determines how an AI agent expresses your brand personality. |
| **Maximum Attempts** | Determines the number of nudges, or messages, that the agent sends. |
| **Nudge Interval** | Determines how long to wait between messages when the recipient hasn’t responded. |