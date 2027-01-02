---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a64494ca25d25a0115e6ab3a3c3c49285535fe9c72ce0597debe0a24bfa9b36e
title: StoreProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-storeproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-storeproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b32a6468a1caf716fa9b025f4ed49d4445e41e6d78156ec312e21bf0b2f12d15
products:
  - Consumer Goods
---

# StoreProduct

Associate a product to a retail store or to a specific in-store location. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The account associated with the record. This field is available in API versions 52.0 and later.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### DefaultOrderQuantity

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Default quantity to order.

### DisplayOrder

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Sequence in which a product must be displayed for a retail store. This field is available in API version 53.0 and later.

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Final date when the association of product to an in-store location, store, store group, or account is applicable.

### InStoreLocationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the in-store location to which the product is associated.

This is a relationship field.

**Relationship Name:** InStoreLocation

**Relationship Type:** Lookup

**Refers To:** InStoreLocation

### IsFavorite

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicator for top-selling products.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** Most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** Most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Unique identifier for the association of a store and product.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the store product record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** ID of the product associated with the retail store.

This is a relationship field.

**Relationship Name:** Product

**Relationship Type:** Lookup

**Refers To:** Product2

### RetailStoreId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the retail store with which the product is associated.

This is a relationship field.

**Relationship Name:** RetailStore

**Relationship Type:** Lookup

**Refers To:** RetailStore

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** First date that the association of product to an in-store location, store, store group, or account is applicable.
