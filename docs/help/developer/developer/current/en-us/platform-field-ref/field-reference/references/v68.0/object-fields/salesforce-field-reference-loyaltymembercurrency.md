---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2695d28f2f6910ca7247864af33fdac67321902f3e3c9a75e48d99bb10f2243
title: LoyaltyMemberCurrency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltymembercurrency.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltymembercurrency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 453cb80e6454987c6b2662ede2b777793e54b8735600fa8e895f1c5b5a29523e
products:
  - Salesforce Platform
---

# LoyaltyMemberCurrency

Represents the information about point balance for a member and a particular currency. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyMemberCurrency in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BalanceBeforeReset`|Balance Before Reset|double| | |18|4|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EscrowPointsBalance`|Escrow Points Balance|double| | |18|4|
|`ExpirablePoints`|Total Expirable Points|double| | |18|4|
|`Id`|Loyalty Member Currency ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastAccrualProcessedDate`|Last Accrual Processed Date|datetime| | | | |
|`LastEscrowProcessedDate`|Last Escrow Processed Date|datetime| | | | |
|`LastExpirationProcessRunDate`|Last Expiration Process Run Date|date| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastPointsAggregationDate`|Last Points Aggregation Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastResetDate`|Last Reset Date|date| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyMemberId`|Loyalty Program Member ID|reference| |18| | |
|`LoyaltyProgramCurrencyId`|Currency ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`NextResetDate`|Next Reset Date|date| | | | |
|`PointsBalBeforeSecondLastReset`|Points Balance Bef Second To Last Reset|double| | |18|4|
|`PointsBalance`|Points Balance|double| | |18|4|
|`RedemStlPendFromDateTime`|Redemption Settlement Pending From Date Time|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalEscrowPointsAccrued`|Total Escrow Points Accrued|double| | |18|4|
|`TotalEscrowRolloverPoints`|Total Escrow Rollover Points|double| | |18|4|
|`TotalPointsAccrued`|Total Points Accrued|double| | |18|4|
|`TotalPointsExpired`|Total Points Expired|double| | |18|4|
|`TotalPointsRedeemed`|Total Points Redeemed|double| | |18|4|

## LoyaltyMemberCurrencyFeed

Feed tracking for LoyaltyMemberCurrency.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## LoyaltyMemberCurrencyHistory

History for tracked fields of LoyaltyMemberCurrency.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Member Currency History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyMemberCurrencyId`|Loyalty Member Currency ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

