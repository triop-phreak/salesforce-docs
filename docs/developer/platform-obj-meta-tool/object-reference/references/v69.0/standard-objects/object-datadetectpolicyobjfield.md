---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d7781363ee39c370ec405bdb07efc6267c55a7f96b3e83371d8160f980b630a
title: DataDetectPolicyObjField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datadetectpolicyobjfield.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectpolicyobjfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68ac1558a8045a495061be287c1804b1fbf2f3edf9cadda7371158ab16ee8de5
products:
  - Salesforce Platform
---

# DataDetectPolicyObjField

Represents an object field of the DataDetect scan policy object to be scanned.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### DataDetectPolicyObjectId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the scan policy object associated with the scan policy object's field.

This field is a relationship field.
- **Relationship name:** DataDetectPolicyObject
- **Relationship type:** masterdetail
- **Refers to:** [DataDetectPolicyObject](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectpolicyobject.html)

### FieldName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Name of the scan policy object field.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Data Detect Policy Object Field.

