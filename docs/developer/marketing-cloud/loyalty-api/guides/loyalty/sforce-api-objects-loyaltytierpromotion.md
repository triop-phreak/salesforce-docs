---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 669fb515bc96e5deab5bd373526956e61520bedb6a84ec39ed705545b6b30014
title: LoyaltyTierPromotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltytierpromotion.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltytierpromotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93f02c7bce3486b8675bf4f522caa39a436c8d67f61e16b1f87726955d5e1c3f
products:
  - Loyalty Management
---

# LoyaltyTierPromotion

Represents a junction between a member tier and a loyalty promotion. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyTierId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the loyalty tier associated with the promotion.

This field is a relationship field.

**Relationship Name:** LoyaltyTier

**Relationship Type:** Master-detail

**Refers To:** LoyaltyTier (the master object)

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The name of the tier promotion.

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the loyalty promotion associated with the tier.

This field is a relationship field.

**Relationship Name:** Promotion

**Refers To:** Promotion

