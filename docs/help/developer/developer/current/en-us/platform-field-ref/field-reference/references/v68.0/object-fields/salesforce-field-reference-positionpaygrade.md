---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1bd21a2320fbc377122dbbe8a3da88bf4283f7d2c56353db006bea102b147d8
title: PositionPayGrade
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-positionpaygrade.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-positionpaygrade.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1a448081d9924faac8e118b11844d61a1fdf1478c9de674759d0f3783ded946
products:
  - Salesforce Platform
---

# PositionPayGrade

Represents a junction between a position and a pay grade. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PositionPayGrade in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Position Pay Grade ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PayGradeId`|Pay Grade ID|reference| |18| | |
|`PositionId`|Position ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PositionPayGradeHistory

History for tracked fields of PositionPayGrade.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Position Pay Grade History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PositionPayGradeId`|Position Pay Grade ID|reference| |18| | |

