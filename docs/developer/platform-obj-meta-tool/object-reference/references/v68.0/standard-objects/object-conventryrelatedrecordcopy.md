---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36c63c9e4223717c19ac9ca7a243f6561d01d0fa65cbddf18eca7d9abe7614df
title: ConvEntryRelatedRecordCopy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-conventryrelatedrecordcopy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conventryrelatedrecordcopy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: de59c14b9526e483e6d22c0e5e864688b76da0701b731ec0102699b173d1c44b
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

