---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16f309d317bab5c5657c67ced325c5209d637d2a9fb54138cd45ef3ab03bd348
title: DataDetectPolicyObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-datadetectpolicyobject.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectpolicyobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a63afa21058d7201437be2ba6143008db9671e1bb3911a07e7f615c82a49f59f
products:
  - Salesforce Platform
---
# DataDetectPolicyObject

Represents an object of the DataDetect scan policy to be scanned.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### DataDetectPolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the scan policy associated with this scan policy object.

This field is a relationship field.
- **Relationship name:** DataDetectPolicy
- **Relationship type:** masterdetail
- **Refers to:** [DataDetectPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectpolicy.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the scan policy object.

### ObjectReference

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Name of the scan policy object to be scanned.

