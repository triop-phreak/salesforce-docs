---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5dbf2290ad01977d18f77a6a45d683f267d902aeb92318196b7a426cdaf19fd0
title: WishlistItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-wishlistitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-wishlistitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b77efde6cc92152145ac0d28cbd9401feae8fbbe2452e41d5a7cbc06071fae9
products:
  - Salesforce Platform
---
# WishlistItem

Represents an item on a `Wishlist` in a store built with B2B Commerce for Lightning.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The WishListItem object is available only if the B2B Commerce for Lightning license is enabled.

## Fields

### Guid

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of this `WishlistItem` record. `Name` can be up to 255 characters.

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the product that is represented by the `WishlistItem`.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductSellingModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** ProductSellingModel
- **Relationship type:** relationship
- **Refers to:** [ProductSellingModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productsellingmodel.html)

### Quantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 68.0

### SubscriptionTerm

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0

### WishlistId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the parent `Wishlist` of this `WishlistItem`.
- **Relationship name:** Wishlist
- **Relationship type:** masterdetail
- **Refers to:** [Wishlist](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-wishlist.html)

