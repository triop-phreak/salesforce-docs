---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d40850a3a122bfdc157b813437c6c3355711311fe15e59add8f74d5a62ed0370
title: Conversation Agent Send
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/conversationAgentSend/aura-conversation-agent-send.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-conversation-agent-send.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c5599d7a1021b645efb4470f2fa9ebf89e043719180cad5cc87fd5a6b2029c3
products:
  - Salesforce Platform
---
# Conversation Agent Send

**`lightning:conversationAgentSend`**

Indicates an agent sent a message.

**For Use In**

Lightning Experience


**Develop**


The `lightning:conversationAgentSend` event is triggered when an agent sends a message through the Salesforce console. This event is also triggered when using Enhanced Messaging channels. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.

For more information, see [Events for Chat](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lightning_liveagent_events.htm) in the Salesforce Console Developer Guide.



**Specifications**

## Attributes

| Name        | Description                                                                                | Type   | Default | Required                                     |
| ----------- | ------------------------------------------------------------------------------------------ | ------ | ------- | -------------------------------------------- |
| `content`   | The text of a message in the chat log.                                                     | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `name`      | The name of the agent who is attempting to send the message as it appears in the chat log. | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `recordId`  | Record ID of the conversation.                                                             | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `timestamp` | The date and time the agent attempted to send the chat message.                            | date   |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `type`      | The type of message that was received—for example, agent.                                  | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


