---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9a8ecf6b842b207b7a9eaa21434d616269bbb69d60f3fbaec806c61cb554209
title: PromotionLoyaltyPtnrProdt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-promotionloyaltyptnrprodt.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-promotionloyaltyptnrprodt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 321a8ba3bbfe26b764c8952fad5a808cadadb28b2fcb46095ff3d5e2c8d0d5af
products:
  - Loyalty Management
---

# PromotionLoyaltyPtnrProdt

Represents a relationship between a promotion and a loyalty partner product. It indicates the products or product categories that are applied to a particular promotion. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyPartnerId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The loyalty partner associated with the promotion.

This is a relationship field.

**Relationship Name:** LoyaltyPartner

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgramPartner

### LoyaltyPartnerProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. The loyalty partner product associated with the promotion loyalty partner product.

This is a relationship field.

**Relationship Name:** LoyaltyPartnerProduct

**Relationship Type:** Lookup

**Refers To:** LoyaltyPartnerProduct

### LoyaltyProductId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The loyalty product associated with the promotion.

This is a relationship field.

**Relationship Name:** LoyaltyProduct

**Relationship Type:** Lookup

**Refers To:** Product2

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Unique identifier for the promotion loyalty partner product.

### ProductCategoryId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The product category associated with the promotion.

This is a relationship field.

**Relationship Name:** ProductCategory

**Relationship Type:** Lookup

**Refers To:** ProductCategory

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The promotion associated with the promotion loyalty partner product.

This is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Lookup

**Refers To:** Promotion

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[PromotionLoyaltyPtnrProdtChangeEvent](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0):** Change events are available for the object.

**[PromotionLoyaltyPtnrProdtFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm):** Feed tracking is available for the object.

**[PromotionLoyaltyPtnrProdtHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.
