---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 544932b03d16a3d41803971896e961fb2e5a5dcb8aee0a92b6c50a6d37e5e13b
title: BuyingCommitteeContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyingcommitteecontent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteecontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56409e2f8bf3d57ed5456d0c503344a1fffc9e01bd1c7be9db3247e6be955ca6
products:
  - Salesforce Platform
---

# BuyingCommitteeContent

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionMethod

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort

### BuyingCommitteeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** BuyingCommittee
- **Relationship type:** masterdetail
- **Refers to:** [BuyingCommittee](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommittee.html)

### ManagedContentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** ManagedContent
- **Relationship type:** relationship
- **Refers to:** [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Buying Committee Content.

