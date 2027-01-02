---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6c256998d88c9b8a95f8e845b8544002c3f8d4e51e20b0771636a939ebefafb
title: VoiceMailGreeting2Rep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-voicemailgreeting2rep.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicemailgreeting2rep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9d4aee012cb2d0921269dcd1f174f2f6a9515efdb8ce6201710d67c86e7a63a
products:
  - Salesforce Platform
---
# VoiceMailGreeting2Rep

Represents information about the voicemail message and its associated service rep.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Whether this is the rep's default voicemail message (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** The name of the voicemail message.

### OwnerType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The ownership type of the voicemail message.
- **Possible values:**
  - **Owned** — Owned
  - **Shared** — Shared

### RepId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the rep associated with the voicemail message.

This is a relationship field.
- **Relationship name:** Rep
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Sequence

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The order in which the voicemail message is applied for the rep.

### VoiceMailGreeting2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the related VoiceMailGreeting2 record.

This is a relationship field.
- **Relationship name:** VoiceMailGreeting2
- **Relationship type:** relationship
- **Refers to:** [VoiceMailGreeting2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicemailgreeting2.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [VoiceMailGreeting2RepShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

