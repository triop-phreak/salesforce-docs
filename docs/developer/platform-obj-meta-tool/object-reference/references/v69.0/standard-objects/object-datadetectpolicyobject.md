---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4c54eda54aad81d43221e20e14ddf95fecbaaa74986b0b7e3b13cea68518026
title: DataDetectPolicyObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datadetectpolicyobject.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectpolicyobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17868fab4eb13b7ca2641095ee3bddf6f97eb6710a5b034686a9131195b5e8f9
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

