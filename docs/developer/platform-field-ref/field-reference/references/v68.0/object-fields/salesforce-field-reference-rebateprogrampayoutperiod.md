---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8c034e864c8b3f6967ec7adcbcde699f43db034ca7ea1f56cc9820baa047485
title: RebateProgramPayoutPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-rebateprogrampayoutperiod.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-rebateprogrampayoutperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3294346e800f924fb3a2a44c34e37735379c628c25f4dbdb3ab5517713d30584
products:
  - Salesforce Platform
---

# RebateProgramPayoutPeriod

The period of the payout calculation. For example, 1st to 31st Jan, or 1st Dec to 14th Dec.

For more information, see RebateProgramPayoutPeriod in the *Rebate Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndDate`|End Date|date| | | | |
|`Id`|Rebate Program Payout Period ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastCalculationDate`|Last Calculation Date|date| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MemberPayoutCount`|Number of Member Payouts|int|9| | | |
|`Name`|Name|string| |255| | |
|`PayoutCalculationDate`|Payout Calculation Date|date| | | | |
|`RebateProgramId`|Rebate Program ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalApprovedAmount`|Total Approved Amount|currency| | |18|2|
|`TotalRejectedAmount`|Total Rejected Amount|currency| | |18|2|
|`TransactionGracePeriodDate`|Transaction Grace Date|date| | | | |

## RebateProgramPayoutPeriodFeed

Feed tracking for RebateProgramPayoutPeriod.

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

## RebateProgramPayoutPeriodHistory

History for tracked fields of RebateProgramPayoutPeriod.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Rebate Program Payout PeriodHistory ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RebateProgramPayoutPeriodId`|Rebate Program Payout Period ID|reference| |18| | |

