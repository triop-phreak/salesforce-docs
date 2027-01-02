---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a4bd8f3cb31acdfbbf166b0dd1fc20c0f544b6a99c896036c89fa9b8414443f
title: SharingRecordCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sharingrecordcollection.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sharingrecordcollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dba39d9261dab86065c6724110410fe13341f19472f0d8dc015bdd9ee934406f
products:
  - Salesforce Platform
---
# SharingRecordCollection

Represents a collection of records.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

Record collections are limited to 100 items and 100 members for each record collection.

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the record collection.

### GroupId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The group ID of the record collection.

### LastAdded

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when an item was last added to the record collection.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (LastReferencedDate) but not viewed it.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the record collection.

### NumberOfRecords

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** The number of records in the record collection. The limit is 100.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The ID of the record collection owner.

