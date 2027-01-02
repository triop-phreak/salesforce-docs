---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85b74f1c360812c97992e42e23cb49e62356f78ca144afb73e969ee9c297230d
title: LoyaltyProgramMbrPromotion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltyprogrammbrpromotion.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltyprogrammbrpromotion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d849a82bc8f97820b016175b649e4e90ac4704146891e3af8db07967aff6bb36
products:
  - Salesforce Platform
---

# LoyaltyProgramMbrPromotion

Represents details about the promotions to be applied for a loyalty program member. Tracks the enrollment status, promotion status, and progress for a promotion of a member. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyProgramMbrPromotion in the *Loyalty Management Developer Guide* and *Referral Marketing Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CumulativeUsageCompletePercent`|Cumulative Usage Complete Percentage|percent| | |5|2|
|`CumulativeUsageCompleted`|Cumulative Usage Completed|int|9| | | |
|`CumulativeUsageTarget`|Cumulative Usage Target|int|9| | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Loyalty Program Member Promotion ID|id| |18| | |
|`IsAutoEnrolled`|Automatically Enrolled|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEnrollmentActive`|Enrollment active|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyProgramMemberId`|Loyalty Program Member ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`PromotionId`|Promotion ID|reference| |18| | |
|`ReferralCode`|Referral Code|string| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyProgramMbrPromotionHistory

History for tracked fields of LoyaltyProgramMbrPromotion.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Program Member Promotion History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyProgramMbrPromotionId`|Loyalty Program Member Promotion ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

