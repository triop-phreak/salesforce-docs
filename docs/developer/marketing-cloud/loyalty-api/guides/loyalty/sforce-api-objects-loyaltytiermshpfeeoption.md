---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ab728d203ba2bedb6afb734d09f22c149408ade4ff40adcbe385d0e7c0ae342
title: LoyaltyTierMshpFeeOption
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltytiermshpfeeoption.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltytiermshpfeeoption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95a8031d81f167112760351169795f7f68a4860c859b40797c176551b456ca4c
products:
  - Loyalty Management
---

# LoyaltyTierMshpFeeOption

Represents the options by which members can pay for tier or club memberships. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EffectiveEndDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The end date and time of the loyalty tier membership.

### EffectiveStartDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The start date and time of the loyalty tier membership.

### FeeType

**Type:** picklist

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Specifies the type of payment for the membership fee.

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the membership is active (true) or not (false).

The default value is `false`.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyProgramCurrencyId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the non-qualifying loyalty program currency associated with the loyalty tier.

This field is a relationship field.

**Relationship Name:** LoyaltyProgramCurrency

**Refers To:** LoyaltyProgramCurrency

### LoyaltyTierId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the loyalty tier associated with the membership.

This field is a relationship field.

**Relationship Name:** LoyaltyTier

**Relationship Type:** Master-detail

**Refers To:** LoyaltyTier (the master object)

### MembershipDurationType

**Type:** picklist

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The duration of the loyalty tier membership.

### MembershipFee

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The amount of the loyalty tier membership.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The name of the tier membership fee option.

### Points

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The points used to pay for the membership fee.

