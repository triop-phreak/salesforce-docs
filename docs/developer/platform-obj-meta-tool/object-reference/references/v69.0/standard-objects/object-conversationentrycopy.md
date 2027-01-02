---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f200580556d8ebed9f0d9a21fbc4bc5bcf2b7dd828274af59808d1bf7a7d956
title: ConversationEntryCopy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-conversationentrycopy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationentrycopy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48f329cdca48be8958eb6cb5d1fcdce7f700285f807ece8fa4ebda1102290b21
products:
  - Salesforce Platform
---

# ConversationEntryCopy

## Version

Introduced in API version 66.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`

## Fields

### ClientDuration

- **Type:** long
- **Properties:** Filter, Group, Nillable, Sort

### ClientTimestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### ConversationEntryIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### ConversationId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** Conversation
- **Relationship type:** relationship
- **Refers to:** [Conversation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversation.html)

### ConversationParticipantId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ConversationParticipant
- **Relationship type:** relationship
- **Refers to:** [ConversationParticipant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationparticipant.html)

### EntryPayload

- **Type:** textarea
- **Properties:** Nillable

### EntryType

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort

### Language

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The combined language and locale ISO code, which controls the language of the Conversation Entry Copy.

### Modality

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Conversation Entry Copy.

### ParentConvEntryCopyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ParentConvEntryCopy
- **Relationship type:** relationship
- **Refers to:** [ConversationEntryCopy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationentrycopy.html)

### TranscriptedTimestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort

### Version

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### VisibilityStrategy

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

