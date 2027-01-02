---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79b5ad26878c16ce68944516f6df360a8e76e281602f20c0bbfcf1912c80eeaf
title: ConversationEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-conversationentry.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 602c2254becfca09c0913098b7f0475763c929379487cc890bd2b6b0b27abedc
products:
  - Salesforce Platform
---

# ConversationEntry

Represents a message or event in a voice call or messaging session. The schema on this page only applies to conversation entries for legacy chat. Refer to the ConversationEntry (Off-Core) schema in the [Messaging Object Model](https://developer.salesforce.com/docs/service/messaging-object-model/guide/overview.html) guide to see the ConversationEntry schema for Enhanced Channels.

## Version

Introduced in API version 43.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To use the ConversationEntry object, enable the Access Conversation Entries user permission, which is available in API version 50.0 and later. Earlier versions do not require permissions.

## Fields

### ActorId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the author. The possible values can be `null` or any ID in the following domain set:

- `BotDefinition`
- `LiveChatVisitor`
- `MessagingEndUser`
- `User`

This is a polymorphic relationship field.
- **Relationship name:** Actor
- **Relationship type:** polymorphic
- **Refers to:** AgenticCtxtDecorDefinition, [AiAgent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aiagent.html), [BotDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-botdefinition.html), [ConversationParticipant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationparticipant.html), [LiveChatVisitor](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechatvisitor.html), [MessagingEndUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingenduser.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ActorName

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The name of the author sending the message or event.

### ActorType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The author of this entry in the chat history. The valid values include:
- **Possible values:**
  - **Agent** — Agent
  - **Bot** — Bot
  - **EndUser** — EndUser
  - **Supervisor** — Supervisor
  - **System** — System

### ClientDuration

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The length in milliseconds for the entry. This field is used with voice messages and other applicable use cases. This value may be 0 if not set by the client.

### ClientTimestamp

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The timestamp sent by the client when it generated the entry.

### ConversationEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ConversationEntity
- **Relationship type:** relationship
- **Refers to:** [Conversation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversation.html)

### ConversationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The MessagingSession ID this entry belongs to.

This is a polymorphic relationship field.
- **Relationship name:** Conversation
- **Relationship type:** polymorphic
- **Refers to:** [Conversation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversation.html), [LiveChatTranscript](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechattranscript.html), [MessagingSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingsession.html), [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html)

### EntryEndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** The timestamp that this entry ended in the chat history.

### EntryTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort
- **Description:** The timestamp of this entry in the chat history.

### EntryTimeMilliSecs

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The milliseconds value for the time when an entry was received by the server. Note that the related `EntryTime` field does not provide millisecond accuracy.

### EntryType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of entry in the chat history. Can be a message (`text`) or an event. The possible values include:
- **Possible values:**
  - **Text** — Text
  - **AdminOptedIn** — AdminOptedIn
  - **AdminOptedOut** — AdminOptedOut
  - **BotEscalated** — BotEscalated
  - **ChatbotClosedIdleSession** — ChatbotClosedIdleSession
  - **ChatbotEndedChatByAction** — ChatbotEndedChatByAction — Conversation ended by automated action
  - **ChatbotEndedTransferNotConfigured** — ChatbotEndedTransferNotConfigured — Conversation ended because transfer fail is not configured
  - **ChatbotEstablished** — ChatbotEstablished
  - **ChatbotNotEstablished** — ChatbotNotEstablished
  - **EndUserOptedIn** — EndUserOptedIn
  - **EndUserOptedOut** — EndUserOptedOut

### HasAttachments

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 44.0
- **Description:** Indicates whether a message has attachments associated with it (`true`) or not (`false`).
- **Default value:** false

### Message

- **Type:** textarea
- **Properties:** Create, Nillable
- **Description:** The message or event sent by the author. In ConversationEntry records for enhanced Messaging channels or Messaging for In-App and Web, the Message field is blank due to data storage differences from standard channels.

### MessageDeliverTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Unused field reserved for future use.

### MessageIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort
- **Introduced:** API version 47.0
- **Description:** The unique ID for the message. Maximum size is 36 characters.

### MessageReadTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Unused field reserved for future use.

### MessageSendTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** Unused field reserved for future use.

### MessageStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the message sent by the author. The valid values include:
- **Possible values:**
  - **Delivered** — Delivered
  - **Error** — Error
  - **Pending** — Pending
  - **Read** — Read
  - **Sent** — Sent

### MessageStatusCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Description:** The code associated with a message status. `MessageStatusCode` is only populated when a message is undeliverable

### Seq

- **Type:** int
- **Properties:** Create, Filter, Group, Sort
- **Description:** The sequence position of this entry in the chat history.

### ServerReceivedTimestamp

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The timestamp recorded when the server received the entry. This is a unique value and is used for ordering. This value can also be referred to as the “transcripted timestamp.” This field is available in API version 51.0 and later.

## Usage

**important:** The schema on this page only applies to conversation entries for legacy chat. The legacy chat product is in maintenance-only mode, and we won't continue to build new features. Refer to the ConversationEntry (Off-Core) schema in the [Messaging Object Model](https://developer.salesforce.com/docs/service/messaging-object-model/guide/overview.html) guide to see the ConversationEntry schema for Enhanced Channels.

In standard SMS, WhatsApp, and Facebook Messenger channels, a ConversationEntry record is created for each message sent by a messaging end user or an agent, bot, or automation. Each ConversationEntry record is associated with a MessagingSession record, which represents the interaction between the messaging end user and the business. Access and work with ConversationEntry records like any standard object. You can report on messaging activity and track the conversation workflow end to end. You can also download or delete transcripts, redact sensitive text, and customize your workflows with solutions built on the ConversationEntry object.

In enhanced Messaging channels, Messaging for In-App and Web, and Service Cloud Voice ("enhanced channels"), inbound and outbound messages are processed in one of two ways depending on your location.

- A ConversationEntry record is created but the `Message` field is blank, or
- No ConversationEntry record is created.

To get the fullest picture of conversations in enhanced channels, use Data Cloud, the Connect REST API, or the Conversation Transcript Export tool to access transcripts. See [Accessing Messaging and Voice Conversation Data](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_access.htm&type=5).

**note:** ConversationEntry records aren’t created until the messaging session ends and the agent closes the session tab. One exception is for the first message in any standard messaging session, whose ConversationEntry record is created immediately.

