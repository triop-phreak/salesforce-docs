---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb0fed75a2ea37215a6829ee8140bdc6a39c15f79d3b74b95e557bd2aaef8923
title: LoyaltyPgmPartnerPromotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltypgmpartnerpromotion.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmpartnerpromotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be4e3d3bd848659837af82f7bd9c3523a0ab7597f0da0c6598acac5babedccec
products:
  - Loyalty Management
---

# LoyaltyPgmPartnerPromotion

Represents a junction between the Promotion and Loyalty Program Partner objects. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContributionPercentage

**Type:** percent

**Properties:** Create, Filter, Sort, Update

**Description:** Required. The percentage of contribution given by a partner to the promotion.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyProgramPartnerId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The loyalty program partner associated with the loyalty program partner prepaid pack or postpaid balance amount.

This is a relationship field.

**Relationship Name:** LoyaltyProgramPartner

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgramPartner

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The name of the loyalty program partner promotion.

### PromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The joint promotion in which the loyalty program partner is a part of.

This is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Master-detail

**Refers To:** Promotion

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[LoyaltyPgmPartnerPromotionChangeEvent](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0):** Change events are available for the object.

**[LoyaltyPgmPartnerPromotionHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.
