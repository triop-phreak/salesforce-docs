---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e11ed76686dc2002655a063cd31c5eeb7ba04222df84907f192e99cfcd49f471
title: RebateProgramMemberPayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-rebateprogrammemberpayout.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-rebateprogrammemberpayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8984c05ddff030cb0f76694c3d0ae3ad3bb811ca81d1212bef9fc3ff05b7e09a
products:
  - Salesforce Platform
---

# RebateProgramMemberPayout

The payout calculated for a member for the period. For example, $1000 Jan'21 payout for ABC enterprises.

For more information, see RebateProgramMemberPayout in the *Rebate Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccruedAmount`|Accrued Amount|currency| | |18|2|
|`CalculatedRebateAmount`|Calculated Rebate Amount|currency| | |18|2|
|`CalculationDate`|Calculation Date|date| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Rebate Program Member Payout ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MemberId`|Rebate Program Member ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`PaymentId`|Rebate Payment ID|reference| |18| | |
|`PeriodId`|Rebate Program Payout Period ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalApprovedAdjustmentAmount`|Total Approved Adjustment Amount|currency| | |18|2|
|`TotalRebateAmount`|Total Rebate Amount|currency| | |18|2|

## RebateProgramMemberPayoutFeed

Feed tracking for RebateProgramMemberPayout.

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
|`LinkUrl`|Link Url|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## RebateProgramMemberPayoutHistory

History for tracked fields of RebateProgramMemberPayout.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Rebate Program Member PayoutHistory ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RebateProgramMemberPayoutId`|Rebate Program Member Payout ID|reference| |18| | |

