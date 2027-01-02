---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcf6e8c8d63a86ab6d32a7a019666b702543554a983428bf6ded4d8536796463
title: LoyaltyProgramPartner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltyprogrampartner.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltyprogrampartner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 332fa52e46050438a794342db2155bcbc71d746548945ffa9fb420d64b765f18
products:
  - Salesforce Platform
---

# LoyaltyProgramPartner

Represents partners that are associated with a given loyalty program. Partners can be an accrual partner, a redemption partner, or both. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyProgramPartner in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccrualCostperUnit`|Accrual Cost per Unit|currency| | |18|2|
|`AlertValue`|Alert Value|double| | |18|2|
|`BillingType`|Billing Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditedPoints`|Credited Points|double| | |18|2|
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DebitedPoints`|Debited Points|double| | |18|2|
|`Id`|Loyalty Program Partner ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsMemberLinkingAllowed`|Allow Linking|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastProcessedDateTime`|Last Processed Date Time|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyPartnerId`|Loyalty Program Partner ID|reference| |18| | |
|`LoyaltyProgramId`|Loyalty Program ID|reference| |18| | |
|`MemberLinkingEffEndDate`|Linking End Date|datetime| | | | |
|`MemberLinkingEffStartDate`|Linking Start Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PartnerCategory`|Program Partnership Category|picklist| |40| | |
|`PartnerIndustry`|Industry|picklist| |40| | |
|`PartnerStatus`|Status|picklist| |255| | |
|`PartnerType`|Type|picklist| |255| | |
|`PartnershipEndDate`|Program Partnership End Date|date| | | | |
|`PartnershipStartDate`|Program Partnership Start Date|date| | | | |
|`PointsBalance`|Points Balance|double| | |18|2|
|`PostpaidBillAmount`|Postpaid Bill Amount|currency| | |18|2|
|`PurchasedPoints`|Purchased Points|double| | |18|2|
|`RedemptionCostperUnit`|Redemption Cost per Unit|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyProgramPartnerHistory

History for tracked fields of LoyaltyProgramPartner.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Program Partner History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyProgramPartnerId`|Loyalty Program Partner ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## LoyaltyProgramPartnerShare

Sharing for LoyaltyProgramPartner.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

