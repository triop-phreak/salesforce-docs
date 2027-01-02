---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40740619eaea24e1ed41b1706f31b20830a6504d9e4db172f2706dc5d30aaede
title: ConvEntryRelatedRecordCopy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-conventryrelatedrecordcopy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conventryrelatedrecordcopy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 918f5c0c5b39a2f04f6412d9f0223ff4f43c625d54c709b860326c82e3edd06a
products:
  - Salesforce Platform
---

# ConvEntryRelatedRecordCopy

## Version

Introduced in API version 66.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`

## Fields

### ConversationEntryCopyId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** ConversationEntryCopy
- **Relationship type:** relationship
- **Refers to:** [ConversationEntryCopy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationentrycopy.html)

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The name of the Conv Entry Related Record Copy.

### RelatedRecordId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** RelatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [MessagingSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingsession.html), [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html), [ConversationEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationentry.html), [ConversationEntryCopy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationentrycopy.html)

### RelatedRecordObject

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

