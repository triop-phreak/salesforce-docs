---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64a3bef7a2b4259ca813004b87cfd3775608d45cff57b9578383b586d2de157d
title: ActionableList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actionablelist.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actionablelist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa26c205273aa782f58613199bb99cb8fbee25d354be455f6b949f8e664db130
products:
  - Salesforce Platform
---

# ActionableList

Represents an actionable list. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ActionableList in the *Agentforce Life Sciences Developer Guide* and *Industries Common Resources Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionableListDefinitionId`|Actionable List Definition ID|reference| |18| | |
|`ActionableListType`|Actionable List Type|picklist| |255| | |
|`AssigneeId`|Assignee ID|reference| |18| | |
|`AssigneeType`|Assignee Type|picklist| |255| | |
|`AssignmentStatus`|Assignment Status|picklist| |255| | |
|`AutomaticAssigneeId`|AutomaticAssignee ID|reference| |18| | |
|`AutomaticAssigneeType`|Automatic Assignee Type|picklist| |255| | |
|`BatchCalcJobDefinitionId`|Batch Calculation Job Definition ID|reference| |18| | |
|`CompletionDate`|Completion Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultMemberStatusId`|Actionable List Member Status ID|reference| |18| | |
|`DefaultSortMemberField`|Default Sort Member Field|string| |255| | |
|`Description`|Description|string| |255| | |
|`Id`|Actionable List ID|id| |18| | |
|`IsActionableListConfigured`|Actionable List Configured|boolean| | | | |
|`IsAutoAssignmentAllowed`|Automatic Assignment Allowed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsExternalSourceIdMapped`|External Source Mapped|boolean| | | | |
|`IsSynchronizationAllowed`|Synchronization Allowed|boolean| | | | |
|`LastMemberAddDateTime`|Last Member Addition Date Time|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastSynchronizationDateTime`|Last Synchronization Date Time|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ListStatus`|List Status|picklist| |40| | |
|`MemberCount`|Member Count|int|9| | | |
|`MemberCountLastModDtTime`|Member Count Last Modified Date Time|datetime| | | | |
|`MemberSortOrder`|Member Sort Order|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`ObjectName`|Object Name|picklist| |255| | |
|`OmniScriptKey`|OmniScript Key|textarea| |131072| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Priority`|Priority|picklist| |255| | |
|`SegmentIdentifier`|Segment Identifier|string| |255| | |
|`SegmentMembershipTable`|Segment Membership Table|string| |255| | |
|`SourceType`|Source Type|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SyncStartDateTime`|Synchronization Start Date Time|datetime| | | | |
|`SynchronizationFailureCount`|Synchronization Failure Count|int|9| | | |
|`SynchronizationOperationType`|Synchronization Operation Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ActionableListHistory

History for tracked fields of ActionableList.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionableListId`|Actionable List ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Actionable List History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## ActionableListShare

Sharing for ActionableList.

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

