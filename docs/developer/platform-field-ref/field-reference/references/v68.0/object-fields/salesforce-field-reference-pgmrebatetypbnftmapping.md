---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0581f75b9e26e13899e10ca41aad178418061824f44aedfebf51ddd4957b5b6
title: PgmRebateTypBnftMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pgmrebatetypbnftmapping.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pgmrebatetypbnftmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd0785e1a627a70eb9f79dbe04f917c99482312b8971daf128ec31e66839c179
products:
  - Salesforce Platform
---

# PgmRebateTypBnftMapping

If benefit table is extended, defines mapping of benefit field to the aggregate object fields.

For more information, see PgmRebateTypBnftMapping in the *Rebate Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AggregateField`|Aggregate Field|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Program Rebate Type Benefit Mapping ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProgramRebateTypeId`|Program Rebate Type ID|reference| |18| | |
|`RebateTypeBenefitField`|Custom Field Definition ID|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PgmRebateTypBnftMappingFeed

Feed tracking for PgmRebateTypBnftMapping.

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

## PgmRebateTypBnftMappingHistory

History for tracked fields of PgmRebateTypBnftMapping.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Program Rebate Type Benefit MappingHistory ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PgmRebateTypBnftMappingId`|Program Rebate Type Benefit Mapping ID|reference| |18| | |

