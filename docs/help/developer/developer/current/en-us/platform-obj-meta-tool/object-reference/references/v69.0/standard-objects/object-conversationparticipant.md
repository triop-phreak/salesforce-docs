---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 278af0f20e77c3e004cba203c00d964418ee8afbf69ddc2349988baafa7c76bc
title: ConversationParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-conversationparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79f1d3c4fee4f17e49b9fee04272254bd878d9940cd9cf26857510869d07a050
products:
  - Salesforce Platform
---

# ConversationParticipant

Represents an active participant in a conversation. A new ConversationParticipant record is created each time a participant joins a conversation.

**note:** This object is available for Einstein Conversation Insights customers whose data is stored natively on the Salesforce Platform. If you turned on Einstein Conversation Insights for the first time starting in Spring ’26, this object is available to query and access using Salesforce tools. For existing ECI customers, data migration and access to related Salesforce Platform objects is scheduled to begin in Summer ’26.

## Version

Introduced in API version 48.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### AppType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of app used by the participant, such as messaging, chatbot, live_message, agent. The nillable property is available in API version 51.0 and later.

### ConversationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The record ID of the conversation that this participant is part of.
- **Relationship name:** Conversation
- **Relationship type:** relationship
- **Refers to:** [Conversation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversation.html)

### JoinedTime

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** The date and time that a participant joined a conversation.

### JoinedTimeMilliSecs

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### LastActiveTime

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** The date and time that a participant was last active during a conversation.

### LastActiveTimeMilliSecs

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### LeftTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time that a participant left a conversation.

### LeftTimeMilliSecs

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 65.0

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The internal name of the conversation participant record. The value is the Salesforce record ID of the ConversationParticipant record or an auto-incremented number string. If your integration sorts records by Name, use `JoinedTime` instead.

### ParticipantContext

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** An identifier, such as a Facebook page, to add context about this participant.

### ParticipantDisplayName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 50.0

### ParticipantEntityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the record connected to this participant record, such as a Contact, Messaging End User, or User record.
- **Relationship name:** ParticipantEntity
- **Relationship type:** polymorphic
- **Refers to:** AgenticCtxtDecorDefinition, [AiAgent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiagent.html), [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [MessagingEndUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingenduser.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ParticipantKey

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** A value that uniquely identifies this participant.

### ParticipantRole

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The role of this participant in the conversation, such as Agent, End User, or Supervisor.

### SupportedModalities

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0

