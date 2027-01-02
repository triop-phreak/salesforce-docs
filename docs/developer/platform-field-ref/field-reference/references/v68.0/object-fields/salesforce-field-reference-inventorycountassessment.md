---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a758b3995424728bde9cefab0b0b6c586f0d54574577ce99072aef97e6a2c7c
title: InventoryCountAssessment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-inventorycountassessment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-inventorycountassessment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eec9b6fec86fe58281c870fad6c9ad98f46e2c9a7d2bef89dc2127298994017e
products:
  - Salesforce Platform
---

# InventoryCountAssessment

Represents an inventory count performed at a location. This object is available in API version 63.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InventoryCountAssessment in the *Agentforce Life Sciences Developer Guide* and *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualEndDateTime`|Actual End Date|datetime| | | | |
|`ActualStartDateTime`|Actual Start Date|datetime| | | | |
|`AssigneeId`|Assignee ID|reference| |18| | |
|`Comment`|Comment|textarea| |32768| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Inventory Count Assessment ID|id| |18| | |
|`InventoryCountPlanId`|Inventory Count Plan ID|reference| |18| | |
|`IsBlindCount`|Blind Count|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationId`|Location ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PlannedEndDateTime`|Planned End Date|datetime| | | | |
|`PlannedStartDateTime`|Planned Start Date|datetime| | | | |
|`Purpose`|Purpose|picklist| |40| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |
|`VerificationSubmittedDate`|Verification Submitted Date|datetime| | | | |
|`VerifierComment`|Verifier Comment|textarea| |5000| | |
|`VerifierId`|Verifier ID|reference| |18| | |

## InventoryCountAssessmentHistory

History for tracked fields of InventoryCountAssessment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Inventory Count Assessment History ID|id| |18| | |
|`InventoryCountAssessmentId`|Inventory Count Assessment ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## InventoryCountAssessmentShare

Sharing for InventoryCountAssessment.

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

