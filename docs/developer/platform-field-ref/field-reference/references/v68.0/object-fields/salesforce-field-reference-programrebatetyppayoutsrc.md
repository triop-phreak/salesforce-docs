---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea87a01d18131cf698c743c0e92a45afdc4d2c3a7daac30e2784692eddb8180d
title: ProgramRebateTypPayoutSrc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-programrebatetyppayoutsrc.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-programrebatetyppayoutsrc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b75fac29fbee53af6b9169a98fc601f817faf03fa20afd5b9cce83b9675cf9cd
products:
  - Salesforce Platform
---

# ProgramRebateTypPayoutSrc

The rebate amount and the tier applied calculated for each row in the aggregate. There is a 1 to 1 relation between payout source and aggregate.

For more information, see ProgramRebateTypPayoutSrc in the *Rebate Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccrualRate`|Accrual Rate|double| | |18|2|
|`AccruedAmount`|Accrued Amount|currency| | |18|2|
|`AggregateIdentifierId`|Aggregate Source ID|reference| |18| | |
|`BenefitQualifierValue`|Benefit Qualifier Value|double| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Program Rebate Type Payout Source ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MeasureValue`|Measure Value|double| | |18|2|
|`MemberId`|Rebate Program Member ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`ProgramRebateTypeBenefitId`|Rebate Type Benefit ID|reference| |18| | |
|`ProgramRebateTypePayoutId`|Program Rebate Type Payout ID|reference| |18| | |
|`RebateAmount`|Rebate Amount|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProgramRebateTypPayoutSrcFeed

Feed tracking for ProgramRebateTypPayoutSrc.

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

## ProgramRebateTypPayoutSrcHistory

History for tracked fields of ProgramRebateTypPayoutSrc.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Program Rebate Type Payout SourceHistory ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProgramRebateTypPayoutSrcId`|Program Rebate Type Payout Source ID|reference| |18| | |

