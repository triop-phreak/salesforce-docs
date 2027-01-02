---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66f8485d115fc6a433d97560add3548e22893f7d5194bd73731e196a81a31ac0
title: CustomMsgChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-custommsgchannel.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-custommsgchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be1b880deecd2df32070f1ef7d4d878a20f6bfbdc66c93167363af3b7bcd9961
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

