---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1141568c5c359ddf608529d87d3ae62a6255d99f17d4c79c83e12a63de986e4f
title: JobPositionPayGrade
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-jobpositionpaygrade.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-jobpositionpaygrade.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1c77dc26f1113fcd45e4eb74ea4a97037a7267d7ae3ae6de89cd6cf20477909
products:
  - Salesforce Platform
---

# JobPositionPayGrade

Represents a junction between a job position and a position pay grade. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see JobPositionPayGrade in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Job Position Pay Grade ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobPositionId`|Job Position ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PositionPayGradeId`|Position Pay Grade ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## JobPositionPayGradeHistory

History for tracked fields of JobPositionPayGrade.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Job Position Pay Grade History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobPositionPayGradeId`|Job Position Pay Grade ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

