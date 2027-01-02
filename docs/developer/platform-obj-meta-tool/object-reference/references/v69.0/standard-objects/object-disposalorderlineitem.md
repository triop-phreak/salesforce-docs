---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b4b6cbf6b37c30dcb137b4a3e25e0168ed41969d126ab9cf5dc59653afd40f7
title: DisposalOrderLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-disposalorderlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-disposalorderlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 832031b417e31ce01bb46eefedde7350f2b26ac01b0ee386e56e56bef334d457
products:
  - Salesforce Platform
---

# DisposalOrderLineItem

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Asset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### DisposalOrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** DisposalOrder
- **Relationship type:** masterdetail
- **Refers to:** [DisposalOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-disposalorder.html)

### DisposalOrderLineItemNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

### Reason

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DisposalOrderLineItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DisposalOrderLineItemFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

