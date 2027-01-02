---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 514007919f1dd1ad2b71a8ec80bed413764ff70eb4383054be44f8178f6a9ed8
title: ProgramRebateTypePayout
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-programrebatetypepayout.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-programrebatetypepayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e63a9e99bea19cd09a027227df8f354c27e03011306fb668a9f4dc5710cbbdb
products:
  - Salesforce Platform
---

# ProgramRebateTypePayout

The payout given to a member for a particular rebate type. For example, volume rebate payout in Jan'19 for ABC enterprises is $560, petrol engine payout for ABC in Jan'19 is $440.

For more information, see ProgramRebateTypePayout in the *Rebate Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccruedAmount`|Accrued Amount|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Program Rebate Type Payout ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProgramRebateTypeId`|Program Rebate Type ID|reference| |18| | |
|`RebateAmount`|Rebate Amount|currency| | |18|2|
|`RebateProgramMemberPayoutId`|Rebate Program Member Payout ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalBenefitQualifierValue`|Total Benefit Qualifier Value|double| | |18|2|
|`TotalMeasureValue`|Total Measure Value|double| | |18|2|

## ProgramRebateTypePayoutFeed

Feed tracking for ProgramRebateTypePayout.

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

## ProgramRebateTypePayoutHistory

History for tracked fields of ProgramRebateTypePayout.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Program Rebate Type PayoutHistory ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProgramRebateTypePayoutId`|Program Rebate Type Payout ID|reference| |18| | |

