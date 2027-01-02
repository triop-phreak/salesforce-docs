---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0c3a8fca72a3443ba554b998da2c1836fa0fe4922ae9ccad975867c55a14e76
title: ContextParamMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contextparammap.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contextparammap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75eca1ee388e6a0d4bdc4fedd4b6a805f476ced769e265a6dbd4bcf7232aea49
products:
  - Salesforce Platform
---

# ContextParamMap

Represents optional context data for a Conversation or a ConversationParticipant.

## Version

Introduced in API version 51.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ContextEntityId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the Conversation or ConversationParticipant record.

This field is a polymorphic relationship field.
- **Relationship name:** ContextEntity
- **Relationship type:** polymorphic
- **Refers to:** [Conversation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversation.html), [ConversationParticipant](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-conversationparticipant.html)

### MapKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The key for the context data.

### MapValue

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The value for the context data.

