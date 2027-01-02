---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f4432df7f0bb15324c25b4d5c42eb4e65db53aee425506973f4f2237cf32e87e
title: Promotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-promotion.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-promotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b19bb013802ca4708462262575690fb539df1b5c4bd881b5d297f8a2be529d9
products:
  - Loyalty Management
---

# Promotion

Represents a promotion associated with the loyalty program. It captures the information such as type of the promotion, issue of a voucher or credit points, promotion enrollment, and status of the promotion. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivityCompletionDuration

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The maximum duration in which a user must complete the activity to qualify for promotion rewards. By default, this duration starts after a user enrolls in a promotion.

### ActivityCompletionDurationUnit

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The unit of time for measuring the activity completion duration.

Possible values are:

-   `Days`
-   `Months`
-   `Weeks`

### BusinessUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the internal organization unit that contains the details of the Marketing Cloud business unit associated with the promotion.

This field is a relationship field.

**Relationship Name:** BusinessUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### CampaignId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The campaign associated with the promotion.

This is a relationship field.

**Relationship Name:** Campaign

**Relationship Type:** Lookup

**Refers To:** Campaign

### CumulativeUsageTarget

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The number of times a member must participate or the amount of money spent to qualify for a reward.

### CurrentLiabilityAmount

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The total liability incurred by the loyalty program for the promotion. This field is available in API version 52.0 and later.

### CurrentPointCount

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The number of points credited to members for the promotion until now. This field is available in API version 52.0 and later.

### DefaultVoucherDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The default voucher definition for the promotion. This field is required when `FulfillmentAction` is `IssueVoucher`.

This is a relationship field.

**Relationship Name:** DefaultVoucherDefinition

**Relationship Type:** Lookup

**Refers To:** VoucherDefinition

### Description

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Description of the promotion.

### DisplayName

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The display name of the promotion. This field is available in API version 60.0 and later where Global Promotions Management is enabled.

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** End date of the promotion.

### EndDateTime

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The end date and time of the promotion. This field is available in API version 60.0 and later where Unified Promotions is enabled.

### EnrollmentEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The last date when members can enroll in the promotion. This field is optional and is used only when `IsEnrollmentRequired` is `true`.

### EnrollmentStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date when members can start enrolling in the promotion. This field is required when `IsEnrollmentRequired` is `true`.

### FulfillmentAction

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** How a loyalty member is rewarded for fulfilling promotion requirements. If a fulfillment action is set, a loyalty program is required.

Possible values are:

-   `CreditPoints`—Credit Points
-   `IssueVoucher`—Issue Voucher

### GameDefinitionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the game definition associated with the promotion.

This field is a relationship field.

**Relationship Name:** GameDefinition

**Relationship Type:** Lookup

**Refers To:** GameDefinition

### ImageUrl

**Type:** url

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The URL of the promotion image. Supported formats are JPG, PNG, and BMP. The image must be less than 5 MB and 128x128 pixels. This field is available in API version 57.0 and later.

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the promotion is active. This field is available in API version 52.0 and later.

### IsCloned

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the promotion has been created by cloning an existing promotion. This field is available in API version 61.0 and later.

The default value is `false`.

### IsEnrollmentRequired

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether members must enroll to participate in the promotion (`true`) or not (`false`). When this field is `true`, `EnrollmentStartDate` is required.

### IsPointsWithFactor

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether points credited for the promotion are calculated by multiplying the transaction amount by a multiplier (`true`) or not (`false`). For example, to credit points worth twice the transaction amount, set this field to `true` and set `PointFactor` to 2. This field is available in API version 52.0 and later.

The default value is `False`.

### IsQuickPromotion

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the records represent a quick promotion (`true`) or not (`false`). This field is available in API version 57.0 and later.

The default value is `false`.

### IssuedVoucherCount

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The number of vouchers that have been issued for the promotion until now. This field is available in API version 52.0 and later.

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

**Description:** The loyalty program currency for the promotion. This field is required when `FulfillmentAction` is `CreditPoints`.

This is a relationship field.

