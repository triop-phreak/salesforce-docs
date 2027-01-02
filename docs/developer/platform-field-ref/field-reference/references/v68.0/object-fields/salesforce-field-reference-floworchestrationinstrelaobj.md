---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 887d967c09b30b063169d457f828c34a54f783fa25a0d4175402a12a3c0d254b
title: FlowOrchestrationInstRelaObj
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-floworchestrationinstrelaobj.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-floworchestrationinstrelaobj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c092bda6f283f6882807d3eda1f42693b98659a6d78281813d39e2df580b64b
products:
  - Salesforce Platform
---

# FlowOrchestrationInstRelaObj

Represents a junction between a flow orchestration instance and a related object. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FlowOrchestrationInstRelaObj in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FlowOrchestrationInstanceId`|Orchestration Run ID|reference| |18| | |
|`Id`|Flow Orchestration Instance Related Obj ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Flow Orchestration Instance Related Obj Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RelatedObjectId`|Related Object ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## FlowOrchestrationInstRelaObjHistory

History for tracked fields of FlowOrchestrationInstRelaObj.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`FlowOrchestrationInstRelaObjId`|Flow Orchestration Instance Related Obj ID|reference| |18| | |
|`Id`|Flow Orchestration Instance Related Obj History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## FlowOrchestrationInstRelaObjShare

Sharing for FlowOrchestrationInstRelaObj.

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

