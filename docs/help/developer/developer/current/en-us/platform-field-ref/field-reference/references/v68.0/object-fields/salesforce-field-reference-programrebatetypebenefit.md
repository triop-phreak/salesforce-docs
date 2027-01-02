---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0855b0ecab970f40001064b7dbe81039f5b07f3b931516299ce2149e18f8007
title: ProgramRebateTypeBenefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-programrebatetypebenefit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-programrebatetypebenefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a0639ca395e41a14647e0a1e0627f580bbcb97aca52a7258a1578c23f883dc5
products:
  - Salesforce Platform
---

# ProgramRebateTypeBenefit

Defines the benefit matrix for the rebate type. For example, 5% or $200.

For more information, see ProgramRebateTypeBenefit in the *Rebate Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitValue`|Applied Benefit|double| | |18|4|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveEndDate`|Effective End Date|date| | | | |
|`EffectiveStartDate`|Effective Start Date|date| | | | |
|`Id`|Rebate Type Benefit ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MaximumMeasureFieldValue`|Maximum Measure Field Value|double| | |18|2|
|`MaximumQualifyingValue`|Maximum Range Value|double| | |18|2|
|`MinimumQualifyingValue`|Minimum Range Value|double| | |18|2|
|`Name`|Name|string| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProgramRebateTypeId`|Program Rebate Type ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProgramRebateTypeBenefitFeed

Feed tracking for ProgramRebateTypeBenefit.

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

## ProgramRebateTypeBenefitHistory

History for tracked fields of ProgramRebateTypeBenefit.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Program Rebate Type BenefitHistory ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProgramRebateTypeBenefitId`|Rebate Type Benefit ID|reference| |18| | |

