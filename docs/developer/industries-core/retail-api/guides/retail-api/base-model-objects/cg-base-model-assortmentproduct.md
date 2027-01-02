---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 012a396c17fac233c0f81c0c63b64828a9189035c234c109588428b2c463a5bb
title: AssortmentProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-assortmentproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-assortmentproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 948e6aeb6a331ab3fbee6eaa3ff26029b056ed15dd72ab251a8e984a52188459
products:
  - Consumer Goods
---

# AssortmentProduct

Associate products to an assortment. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### AssortmentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the related assortment.

This is a relationship field.

**Relationship Name:** Assortment

**Relationship Type:** Master-Detail

**Refers To:** Assortment

### DefaultOrderQuantity

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Default quantity to order.

### IsFavorite

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Top-selling items of a store.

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

**Description:** User-defined name for the assortment.

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** ID of each product within the assortment.

This is a relationship field.

**Relationship Name:** Product

**Relationship Type:** Lookup

**Refers To:** Product2
