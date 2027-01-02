---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68bc0da8f9559f1035087539a42a2512e1cdc471d5a8a846d26dfe43473957eb
title: DisposalOrderLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-disposalorderlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-disposalorderlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a12fb85feb84743b7d6813e6bef01f185f48ea3a9aea64454aef1bc6763a20b9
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

