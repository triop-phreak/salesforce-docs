---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dddcc9b3925f92de1c5afb674edc92ef1757145d566e6fd86df4d8f0c7ccee1c
title: PromotionPartyUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/global-promotions-management/standard-objects/sforce-api-objects-promotionpartyusage.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionpartyusage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c8927a2418cbef108f3769bc219b10ff04521438ba0602df51476f449a6e6ed
products:
  - Marketing
---

# PromotionPartyUsage

Represents the details of number of times a promotion has been used by a customer. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

PromotionPartyUsage is only available in orgs where Global Promotions Management is enabled. In addition, to track member-level promotion usage for Loyalty, the org feature Track Member Progress for Engagement Trails Using Promotion Party Usage must be enabled. Without this setting, UsageCount is not updated when transaction journals are processed.

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: ID of the account associated with the organization that has used the promotion.

    This field is a relationship field.

-   **Relationship Name**: Account
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### ActivityCompletionDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time by which the member must complete the activity to be eligible for promotion rewards.

### ActivityStartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time from which the member can start the activity to be eligible for promotion rewards.

### AdditionalAttributeInfo

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Specifies the details of the additional promotional attribute for Contact, Account or a member in JSON format.

### AggregateStreakActvtyValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Reserved for future use. This field is available in API version 69.0 and later.

### ConsecutiveStreakCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reserved for future use. This field is available in API version 69.0 and later.

### ContactId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: ID of the contact associated with the person who has used the promotion.

    This field is a relationship field.

-   **Relationship Name**: Contact
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### CurrentStreakEndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Reserved for future use. This field is available in API version 69.0 and later.

### CurrentStreakProgressCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reserved for future use. This field is available in API version 69.0 and later.

### CurrentStreakStartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Reserved for future use. This field is available in API version 69.0 and later.

### EnrollmentEffectiveDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time at which the customer enrolled in the promotion.

### EnrollmentExpirationDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time until which the customer stays enrolled in the promotion.

### EnrollmentOfferId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The offer through which the customer enrolled in the promotion.

    This field is a relationship field.

-   **Relationship Name**: EnrollmentOffer
-   **Refers To**: Offer

### IssuedVoucherCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of vouchers that have been issued to the customer as the associated promotion’s reward.

### IsPartyEnrolled

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the customer is enrolled in the promotion (true) or not (false).
-   **Default value**: `false`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastStreakActivityDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Reserved for future use. This field is available in API version 69.0 and later.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### LoyaltyProgramMemberId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: ID of the loyalty program member who has used the promotion.

    This field is a relationship field.

-   **Relationship Name**: LoyaltyProgramMember
-   **Relationship Type**: Lookup
-   **Refers To**: LoyaltyProgramMember

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The autogenerated unique number of the record.

### OrderCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of orders for which the customer has applied the promotion.

### PartyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the person or the organization that has been provided the discount.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Party
-   **Relationship Type**: Master-detail
-   **Refers To**: Account, Contact, LoyaltyProgramMember

### PersonalizedEasyTarget

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The personalized target value that a loyalty program member must reach to earn the first reward. This field is used only when the related promotion has personalized reward targets.

### PersonalizedHardTarget

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The personalized target value that a loyalty program member must reach to earn the third reward. This value is a higher goal than the moderate target. This field is used only when the related promotion has personalized reward targets.

### PersonalizedModerateTarget

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The personalized target value that a loyalty program member must reach to earn the second reward. This value is a moderately higher goal than the base target. This field is used only when the related promotion has personalized reward targets.

### PersonalizedTargetInformation

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: A JSON string containing personalized target and reward pairs for each milestone. This field is used only when the related promotion has personalized reward targets.

### PointsCredited

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of points that have been credited to a loyalty program member as the associated promotion’s reward.

### PromotionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. ID of the promotion for which the customer’s usage is tracked.

    This field is a relationship field.

-   **Relationship Name**: Promotion
-   **Relationship Type**: Lookup
-   **Refers To**: Promotion

### StreakJourneyEndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Reserved for future use. This field is available in API version 69.0 and later.

### StreakJourneyStartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Reserved for future use. This field is available in API version 69.0 and later.

### TotalCompletedStreakCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Reserved for future use. This field is available in API version 69.0 and later.

### Type

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The type of customer for whom the promotion usage is tracked.
-   **Possible values**:

    -   `Account`
    -   `Contact`
    -   `LoyaltyProgramMember`—Loyalty Program Member

### UsageCount

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The number of times a party has used a promotion. This value is checked against the corresponding PromotionLimit.Value when the Eligible Promotions List (POST) resource is called. If UsageCount equals or exceeds the limit, the promotion is excluded from the eligible promotions response and is not applied to subsequent transactions.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PromotionPartyUsageFeed](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [PromotionPartyUsageHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

