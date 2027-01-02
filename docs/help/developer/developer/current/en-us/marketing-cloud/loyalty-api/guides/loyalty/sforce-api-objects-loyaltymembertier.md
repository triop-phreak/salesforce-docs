---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1402166efbaafb1ab2d04ccca4ad5819b45269e1582e74f12233b58d31027eea
title: LoyaltyMemberTier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltymembertier.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltymembertier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65ab1e967f47c2b5cfb247de1da134082e870df052683fb8a3e629f386d76a92
products:
  - Loyalty Management
---

# LoyaltyMemberTier

Represents information about the current tier of the member across tier groups. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AreBenefitsAssigned

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether benefits are already assigned to a member tier.

### ChangeReasonType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Represents the information of the reason for changing a member tier.

Possible values are:

- `Based on Past Activities or Tier`
- `Resolve Tier Conflict`
- `VIP Member`

### EffectiveDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date from which the tier is in effect.

### EnrollmentStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date on which the member has enrolled in the associated tier.

### EffectiveTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date and time on which a member is assigned the associated tier.

### EnrollmentType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the type of enrollment for the loyalty member tier.

Possible values are:

- `Paid`
- `Segment`
- `Tier`

The default value is `Segment`.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyMemberId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the loyalty program member.

This is a relationship field.

**Relationship Name:** LoyaltyMember

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgramMember

### LoyaltyTierGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the loyalty tier group.

This is a relationship field.

**Relationship Name:** LoyaltyTierGroup

**Relationship Type:** Lookup

**Refers To:** LoyaltyTierGroup

### LoyaltyTierId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the loyalty tier.

This is a relationship field.

**Relationship Name:** LoyaltyTier

**Relationship Type:** Lookup

**Refers To:** LoyaltyTier

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the loyalty member tier.

### ReasonForChange

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reason to change a member tier.

### Status

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the status of the loyalty member tier.

Possible values are:

- `Active`
- `Inactive`
- `Trial`

The default value is `Active`.

### TierExpirationDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date on which the tier expires.

### TierExpirationTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date and time on which the tier membership ends.

### TierMemberIdentifier

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Unique membership number of the member tier.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[LoyaltyMemberTierChangeEvent](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0):** Change events are available for the object.

**[LoyaltyMemberTierHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm) (API version 62.0):** Sharing is available for the object.
