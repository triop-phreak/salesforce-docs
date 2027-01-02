---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c135684400f0a3f7fb36dfa110f95bc7aba231aefccd843134991dcc922c5cf
title: Conversation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-conversation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f947e564c5de36fda8f385ef4e1356f67143cacb94ac1edb24ea782adba0b63a
products:
  - Salesforce Platform
---

# Conversation

Represents a conversation between an end user and an agent.

**note:** This object is available for Einstein Conversation Insights customers whose data is stored natively on the Salesforce Platform. If you turned on Einstein Conversation Insights for the first time starting in Spring ’26, this object is available to query and access using Salesforce tools. For existing ECI customers, data migration and access to related Salesforce Platform objects is scheduled to begin in Summer ’26.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ActiveModalities

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0

### ConversationChannelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 50.0
- **Description:** The record ID of the channel used to initialize the conversation. This can either be a messaging channel for the Messaging product or a call center for the Service Cloud Voice product.

Service Cloud Voice is now Salesforce Voice. You may see references to Service Cloud Voice in Salesforce applications and documentation.
- **Relationship name:** ConversationChannel
- **Relationship type:** polymorphic
- **Refers to:** [CallCenter](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callcenter.html), ConversationChannel, [MessagingChannel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingchannel.html)

### ConversationIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort
- **Description:** A unique identifier generated for the conversation.

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The date and time that a conversation ends.

### EndTimeMilliSecs

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### Label

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The internal name of the conversation. The value can be the Salesforce record ID of the conversation or an auto-incremented number string. If your integration sorts records by Name, use `CreatedDate` instead.

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort
- **Description:** The date and time that a conversation starts.

### StartTimeMilliSecs

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

