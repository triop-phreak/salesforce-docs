---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 196740231743827a6b2ee928ada0d86b83d690ea9bda6b85fe957ac5bfc7a7f5
title: PromotionProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-promotionproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-promotionproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97ca1029fdee65e7f1a6793733714ca48698627e0de3e0da41cba7928afd0b06
products:
  - Consumer Goods
---

# PromotionProduct

Associate a promotion with a product. This object is available in API version 47.0 and later.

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

**Description:** Unique identifier for the association of a product and a promotion.

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** ID of the product with which the promotion is associated.

This is a relationship field.

**Relationship Name:** Product

**Relationship Type:** Lookup

**Refers To:** Product2

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the promotion with which the product is associated.

This is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Master-Detail

**Refers To:** Promotion
