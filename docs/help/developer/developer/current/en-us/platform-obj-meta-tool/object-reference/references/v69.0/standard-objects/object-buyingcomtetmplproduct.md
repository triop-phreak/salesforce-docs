---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19b0f2beebba14a288d39f5c2a61834172dd6de60e6e7301881edfbd3ad86522
title: BuyingComteTmplProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyingcomtetmplproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcomtetmplproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31d2674e53c454dbe8285e1b4a16d7bd0e36c7095dd26e31610366dfdc80538c
products:
  - Salesforce Platform
---

# BuyingComteTmplProduct

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BuyingCommitteeTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** BuyingCommitteeTemplate
- **Relationship type:** masterdetail
- **Refers to:** [BuyingCommitteeTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteetemplate.html)

### IsPrimary

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Buying Committee Template Product.

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductCategory

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

