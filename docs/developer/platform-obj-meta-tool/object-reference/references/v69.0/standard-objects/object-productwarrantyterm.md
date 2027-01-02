---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d343edf96ca79b20f55b9cb458c23366e2bd94bc0b0400e1f6ccf9b355e2cce5
title: ProductWarrantyTerm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productwarrantyterm.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productwarrantyterm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 190053e710a49c50b51578fa5cdb93afb54986534a91083b4f975c4ed2fbd123
products:
  - Salesforce Platform
---
# ProductWarrantyTerm

Defines the relationship between a product or product family and warranty term.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CoveredProductFamily

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The product family that the warranty term applies to.

### CoveredProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the product that the warranty term applies to.
- **Relationship name:** CoveredProduct
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductWarrantyTermNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The identifier for this product warranty term.

### WarrantyTermId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the warranty term.
- **Relationship name:** WarrantyTerm
- **Relationship type:** masterdetail
- **Refers to:** [WarrantyTerm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-warrantyterm.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductWarrantyTermChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

