---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a479116fc58adcf9b164386b12e44bbc89dd00bac621e5fe8ac67b8fb88a233
title: VoiceCallListItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-voicecalllistitem.md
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

