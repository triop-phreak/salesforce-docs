---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea7b435c63e003fba90ac71c3f6a4d95b181bc1d803fcf80b62c8ac2341e01c9
title: LoyaltyTierEligibilitySrc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/loyalty-loyaltytiereligibilitysrc.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-loyaltytiereligibilitysrc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9f5fa4e5d1e4b44a7fc0d2e7c10cb7922257b9e5ea8f534b1dcaa23b7b78f2f
products:
  - Loyalty Management
---

# LoyaltyTierEligibilitySrc

Represents the customer groups that are eligible for club membership.  This object is available in API version 64.0 and later.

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

**Description:** The ID of the parent loyalty tier for which eligibility source is associated with.

This field is a relationship field.

**Relationship Name:** LoyaltyTier

**Relationship Type:** Master-detail

**Refers To:** LoyaltyTier (the master object)

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Name of the loyalty tier.

### SourceReferenceId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the source for determining club enrollment eligibility. For example, if a customer is part of a specific campaign, they are eligible for club membership.

This field is a polymorphic relationship field.

**Relationship Name:** SourceReference

**Refers To:** ActionableList, LoyaltyTier

