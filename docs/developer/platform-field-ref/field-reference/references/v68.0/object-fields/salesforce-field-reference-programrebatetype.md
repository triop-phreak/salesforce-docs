---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 028e525511e8c76040abb6ac84e6290b65f97c8bfef231dec4a1278ab6b4eec0
title: ProgramRebateType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-programrebatetype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-programrebatetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8dd82898ca84ec272e1fc7c47190ed0a6b58afaacbaee726134543d305eb360
products:
  - Salesforce Platform
---

# ProgramRebateType

Provide the rebate types that are part of this program. For example, volume rebate, revenue rebate, or rebate on every transaction.

For more information, see ProgramRebateType in the *Rebate Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccrualRate`|Accrual Rate|double| | |18|2|
|`AggregateObjectName`|Custom Object Definition ID|picklist| |255| | |
|`BenefitQualifierField`|Custom Field Definition ID|picklist| |255| | |
|`CalcObjectId`|Batch Calculation Job Definition ID|reference| |18| | |
|`CalculationBasis`|Calculation Basis|picklist| |255| | |
|`CalculationMethod`|Calculation Method|picklist| |255| | |
|`CalculationType`|Calculation Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FilterAction`|Filter Action|picklist| |255| | |
|`FilterCriteria`|Filter Criteria|textarea| |4000| | |
|`FilterLogic`|Filter Logic|string| |255| | |
|`Id`|Program Rebate Type ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsIntegratable`|Integratable|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MeasureField`|Custom Field Definition ID|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProductFilterType`|Product Filter Type|picklist| |255| | |
|`RebateMeasureType`|Measure Type|picklist| |255| | |
|`RebateProgramId`|Rebate Program ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnitOfMeasureId`|Unit of Measure ID|reference| |18| | |

## ProgramRebateTypeFeed

Feed tracking for ProgramRebateType.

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

## ProgramRebateTypeHistory

History for tracked fields of ProgramRebateType.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Program Rebate TypeHistory ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProgramRebateTypeId`|Program Rebate Type ID|reference| |18| | |

## ProgramRebateTypeShare

Sharing for ProgramRebateType.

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

