---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74a11c9b657031a848422905dd53c161c5bb85dfc192e5da508afd3ec4ed98bc
title: Conversation Chat Ended
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/conversationChatEnded/aura-conversation-chat-ended.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-conversation-chat-ended.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: beb47ab931d894bc016893c0fd0747ac02659e772c7cdf1f01caa418b8b660f2
products:
  - Salesforce Platform
---
# Conversation Chat Ended

**`lightning:conversationChatEnded`**

Indicates a conversation has ended.

**For Use In**

Lightning Experience


**Develop**


The `lightning:conversationChatEnded` event is triggered when an active chat ends or an agent leaves a chat conference. This event is also triggered when using Enhanced Messaging channels. To work with Enhanced Messaging channels, the session must be active and the Enhanced Conversation Component must be visible on the page.

For more information, see [Events for Chat](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lightning_liveagent_events.htm) in the Salesforce Console Developer Guide.



**Specifications**

## Attributes

| Name       | Description                    | Type   | Default | Required                                     |
| ---------- | ------------------------------ | ------ | ------- | -------------------------------------------- |
| `recordId` | Record ID of the conversation. | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


