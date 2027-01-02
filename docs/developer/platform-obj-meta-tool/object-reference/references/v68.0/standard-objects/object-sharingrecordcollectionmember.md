---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e8d62545516c5924c94e587966dca0cbd511c423d37131695c8817793ac4e57
title: SharingRecordCollectionMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-sharingrecordcollectionmember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sharingrecordcollectionmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3648df608fa91ea49d193d447ed44305d82b69e9e266e15032a37ec6450a01bb
products:
  - Salesforce Platform
---
# SharingRecordCollectionMember

Represents a user with access to a collection of records.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

Record collections are limited to 100 members for each record collection.

## Fields

### AccessLevel

- **Type:** picklist
- **Properties:** Read, Edit
- **Description:** The access level on the related record collection.

### CollectionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related record collection.

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the user or group with access to the record collection.

