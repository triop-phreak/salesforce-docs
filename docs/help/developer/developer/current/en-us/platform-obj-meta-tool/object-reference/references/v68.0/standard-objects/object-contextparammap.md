---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9933f56f32ca240f83c4a9428016e3ba1eb481087a9254f7cc79909fdd8882b4
title: ContextParamMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-contextparammap.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contextparammap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f58cedc72d2944a3f2ed8fbcb4140751221ab2fa5de24ec131879a490e81ad1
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

