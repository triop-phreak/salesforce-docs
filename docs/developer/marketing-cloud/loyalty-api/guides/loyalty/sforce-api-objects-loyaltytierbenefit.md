---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fae83df4f64351f9d86ec5c0f2f00e64296e423dd68d47af9b55fb3f180630ea
title: LoyaltyTierBenefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltytierbenefit.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltytierbenefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 739901a80cbfb2cdb84851454b101babc4c2f7282e1ee42d11571561153daa01
products:
  - Loyalty Management
---

# LoyaltyTierBenefit

A junction object that associates the loyalty benefits with the loyalty program tiers. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BenefitId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. Benefit associated with the loyalty tier benefit.

This is a relationship field.

**Relationship Name:** Benefit

**Relationship Type:** Lookup

**Refers To:** Benefit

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

**Description:** Tier associated with the loyalty benefit.

This is a relationship field.

**Relationship Name:** LoyaltyTier

**Relationship Type:** Master-detail

**Refers To:** LoyaltyTier

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the loyalty tier benefit.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[LoyaltyTierBenefitChangeEvent](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0):** Change events are available for the object.
