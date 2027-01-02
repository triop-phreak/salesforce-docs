---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7cf9d978526ae9e71b915e8bce021b85e7a31fec699f7f9685b19bebb1b607b
title: PositionQualification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-positionqualification.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-positionqualification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3995c9d6938739c8a0be25b82a627ecea5045ea0e12e501506667c4f203fd68
products:
  - Salesforce Platform
---

# PositionQualification

Represents a position-based qualification. For example, Communication Skills for a Program and Management Analyst position. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PositionQualification in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Position Qualification ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Position Qualification Name|string| |255| | |
|`PositionId`|Position ID|reference| |18| | |
|`QualificationReferenceRecordId`|Qualification Reference Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## PositionQualificationHistory

History for tracked fields of PositionQualification.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Position Qualification History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PositionQualificationId`|Position Qualification ID|reference| |18| | |

