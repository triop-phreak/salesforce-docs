---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd0cad1d8c93401d0340347651255fb7115cf0fdbb39ca9d37adf0d25d624d55
title: PromotionChannel
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-promotionchannel.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-promotionchannel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25353dbbc95d470330676782ca853e9570b6be43b440f7d9da9dbfdf6f497ea9
products:
  - Consumer Goods
---

# PromotionChannel

Associate a promotion with a store, store group, or an account. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the account with which the promotion is associated.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Final date that the association of the promotion with the stores is valid.

### InStoreLocationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the in-store location that’s associated with the promotion.

This is a relationship field.

**Relationship Name:** InStoreLocation

**Relationship Type:** Lookup

**Refers To:** InStoreLocation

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

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the promotion with which the store is associated.

This is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Master-Detail

**Refers To:** Promotion

### RetailLocationGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the retail store group with which the promotion is associated.

This is a relationship field.

**Relationship Name:** RetailLocationGroup

**Relationship Type:** Lookup

**Refers To:** RetailLocationGroup

### RetailStoreId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the retail store with which the promotion is associated.

This is a relationship field.

**Relationship Name:** RetailStore

**Relationship Type:** Lookup

**Refers To:** RetailStore

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** First date that the association of the promotion with the stores is valid.
