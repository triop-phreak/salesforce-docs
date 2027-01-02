---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76d80e0cb0a3e07aad6c345774a59eae0e79e0a076ed31ec92e2ba74fdaec239
title: SharingRecordCollectionItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-sharingrecordcollectionitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sharingrecordcollectionitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c01c199d75eb2f0fdb7c1c1fb9512d64f1fc0f35dfb800e7bb7937ca980637d
products:
  - Salesforce Platform
---
# SharingRecordCollectionItem

Represents a single record in a collection of records.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

Record collections are limited to 100 items for each record collection.

## Fields

### CollectionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related record collection.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the record collection item.

### ItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the record collection item.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the record collection item.

