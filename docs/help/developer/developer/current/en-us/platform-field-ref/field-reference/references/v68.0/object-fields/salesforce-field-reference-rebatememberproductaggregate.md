---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb7df5161ca8be574424c67b9ae6938db998bb26e52e80b6a3570af28cf30c6d
title: RebateMemberProductAggregate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-rebatememberproductaggregate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-rebatememberproductaggregate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a952d7221faee84c25e7b7bf55ae46d58f4b55a45f64e8d30bc67025f927919f
products:
  - Salesforce Platform
---

# RebateMemberProductAggregate

Stores the post calculation summary of journal transactions by member, period, and rebate type. For example, ABC enterprises for May 2021 against Vol Rebate on Radius category, did a total quantity of 150 units and transaction amount of $80,000.

For more information, see RebateMemberProductAggregate in the *Rebate Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AggregateReferenceNumber`|Aggregate Reference Number|string| |50| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`GrowthAmount`|Growth Amount|currency| | |18|2|
|`GrowthAmountPercent`|Growth Amount Percent|percent| | |16|2|
|`GrowthQuantity`|Growth Quantity|double| | |18|2|
|`GrowthQuantityPercent`|Growth Quantity Percent|percent| | |16|2|
|`Id`|Rebate Aggregate Object ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PriorTotalQuantity`|Prior Total Quantity|double| | |18|2|
|`PriorTotalTransactionAmount`|Prior Total Transaction Amount|currency| | |18|2|
|`ProductId`|Product ID|reference| |18| | |
|`ProgramRebateTypeId`|Program Rebate Type ID|reference| |18| | |
|`RebateProgramMemberId`|Rebate Program Member ID|reference| |18| | |
|`RebateProgramPayoutPeriodId`|Rebate Program Payout Period ID|reference| |18| | |
|`RollupProgramMemberId`|Rollup Program Member ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalQuantity`|Total Quantity|double| | |18|2|
|`TotalTransactionAmount`|Total Transaction Amount|currency| | |18|2|
|`TransactionJournalId`|Transaction Journal ID|reference| |18| | |

## RebateMemberProductAggregateFeed

Feed tracking for RebateMemberProductAggregate.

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

## RebateMemberProductAggregateHistory

History for tracked fields of RebateMemberProductAggregate.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Rebate Member Product AggregateHistory ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RebateMemberProductAggregateId`|Rebate Aggregate Object ID|reference| |18| | |

## RebateMemberProductAggregateShare

Sharing for RebateMemberProductAggregate.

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

