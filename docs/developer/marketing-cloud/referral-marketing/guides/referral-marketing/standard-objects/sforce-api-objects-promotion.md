---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e6d3034f807b4e608db73e1184179af1587a373ab9f8cee86335d3e409618fe
title: Promotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-promotion.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 611cc050e90add79c89a0222fa57ce41db613f61c200a34cb21000d6de17beb2
products:
  - Marketing
---

# Promotion

Represents information about a referral promotion. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `BusinessUnitId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the internal organization unit that contains the details of the Marketing Cloud business unit associated with the promotion for a B2C referral programs.

This field is a relationship field.

**Relationship Name:** BusinessUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### `CampaignId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the campaign whose members are the promotion’s target audience.

This field is a relationship field.

**Relationship Name:** Campaign

**Relationship Type:** Lookup

**Refers To:** Campaign

### `CumulativeUsageTarget`

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

### `CurrentLiabilityAmount`

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The liability that’s incurred by the company for the promotion till date.

### `CurrentPointCount`

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

### `DefaultVoucherDefinitionId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

This field is a relationship field.

**Relationship Name:** DefaultVoucherDefinition

**Relationship Type:** Lookup

**Refers To:** VoucherDefinition

### `Description`

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The description of the promotion.

### `EndDate`

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date until which the referral promotion is run by the company.

### `EnrollmentEndDate`

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date until which advocates can join the referral promotion.

### `EnrollmentStartDate`

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date from which advocates can join the referral promotion.

### `FulfillmentAction`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

Possible values are:

-   `CreditPoints`
-   `IssueVoucher`

### `ImageUrl`

**Type:** url

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The URL of the file that contains the marketing image of the promotion.

### `IsActive`

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether a promotion is active (`true`) or not (`false`).

The default value is `false`.

### `IsCloned`

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

### `IsEnrollmentRequired`

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether advocates need to join the promotion before they can refer (`true`) or not (`false`).

The default value is `false`.

### `IsPointsWithFactor`

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

The default value is `false`.

### `IsQuickPromotion`

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

The default value is `false`.

### `IsReferralPromotion`

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether the promotion is for a referral program (`true`) or not (`false`). Specify `true` for all the promotions that you create for your referral program.

The default value is `false`.

### `IssuedVoucherCount`

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The count of vouchers that have been issued to advocates and their referred parties as promotion reward.

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### `LoyaltyProgramId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the referral program that the promotion is a part of.

This field is a relationship field.

**Relationship Name:** LoyaltyProgram

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgram

### `LoyaltyPromotionType`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The referral promotion type. For referral promotions, specify the type as `Standard`.

Possible values are:

-   `Cumulative`—Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this value to customize or extend your implementation.
-   `Joint`—Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this value to customize or extend your implementation.
-   `Standard`

### `MaximumLiabilityAmount`

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The maximum liability that the company can incur for the promotion.

### `MaximumRewardValue`

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

### `MaximumVoucherCount`

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The maximum number of vouchers that issued to advocates and their referred parties as promotion rewards.

### `Name`

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the promotion.

### `Objective`

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The business objective of the promotion.

### `OwnerId`

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The owner of the record.

This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### `PointFactor`

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

### `PromotionCode`

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The unique code of the promotion.

### `PromotionConfiguration`

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** The configuration of the promotion. The configuration stores details like the email templates of each promotion stage, the promotion audience, referral rewards, and the reward limits.

### `PromotionPageUrl`

**Type:** url

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The URL of the Experience Cloud or external page where advocates can sign up for the referral promotion or learn about it.

### `PromotionTemplateId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The referral promotion template that was used to create the promotion.

This field is a relationship field.

**Relationship Name:** PromotionTemplate

**Relationship Type:** Lookup

**Refers To:** PromotionTemplate

### `ReferralType`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the type of referral promotion.

Possible value is:

-   `Refer Friends`

### `RelatedReferralProgramId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The referral program that accounts for the budget of the referral promotion.

This field is a relationship field.

**Relationship Name:** RelatedReferralProgram

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgram

### `StartDate`

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. The start date of the referral promotion.

### `Status`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

Possible values are:

-   `Cancelled`
-   `Complete`
-   `Draft`
-   `InProgress`

### `TotalRewardPoints`

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

### `TransactionJournalType`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

Possible values are:

-   `Accrual`
-   `Redemption`

### `UsageType`

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Reserved for internal use and isn't required for B2C or B2B referral programs. Don't use this field to customize or extend your implementation.

Possible values are:

-   `LOYALTY`—Loyalty
-   `MANUFACTURING`—Manufacturing

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[PromotionFeed](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-feed.md): Feed tracking is available for the object.

[PromotionHistory](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-history.md): History is available for tracked fields of the object.

[PromotionOwnerSharingRule](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-ownersharingrule.md): Sharing rules are available for the object.

[PromotionShare](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-share.md): Sharing is available for the object.

