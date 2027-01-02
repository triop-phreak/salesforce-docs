---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 923ce153ea9f35b037a018ba39325032e5c6badc3011c898afe2c7f7bc0561fe
title: LoyaltyPgmGroupMbrRlnsp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltypgmgroupmbrrlnsp.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltypgmgroupmbrrlnsp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f123203be9bc5ff1c580013123895cc15b37029c0448d3ff91318761772cf575
products:
  - Loyalty Management
---

# LoyaltyPgmGroupMbrRlnsp

Represents a junction between a Corporate or Individual type loyalty program member who is part of a group and the Group type loyalty program member. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the account with which the loyalty program member is associated.

This field is a relationship field.

**Relationship Name:** Account

**Refers To:** Account

### CanMemberRedeemFromGroup

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Required. Indicates whether the member can redeem points from a group. This field isn’t used. You can customize and use this field based on your org's requirements.

The default value is 'false'.

### ContactId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the contact with which the loyalty program member is associated.

This field is a relationship field.

**Relationship Name:** Contact

**Refers To:** Contact

### ContributionCalculationType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** Required. Specifies the basis on which the member’s point contribution to a group is calculated.

Possible values are:

- `Percentage`

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### LoyaltyProgramGroupMemberId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the Group type loyalty program member that the related Individual or Corporate type loyalty program member is a part of.

This is a relationship field.

**Relationship Name:** LoyaltyProgramGroupMember

**Relationship Type:** Master-detail

**Refers To:** LoyaltyProgramMember

### MemberName

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

**Description:** The name of the related loyalty program member record. For an Individual type loyalty program member, it's the first name and the last name of the contact record associated with loyalty program member record. For a Corporate type loyalty program member, it's the name of the account record associated with the loyalty program member record. This field is read-only.

### MemberPointContributionPercent

**Type:** percent

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The percentage of a group member's total accrued points that’s transferred to the group.

### MemberRole

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the role of the loyalty program member in a group. You can add values to the picklist. This field isn't used. You can customize and use this field based on your org's requirements.

Possible values are:

- `Primary`
- `Secondary`

### Name

**Type:** string

**Properties:** Filter, Group, idLookup, Sort

**Description:** The name of the loyalty program member group relationship record.

### RelatedLoyaltyProgramMemberId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The related Individual or Corporate type loyalty program member associated with the loyalty program group member relationship.

This is a relationship field.

**Relationship Name:** RelatedLoyaltyProgramMember

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgramMember

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[LoyaltyPgmGroupMbrRlnspChangeEvent](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-associated-objects-change-event.md) (API Version 62.0):** Change events are available for the object.

**[LoyaltyPgmGroupMbrRlnspHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.
