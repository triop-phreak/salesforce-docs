---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f92daec639a481d696a9c19079b775317144f35cb327577893f80d0a02edf53
title: LoyaltyPgmMbrAttributeVal
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-loyaltypgmmbrattributeval.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-loyaltypgmmbrattributeval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3315186cedbfee0e6a767c0a0ea51cd0434ce69da409dc7786ef21e2a7deb4bd
products:
  - Marketing
---

# LoyaltyPgmMbrAttributeVal

Represents an advocate’s progress towards to target of an engagement attribute. This object is available in API version 49.0 and later.

When you assign an engagement attribute to an advocate, you can create and update LoyaltyPgmMbrAttributeVal records to update the advocate’s progress towards the engagement attribute target.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`

## Fields

### `CumulativeValue`

**Type:** double

**Properties:** Create, Filter, Nillable, Sort

**Description:** The cumulative value achieved by the advocate for the related engagement attribute until date across all the periods.

### `CurrentValue`

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The value achieved by the advocate for the related engagement attribute during a specific period.

### `EndDate`

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The end date of the period for which the advocate's progress towards achieving the related engagement attribute target is tracked.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### `LastResetDate`

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The date on which the current value was last reset during a specific period.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### `LoyaltyPgmEngmtAttributeId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** Required. The associated engagement attribute for which the advocate’s progress is tracked.

This field is a relationship field.

**Relationship Name:** LoyaltyPgmEngmtAttribute

**Relationship Type:** Lookup

**Refers To:** LoyaltyPgmEngmtAttribute

### `LoyaltyProgramMemberId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The associated advocate for whom engagement attribute progress is tracked.

This field is a relationship field.

**Relationship Name:** LoyaltyProgramMember

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgramMember

### `Name`

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The unique number of the engagement attribute value.

### `ResetCount`

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The number of times the current value has been reset during a specific period.

### `StartDate`

**Type:** date

**Properties:** Create, Filter, Group, Sort

**Description:** Required. The start date of the period for which the advocate's progress towards achieving the related engagement attribute target is tracked.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[LoyaltyPgmMbrAttributeValHistory](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-history.md): History is available for tracked fields of the object.

