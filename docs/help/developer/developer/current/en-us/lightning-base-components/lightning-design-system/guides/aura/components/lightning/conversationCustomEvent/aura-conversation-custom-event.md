---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca069106ea6d2713db74118bf62249bf9a91ec5f52d1bdfeb5cb34e066520d82
title: Conversation Custom Event
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/lightning/conversationCustomEvent/aura-conversation-custom-event.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/aura-conversation-custom-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bac028b0705fdc19339f02ef3abf9ae0ba7538f34cad425368131997adb7fce
products:
  - Salesforce Platform
---
# Conversation Custom Event

**`lightning:conversationCustomEvent`**

Indicates receipt of a custom event on a conversation.

**For Use In**

Lightning Experience


**Develop**


The `lightning:conversationCustomEvent` event is triggered when a custom event occurs during a chat.

For more information, see [Events for Chat](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lightning_liveagent_events.htm) in the Salesforce Console Developer Guide.



**Specifications**

## Attributes

| Name       | Description                        | Type   | Default | Required                                     |
| ---------- | ---------------------------------- | ------ | ------- | -------------------------------------------- |
| `data`     | Data attached to the custom event. | string |         |                                              |
| `recordId` | Record ID of the conversation.     | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |
| `type`     | Name of the custom event.          | string |         | ![Yes](https://developer.salesforce.com/media/check.png) |


