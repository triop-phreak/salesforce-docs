---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbd945b9702aee843de8724ac7d2418830654a94c65c16c29510176650f2223e
title: Wishlist
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-wishlist.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-wishlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f85f6b57cc16b945b969dc94a00144ba098e9eae953f7b951ab57e5471edc97e
products:
  - Salesforce Platform
---
# Wishlist

Represents a buyer-created list of [`WishlistItem`](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-wishlistitem.md)s in a store that’s built with B2B Commerce on Lightning.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted`, `()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The Wishlist object is available only if the B2B Commerce license is enabled.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the account that owns the `Wishlist`.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### CreationMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of this `Wishlist` record. `Name` can be up to 255 characters.

### WebStoreId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the `WebStore` related to this `Wishlist`.
- **Relationship name:** WebStore
- **Relationship type:** relationship
- **Refers to:** [WebStore](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webstore.html)

### WishlistProductCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The count of `WishlistItem`s on this `Wishlist`. `WishlistProductCount` is a calculated field.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WishlistOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [WishlistShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

## Usage

- Wishlists aren’t included in any searches.

