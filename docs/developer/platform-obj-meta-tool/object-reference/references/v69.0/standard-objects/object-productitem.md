---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 220127da4599df35ad469b67a2416a65d030f882c047095154d5d6f321cbe1d3
title: ProductItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ed422fbdd2cd67e6225e13ed11b78d96f45e32158ae400236c9fc173d4937af
products:
  - Salesforce Platform
---
# ProductItem

Represents the stock of a particular product at a particular location in field service, such as all bolts stored in your main warehouse.

## Version

Introduced in API version 39.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### IsProduct2Serialized

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 50.0
- **Default value:** false

### LocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Location associated with the product item. This usually indicates where the product item is stored.

This is a relationship field.
- **Relationship name:** Location
- **Relationship type:** relationship
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Product associated with the product item, which represents the type of product in your inventory.

This is a relationship field.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductItemNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** (Read Only) Auto-generated number identifying the product item.

### ProductName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A name for the product item. Try to select a name that indicates what is being stored where; for example, Batteries in Warehouse A.

### QuantityAllocated

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0

### QuantityAvailable

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 65.0

### QuantityDamaged

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### QuantityInTransit

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### QuantityOnHand

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** The quantity at the location. If you want to add a serial number, this value must be 1.

### QuantityOnHold

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 67.0

### QuantityOrdered

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### QuantitySoftReserved

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 67.0

### QuantityUnitOfMeasure

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Units of the product item; for example, kilograms or liters. Quantity Unit of Measure picklist values are inherited from the Quantity Unit of Measure field on products.

### SerialNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A unique number for identification purposes. If you want to enter a serial number, the Quantity on Hand must be 1.

## Usage

Each product item is associated with a product and a location in Salesforce. If a product is stored at multiple locations, the product will be tracked in a different product item for each location.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductItemChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 48.0.

- [ProductItemFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ProductItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ProductItemOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ProductItemShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

