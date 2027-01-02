---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d7b9e217498d39ba25384d01cf2fa625475d2cd8a6227f64b888f754aecef44
title: ProducerSplitArrangement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-producersplitarrangement.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-producersplitarrangement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9887018dd8419c30044d3878899387ec8243d3b102e5a65d21873cc1ab38f76e
products:
  - Salesforce Platform
---

# ProducerSplitArrangement

Represents a Producer Split Arrangement definition associated with an account, service, or an item. This object is available in API version 61 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProducerSplitArrangement in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssignableEndDate`|Assignable End Date|date| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveDate`|Effective Date|date| | | | |
|`EndDate`|End Date|date| | | | |
|`Id`|Producer Split Arrangement ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LineOfBusiness`|Line Of Business|picklist| |40| | |
|`LineOfCoverage`|Line Of Coverage|picklist| |40| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SplitArrangementType`|Split Arrangement Type|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProducerSplitArrangementHistory

History for tracked fields of ProducerSplitArrangement.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Producer Split Arrangement History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProducerSplitArrangementId`|Producer Split Arrangement ID|reference| |18| | |

## ProducerSplitArrangementShare

Sharing for ProducerSplitArrangement.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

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

