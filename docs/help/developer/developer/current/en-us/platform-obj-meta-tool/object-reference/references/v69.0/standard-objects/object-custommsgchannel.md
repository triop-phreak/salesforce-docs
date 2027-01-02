---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0fee9982e8cb358a0195f0cf7352cb3b4f4de2b5a4b0e9d4a2e3e2882ed4eff
title: CustomMsgChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-custommsgchannel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custommsgchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c185d7309f07c3dbc27d6c22f7b020884c32c3dee3463251e6010a0e8ff5e12
products:
  - Salesforce Platform
---

# CustomMsgChannel

Represents a custom conversation channel and stores event-driven Messaging settings. Custom conversation channels are implemented for Bring Your Own Channel for Messaging and Bring Your Own Channel for CCaaS Messaging channels.

## Version

Introduced in API version 63.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Access to standard objects requires Salesforce admin privileges or the Customize Application permission.

## Fields

### ChannelDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Specifies the ConversationChannelDefinition for the custom channel.

This field is a relationship field.
- **Relationship name:** ChannelDefinition
- **Relationship type:** relationship
- **Refers to:** [ConversationChannelDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationchanneldefinition.html)

### EventCapabilitiesIsInboundAcknowledgementEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 65.0
- **Description:** Indicates whether the Salesforce admin has enabled read receipts and delivery receipts for inbound messages in the Messaging settings (`true`) or whether the admin hasn’t enabled these inbound acknowledgments (`false`). The default value is `false`, meaning inbound acknowledgments are disabled by default even if supported by the partner. Use this field instead of `HasInboundReceipts`.

### EventCapabilitiesIsProgressIndicatorEnabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 65.0
- **Description:** Indicates whether the Salesforce admin has enabled AI agent progress indicators in the Messaging settings (`true`) or whether the admin hasn’t enabled progress indicators (`false`). The default value is `false`, meaning progress indicators for AI agents are disabled by default even if supported by the partner.

### EventCapabilitiesIsTypingIndicatorDisabled

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 65.0
- **Description:** Indicates whether the Salesforce admin has enabled typing indicators for outbound messages in the Messaging settings (`false`) or whether the admin hasn’t enabled outbound typing indicators (`true`). The default value is `false`, meaning the outbound typing indicators are enabled by default. Use this field instead of `HasTypingIndicator`.

### MessagingChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Specifies the Messaging Channel ID for the custom channel. This field is unique within your organization.

This field is a relationship field.
- **Relationship name:** MessagingChannel
- **Relationship type:** relationship
- **Refers to:** [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html)

