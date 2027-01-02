---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3373e5fb86053c5c9d331917bebe84e33748fe62f5c0773312bf4fabf8958606
title: DataDetPlcySstvDataCatg
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-datadetplcysstvdatacatg.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetplcysstvdatacatg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3df49b994a57960ce1966ab0e129a66406743d8b1f6c4d9a100ef6d0a5eac623
products:
  - Salesforce Platform
---

# DataDetPlcySstvDataCatg

Represents the sensitive data categories that the DataDetect scan policy is required to scan.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DataCategory

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Sensitive data category associated with the scan policy.

### DataDetectPolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the scan policy associated with the sensitive data category.

This field is a relationship field.
- **Relationship name:** DataDetectPolicy
- **Relationship type:** masterdetail
- **Refers to:** [DataDetectPolicy](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-datadetectpolicy.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the sensitive data category.

