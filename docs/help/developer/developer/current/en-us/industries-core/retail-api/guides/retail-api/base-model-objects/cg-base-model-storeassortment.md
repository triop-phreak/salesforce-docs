---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 422b23d5880ed37d4c853e76f0949b237d1334e07be1d5f058082d903f072dda
title: StoreAssortment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-storeassortment.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-storeassortment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6adec3b2280696ddb0f123e8f9cedde1aa14c404c7d9bb566f75a10f6dd2e29e
products:
  - Consumer Goods
---

# StoreAssortment

Associate an assortment to either a store, a store group, or an account. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the account which the retail store is part of.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### AssortmentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the assortment with which the store is associated.

This is a relationship field.

**Relationship Name:** Assortment

**Relationship Type:** Master-Detail

**Refers To:** Assortment

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Date when the assortment stops being applicable to the store.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Unique identifier of the association.

### RetailLocationGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the store group.

This is a relationship field.

**Relationship Name:** RetailLocationGroup

**Relationship Type:** Lookup

**Refers To:** RetailLocationGroup

### RetailStoreId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the store with which the assortment is associated.

This is a relationship field.

**Relationship Name:** RetailStore

**Relationship Type:** Lookup

**Refers To:** RetailStore

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Start date of applicability of the assortment to a store, store group, or an account.
