---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a63426a90b21d37b46937dea26226f0a82e5a995ca0934e93abb52869f026088
title: LoyaltyProgramMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-loyaltyprogrammember.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-loyaltyprogrammember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12b76c437da972c1faacf7a897ac39f46bd3d4620a53ffde346e71fb605b624c
products:
  - Loyalty Management
---

# LoyaltyProgramMember

Represents information about member who belongs to a loyalty program. The member can be individual or corporate type. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the business account for a Corporate member. This field is optional for a Group member.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### CanReceivePartnerPromotions

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the member can receive partner promotions for the program (true) or not (false).

The default value is `false`.

### CanReceivePromotions

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the member can receive promotions for the program (`true`) or not (`false`).

The default value is `false`.

### ContactId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the contact for an Individual member. This field is optional for Corporate and Group members.

This is a relationship field.

**Relationship Name:** Contact

**Relationship Type:** Lookup

**Refers To:** Contact

### EnrollmentChannel

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Channel through which membership is enrolled.

Possible values are:

-   `CallCenter`—Call Center
-   `Email`
-   `Franchise`
-   `Mobile`
-   `Partner`
-   `POS`
-   `Print`
-   `Social`
-   `Store`
-   `Web`

The default value is `POS`.

### EnrollmentDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. Date when the member enrolled to the loyalty program.

### EnrollmentStatusReason

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Additional details about the member's enrollment status, such as error details if provisioning fails. This field is available in API version 69.0 and later.

### GroupCreatedByMemberId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The Individual or Corporate type loyalty program member who created the group or requested for the group to be created. This field is available in API version 53.0 and later.

This is a relationship field.

**Relationship Name:** GroupCreatedByMember

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgramMember

### GroupName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The name of the group when the type of membership in the loyalty program is Group. This field is required only for a Group member. This field is available in API version 53.0 and later.

### IsEligibleForTierAssessment

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the member is eligible for tier assessment. A member is eligible for tier assessment when there is a change in their qualifying points balance. To assess the tier of members whose qualifying point balance hasn’t changed, set up a custom process. This field is available in API version 58.0 and later.

The default value is `false`.

### LastActivityDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date when the loyalty program member last performed a transaction.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### MemberStatus

**Type:** picklist

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. The status of the member in the loyalty program.

Possible values are:

-   `Active`
-   `Inactive`
-   `Merged`—This value is available in API version 56.0 and later.

### MemberType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort

**Description:** Required. The type of membership in the loyalty program. Individual members represent contacts, and corporate members represent accounts. A Group member is a group of existing individual and corporate members associated with a loyalty program. Group members can contribute a percentage of their earned points to the group.

Possible values are:

-   `Corporate`
-   `Group`
-   `Individual`

The default value is `Individual`.

### MembershipEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date on which the membership ends.

### MembershipLastRenewalDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The most recent date when the membership was renewed.

### MembershipNumber

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The membership number of the loyalty program.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The ID of the user who owns this record.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PreviousActivityDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date when the loyalty program member performed the second-last transaction.

This field is available in API version 67.0 and later.

### ProgramId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** ID of the loyalty program.

This is a relationship field.

**Relationship Name:** Program

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgram

### ReferralCode

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The code that the member can share with others who want to join the loyalty program. If no referral code is entered during enrollment, an automatic referral code is generated for the member. This field is available in API version 57.0 and later.

### ReferredById

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Reference to Member who referred to the program.

This is a relationship field.

**Relationship Name:** ReferredBy

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgramMember

### RelatedCorporateMembershipId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The related corporate membership ID of the loyalty program.

This is a relationship field.

**Relationship Name:** RelatedCorporateMembership

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgramMember

### StatementFrequency

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The frequency of loyalty balance statements.

Possible values are:

-   `Monthly`
-   `Quarterly`

The default value is `Monthly`.

### StatementLastGeneratedDate

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date on which the statement is last generated.

### StatementMethod

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The mode of loyalty balance statements.

Possible values are:

-   `Email`
-   `Mail`

The default value is `Mail`.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[LoyaltyProgramMemberChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_associated_objects_change_event.htm):** Change events are available for the object.

**[LoyaltyProgramMemberHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

**[LoyaltyProgramMemberOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm):** Sharing rules are available for the object.

**[LoyaltyProgramMemberShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm):** Sharing is available for the object.

