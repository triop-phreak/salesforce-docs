---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c93c8022f5d1ee929fd47eb46fde667ab70a4d9ea2829e4047aae9342a004739
title: BuyingComteTmplProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-buyingcomtetmplproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcomtetmplproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec744f4744b59e9c94be8bb48dcc3b180610949ff171a8ed875c1ea6e270dbc9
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

