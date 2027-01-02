---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 514a4237a8b5f167be131cf2a06415ab098af49948386603ada92bbfee399d20
title: BuyingCommitteeProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-buyingcommitteeproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteeproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16f0798ca34d29958c91ac4a0ddeb6952472dfc0000e569421cb452407b094c7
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

