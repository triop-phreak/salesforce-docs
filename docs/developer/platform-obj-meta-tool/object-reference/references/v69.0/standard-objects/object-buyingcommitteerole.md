---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e606df3a103f6be9e167d9569bc7affa01b3a76adfad5d61a2f6fd9efd21883c
title: BuyingCommitteeRole
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyingcommitteerole.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteerole.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f17e527666fbe2ec727a067417078a4bbf88035ebf53d698311152ffd9d5aa51
products:
  - Salesforce Platform
---

# BuyingCommitteeRole

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BuyingCommitteeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** BuyingCommittee
- **Relationship type:** masterdetail
- **Refers to:** [BuyingCommittee](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommittee.html)

### DisplayOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### IsRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Buying Committee Role.

### WeightContribution

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Sort, Update
- **Default value:** 0.5

