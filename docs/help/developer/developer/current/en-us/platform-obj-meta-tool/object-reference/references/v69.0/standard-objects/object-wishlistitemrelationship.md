---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41e6a96138ea0848b5a6678d0094cafaf2f0a4a545cecf1c427e91cb45b3c90d
title: WishlistItemRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-wishlistitemrelationship.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-wishlistitemrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df5b516931470249b5d9c8cfa521d28e25aa2e652574ba0c8b738ab39de0f8b5
products:
  - Salesforce Platform
---
# WishlistItemRelationship

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssociatedQuantScaleMethod

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### AssociatedWishlistItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** AssociatedWishlistItem
- **Relationship type:** relationship
- **Refers to:** [WishlistItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-wishlistitem.html)

### AssociatedWishlistItemPricing

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### AssociatedWishlistItemRole

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### MainWishlistItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** MainWishlistItem
- **Relationship type:** masterdetail
- **Refers to:** [WishlistItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-wishlistitem.html)

### MainWishlistItemRole

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Wishlist Item Relationship.

### ProductRelatedComponentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ProductRelatedComponent
- **Relationship type:** relationship
- **Refers to:** [ProductRelatedComponent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrelatedcomponent.html)

### ProductRelationshipTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** ProductRelationshipType
- **Relationship type:** relationship
- **Refers to:** [ProductRelationshipType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrelationshiptype.html)

### RootWishlistItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** RootWishlistItem
- **Relationship type:** relationship
- **Refers to:** [WishlistItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-wishlistitem.html)

### WishlistId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** Wishlist
- **Relationship type:** relationship
- **Refers to:** [Wishlist](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-wishlist.html)

