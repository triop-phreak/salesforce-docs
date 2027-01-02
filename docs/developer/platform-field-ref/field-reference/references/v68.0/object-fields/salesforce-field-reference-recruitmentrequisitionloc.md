---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9a4f4c71292e3a1ce89870dd831bba67a98c775d76689fd3ad7cc4537acae19
title: RecruitmentRequisitionLoc
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recruitmentrequisitionloc.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recruitmentrequisitionloc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30e962cdd745b4a8b73c20fc9fdd3071d10fa1d44784122faa4043772927bf88
products:
  - Salesforce Platform
---

# RecruitmentRequisitionLoc

Represents a junction between recruitment requisition and location This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see RecruitmentRequisitionLoc in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Recruitment Requisition Location ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`RecruitmentRequisitionId`|Recruitment Requisition ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## RecruitmentRequisitionLocHistory

History for tracked fields of RecruitmentRequisitionLoc.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Recruitment Requisition Location History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`RecruitmentRequisitionLocId`|Recruitment Requisition Location ID|reference| |18| | |

