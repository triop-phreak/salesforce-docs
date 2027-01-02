---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7975353d6abd9826b49b05c1cf72304181e1fb06011a5b573c7b0acdf2a765eb
title: LoyaltyTier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltytier.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltytier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7c256f245d2c7c9be5e619354388b7aa0cf7f9ca7a89a288e56eca54012ec65
products:
  - Loyalty Management
---

# LoyaltyTier

Represents information about tiers of a loyalty program. A tier group has a set of tiers in a sequential order. This object is available in API version 51.0 and later.

You can set up Loyalty Tiers to group the members based on their qualifying points. Qualifying points are awarded to members based on their activities in a loyalty program. The hierarchies are created in the tiers using the sequence number. The qualifying points are used to assess a member’s tier for upgrade or downgrade.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Color

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The color that represents the tier. This field is available in API version 62.0 and later.

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Detailed description of the tier.

### EligibleEnrollmentType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The type of enrollment for which a member is eligible.

Possible values are:

- `Free`
- `Paid`
- `SegmentBased`
- `TierBased`
- `Trial`

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyProgramId

**Type:** reference

**Properties:** Filter, Group, Nillable, Sort

**Description:** The ID of the loyalty program associated with the loyalty tier. This field is available in API version 64.0 and later.

This field is a relationship field.

**Relationship Name:** LoyaltyProgram

**Refers To:** LoyaltyProgram

### LoyaltyTierGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the loyalty tier group.

This is a relationship field.

**Relationship Name:** LoyaltyTierGroup

**Relationship Type:** Lookup

**Refers To:** LoyaltyTierGroup

### MaximumEligibleBalance

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The maximum balance that's required for loyalty program members to be eligible for the tier. This field is available in API version 58.0 and later.

### MinimumEligibleBalance

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The minimum balance that's required for loyalty program members to be eligible for the tier. This field is available in API version 58.0 and later.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the loyalty tier.

### SequenceNumber

**Type:** int

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The sequence number indicates the ranking of the tier. The tier with the highest sequence number indicates the highest tier.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[LoyaltyTierChangeEvent](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0):** Change events are available for the object.

**[LoyaltyTierHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.
