---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2da3b48551683531aa4342a9df330defe6b7dbb669137a866c6c54e36a5cbabc
title: JobPositionQualification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-jobpositionqualification.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-jobpositionqualification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d9c58e16c6082b58787aacf95eb03ba8faad60a6f701685597a8e7a5a3a9367
products:
  - Salesforce Platform
---

# JobPositionQualification

Represents qualification required for a specific job position. For example, Data Visualization for a Program and Management Analyst position. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see JobPositionQualification in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Job Position Qualification ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobPositionId`|Job Position ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Job Position Qualification Name|string| |255| | |
|`QualificationReferenceRecordId`|Qualification Reference Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## JobPositionQualificationHistory

History for tracked fields of JobPositionQualification.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Job Position Qualification History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobPositionQualificationId`|Job Position Qualification ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

