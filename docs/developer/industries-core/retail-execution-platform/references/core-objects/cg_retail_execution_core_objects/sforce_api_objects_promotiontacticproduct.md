---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ce6dd2a3076dab4f72c3e882c897628d452b4671e4d8693665f7c98364bca9f
title: PromotionTacticProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_promotiontacticproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_promotiontacticproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 862f02a61862d2d96642009454c1c3a71a38eb621aee317fe2b4686c6b328876
products:
  - Consumer Goods
---
# PromotionTacticProduct

Each row associates a product with a promotion tactic. This record uses Product and Promotion Tactic objects to specify a tactic that is associated with a product.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsExcluded

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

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

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The associated product.

This is a relationship field.

**Relationship Name:** Product

**Relationship Type:** Lookup

**Refers To:** Product2

### PromotionTacticId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The associated promotion tactic.

This is a relationship field.

**Relationship Name:** PromotionTactic

**Relationship Type:** Master-Detail

**Refers To:** PromotionTactic

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[PromotionTacticProductHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
