---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d9883bc445c3e87abd04e2d9c58430786230a1cf511e029f3c22c022249cceb
title: ActnblListKeyPrfmIndAsgnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actnbllistkeyprfmindasgnt.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actnbllistkeyprfmindasgnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3469349c3959edca8a4f7b3100dcd56c5c7d7561a4f72e1f4e888af22ae03d84
products:
  - Salesforce Platform
---

# ActnblListKeyPrfmIndAsgnt

Represents the key performance indicators (KPIs) that are shown on KPI Bar. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ActnblListKeyPrfmIndAsgnt in the *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionableListId`|Actionable List ID|reference| |18| | |
|`ActionableListMemberStatusId`|Actionable List Member Status ID|reference| |18| | |
|`ActnblListKeyPrfmIndDefId`|Actionable List Key Performance Indicator Definition ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DisplayOrder`|Display Order|int|9| | | |
|`Id`|Actionable List Key Performance Indicator Assignment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ActnblListKeyPrfmIndAsgntHistory

History for tracked fields of ActnblListKeyPrfmIndAsgnt.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActnblListKeyPrfmIndAsgntId`|Actionable List Key Performance Indicator Assignment ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Actionable List Key Performance Indicator Assignment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

