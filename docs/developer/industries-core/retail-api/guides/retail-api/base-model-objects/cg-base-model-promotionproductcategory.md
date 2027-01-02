---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c11334f219f4ba1ad7ba707b0d8140b82809e05efb350d6454870fd7da6f5a2e
title: PromotionProductCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-promotionproductcategory.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-promotionproductcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f60361edbac8346c3fbf12203117e747ee2f8ca0231876abfd71210e56717d8
products:
  - Consumer Goods
---

# PromotionProductCategory

Associate a promotional activity with a product category. This object is available in API version 47.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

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

**Description:** Unique identifier for the association of a product category and a promotion.

### ProductCategoryId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** ID of the product category with which the promotion is associated.

This is a relationship field.

**Relationship Name:** ProductCategory

**Relationship Type:** Lookup

**Refers To:** ProductCategory

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the promotion with which the product category is associated.

This is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Master-Detail

**Refers To:** Promotion
