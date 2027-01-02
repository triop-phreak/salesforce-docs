---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dbbe7758ece9432405eb68508afdaef72db3b85a2d5c5620094fadb62992367
title: ProgramRebateTypeFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-programrebatetypefilter.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-programrebatetypefilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7d75e3cf1a124a838580ee28718eb2547be5e94ad829f7babfcd8ff204c91ce
products:
  - Salesforce Platform
---

# ProgramRebateTypeFilter

The definition that filters the transaction journals eligible for a rebate type. This filter definition is used in the rebates data processing engines.

For more information, see ProgramRebateTypeFilter in the *Rebate Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FilterField`|Custom Field Definition ID|picklist| |255| | |
|`Id`|Program Rebate Type Filter ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Operator`|Operator|picklist| |255| | |
|`ProgramRebateTypeId`|Program Rebate Type ID|reference| |18| | |
|`Sequence`|Sequence|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Value|string| |255| | |

## ProgramRebateTypeFilterFeed

Feed tracking for ProgramRebateTypeFilter.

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

## ProgramRebateTypeFilterHistory

History for tracked fields of ProgramRebateTypeFilter.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Program Rebate Type FilterHistory ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProgramRebateTypeFilterId`|Program Rebate Type Filter ID|reference| |18| | |

