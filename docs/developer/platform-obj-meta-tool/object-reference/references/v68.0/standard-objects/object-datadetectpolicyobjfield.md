---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f974356e4bd715d9bae8c941e8ddea51b68e4fd36dd9f9eaa9f231fcd754517d
title: DataDetectPolicyObjField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-datadetectpolicyobjfield.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectpolicyobjfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b554223d1c7cf2a80599592e6f1675bcf83496731036b21dbf7135ce1c2aa012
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

