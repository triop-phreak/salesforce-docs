---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecec799a35e216d487f755c268f1e82afd50634e1af4d47fbf2bde1a1d1e5a18
title: VoiceCallListItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-voicecalllistitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecalllistitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 560fa43dc946d7678a63e4f698e54993e8adf086217aa536864a33ea5f13c912
products:
  - Salesforce Platform
---
# VoiceCallListItem

Represents a single phone number in a prioritized call list.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### CallListId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related call list.

### Ordinal

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The order of the item in the overall call list.

### RelatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the related record.

### State

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Whether the call list item is not called, called, or skipped.

