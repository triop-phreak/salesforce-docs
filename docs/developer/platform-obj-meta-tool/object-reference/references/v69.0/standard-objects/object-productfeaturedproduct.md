---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c6faa0248060c8d75330c0755a7f091da9a586fab4649135b7da5911839738f9
title: ProductFeaturedProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productfeaturedproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productfeaturedproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bc3d1805c36dcd65859afe03cfbec0741f0f1f933697ba1e7b407f3a7fae60a
products:
  - Salesforce Platform
---
# ProductFeaturedProduct

Represents the user-defined collection of featured products that are meant to cross-sell or upsell with your product.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### FeatrProdtRelaType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Defines how the featured product is related to the product.
- **Possible values:**
  - **Complete the Look** — Complete the Look
  - **Featured Products** — Featured Products
  - **New Arrivals** — New Arrivals
  - **Top Seller** — Top Seller

### FeaturedProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the featured product that is linked to the product.

This field is a relationship field.
- **Relationship name:** FeaturedProduct
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the user-defined collection of featured products.

### ProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the product that your company sells.

This field is a relationship field.
- **Relationship name:** Product
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### Sequence

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Defines the order in which featured products are displayed.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductFeaturedProductChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

