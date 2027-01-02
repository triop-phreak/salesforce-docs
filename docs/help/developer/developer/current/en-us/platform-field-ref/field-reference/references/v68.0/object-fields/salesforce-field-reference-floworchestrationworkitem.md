---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b27e3f4aa71ce4c9fb1d812c956e8c9019a88f8dbc71b77ec7de15f7c1d1db35
title: FlowOrchestrationWorkItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-floworchestrationworkitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-floworchestrationworkitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 091e591553d2ef98d4c4f5ead367c18244af4d8cc3a2549001680d597277cf1e
products:
  - Salesforce Platform
---

# FlowOrchestrationWorkItem

Represents a work item associated with a run-time instance of an interactive step in a run-time instance of an orchestration. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FlowOrchestrationWorkItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_floworchestrationworkitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssigneeId`|Assignee ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`ElapsedTimeSinceAsgntInSec`|Time Since Assignment|long|18| | | |
|`ElapsedTimeSinceCreationInSec`|Time Since Creation|long|18| | | |
|`FlowType`|Flow Type|picklist| |255| | |
|`Id`|Orchestration Work Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Label`|Step|string| |80| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OrchestrationName`|Orchestration Developer Name|string| |80| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentWorkItemId`|Orchestration Work Item ID|reference| |18| | |
|`RelatedRecordId`|Context Record ID|reference| |18| | |
|`ScreenFlow`|Screen Flow ID|picklist| |255| | |
|`ScreenFlowInputs`|Screen Flow Inputs|textarea| |32768| | |
|`Status`|Status|picklist| |255| | |
|`StepInstanceId`|Orchestration Step Run ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## FlowOrchestrationWorkItemShare

Sharing for FlowOrchestrationWorkItem.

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