**Relationship Name:** LoyaltyProgramCurrency

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgramCurrency

### LoyaltyProgramId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The loyalty program associated with the promotion.

This is a relationship field.

**Relationship Name:** LoyaltyProgram

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgram

### LoyaltyPromotionType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The type of promotion. Standard rewards members immediately after they perform an activity. Cumulative rewards members after they achieve a defined target value. Joint is a promotion run with one or more partners.

Possible values are:

-   `Cumulative`
-   `Standard`
-   `Joint`

This field is available in API version 55.0 and later.

### MaximumLiabilityAmount

**Type:** currency

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The maximum liability that the loyalty program can incur for this promotion.

### MaximumRewardValue

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The total value that can be accumulated for the promotion.

### MaximumVoucherCount

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The maximum number of vouchers that can be issued by the promotion. This field is available in API version 52.0 and later.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Unique identifier for the promotion.

### Objective

**Type:** textarea

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** Business objective of the promotion. For example, launching a new product, keeping customers satisfied, or clearing stock.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The ID of the user who owns this record.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### PersonalizationType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The personalization engine for the promotion. Individual Personalization sources per-member target values from Salesforce. Bring Your Own Model receives targets from an external system.

Possible values are:

-   `BringYourOwnModel`—Connected Model
-   `BringYourOwnModelPPU`—External Model
-   `IndividualPersonalization`—Predictive AI Model
-   `NoPersonalization`—No Personalization

### PointFactor

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The multiplier applied to the transaction amount to determine the number of points credited for the promotion. For example, a value of 2 credits points worth twice the transaction amount. This field is used when `IsPointsWithFactor` is `true`. This field is available in API version 52.0 and later.

### PriorityNumber

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The priority number of the promotion. This field is available in API version 60.0 and later, where Global Promotions Management is enabled.

### ProductCatalogId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the product catalog associated with the promotion. This field is available in API version 60.0 and later, where Global Promotions Management is enabled.

This field is a relationship field.

**Relationship Name:** ProductCatalog

**Relationship Type:** Lookup

**Refers To:** ProductCatalog

### PromotionCode

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The unique code of the promotion. This field is available in API version 60.0 and later, where Global Promotions Management is enabled.

### PromotionConfiguration

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** A JSON representation of a promotion's configuration, including eligibility rules and reward details. Depending on the selected template and eligibility criteria, it contains information, such as product IDs, that changes across orgs. When migrating promotions across orgs, the IDs in this JSON must match the data in the target org. Salesforce recommends using the Promotion APIs for an efficient migration instead of updating the field manually. This field is used only when IsQuickPromotion is set to true. This field is available in API version 57.0 and later.

### RelatedPromotionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the promotion that was cloned to create the promotion.

This field is a relationship field.

**Relationship Name:** RelatedPromotion

**Relationship Type:** Lookup

**Refers To:** Promotion

### RuleLibraryId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** ID of the promotion that was cloned to create the promotion. This field is available in API version 62.0 and later.

This field is a relationship field.

**Relationship Name:** RelatedPromotion

**Relationship Type:** Lookup

**Refers To:** Promotion

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. The start date of the promotion.

### StartDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The start date and time of the promotion. This field is available in API version 60.0 and later where Global Promotions Management is enabled.

### Status

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The status of the promotion.

Possible values are:

-   `Cancelled`
-   `Complete`
-   `Draft`
-   `InProgress`

### TotalRewardPoints

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The total reward points for the promotion. This field is required when `FulfillmentAction` is `CreditPoints`.

### TransactionJournalType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The type of transactions that the promotion applies to. This field is available in API version 52.0 and later.

Possible values are:

-   `Accrual`
-   `Redemption`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[PromotionChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_associated_objects_change_event.htm):** Change events are available for the object.

**[PromotionFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm):** Feed tracking is available for the object.

**[PromotionHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm):** History is available for tracked fields of the object.

**[PromotionOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_ownersharingrule.htm):** Sharing rules are available for the object.

**[PromotionShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm):** Sharing is available for the object.

