---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a267a054b69b1562638f81e1ea26206d2526b902ff95afe1b4592b718ac9115
title: ApplicationStageDefExt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-applicationstagedefext.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-applicationstagedefext.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67396b6c4d8ff9a46e71af8dd9f870674319662399730610ec27b4fdfae40f13
products:
  - Salesforce Platform
---

# ApplicationStageDefExt

Represents the translation of a stage of an application. This object is available in API version 68.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ApplicationStageDefExt in the *Education Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationStageDefinitionId`|Application Stage Definition ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Application Stage Definition Extension ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ApplicationStageDefExtHistory

History for tracked fields of ApplicationStageDefExt.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationStageDefExtId`|Application Stage Definition Extension ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Application Stage Definition Extension History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

