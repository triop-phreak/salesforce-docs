---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7d685850e9ea5d2b1e11b940898df0e0a5527d96864103b1d09eb040647d55b
title: CustomMsgChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-custommsgchannel.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-custommsgchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53a20ea2a62db0939cfbcffb860b9b6f5476b4528fe60a04e5e14ede214ab361
products:
  - Salesforce Platform
---
# CustomMsgChannel

Represents a custom conversation channel and stores event-driven Messaging settings. Custom conversation channels are implemented for Bring Your Own Channel for Messaging and Bring Your Own Channel for CCaaS Messaging channels.

## Version

Introduced in API version 63.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### ChannelDefinitionId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Specifies the ConversationChannelDefinition for the custom channel.

This field is a relationship field.
- **Relationship name:** ChannelDefinition
- **Relationship type:** relationship
- **Refers to:** [ConversationChannelDefinition](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-conversationchanneldefinition.html)

### EventCapabilitiesIsInboundAcknowledgementEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Filter, Update
- **Introduced:** API version 65.0
- **Description:** Indicates whether the Salesforce admin has enabled read receipts and delivery receipts for inbound messages in the Messaging settings (`true`) or whether the admin hasn’t enabled these inbound acknowledgments (`false`). The default value is `false`, meaning inbound acknowledgments are disabled by default even if supported by the partner. Use this field instead of `HasInboundReceipts`.

### EventCapabilitiesIsProgressIndicatorEnabled

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Filter, Update
- **Introduced:** API version 65.0
- **Description:** Indicates whether the Salesforce admin has enabled AI agent progress indicators in the Messaging settings (`true`) or whether the admin hasn’t enabled progress indicators (`false`). The default value is `false`, meaning progress indicators for AI agents are disabled by default even if supported by the partner.

### EventCapabilitiesIsTypingIndicatorDisabled

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Filter, Update
- **Introduced:** API version 65.0
- **Description:** Indicates whether the Salesforce admin has enabled typing indicators for outbound messages in the Messaging settings (`false`) or whether the admin hasn’t enabled outbound typing indicators (`true`). The default value is `false`, meaning the outbound typing indicators are enabled by default. Use this field instead of `HasTypingIndicator`.

### MessagingChannelId

- **Type:** ID
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort

