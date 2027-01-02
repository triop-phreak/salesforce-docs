---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 824ff365daeb2dae18f9f252ddcdc936cf54cf8d188c1140bf3e4a6b50e1b0ea
title: BuyingCommitteeProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyingcommitteeproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteeproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 036506327130a7ed5b71d1237d0ccd67e86d78c1ebbc9ac6329ec1d99f3c1fcd
products:
  - Salesforce Platform
---

# BuyingCommitteeProduct

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BuyingCommitteeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** BuyingCommittee
- **Relationship type:** masterdetail
- **Refers to:** [BuyingCommittee](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommittee.html)

### IsPrimary

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Buying Committee Product.

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductCategory

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

