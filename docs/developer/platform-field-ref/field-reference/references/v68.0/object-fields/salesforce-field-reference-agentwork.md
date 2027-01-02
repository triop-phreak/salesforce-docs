---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f10a7e093fe746323a6a1e0bbbb9dd4b3a0192380a3862aefaef9c8e4c0a460
title: AgentWork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-agentwork.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-agentwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbaa0b7082aab8f0b071becde3bd6dd3335d993ae53e18f78feb6e43e32b0349
products:
  - Salesforce Platform
---

# AgentWork

Represents a work assignment that’s been routed to an agent. If the work is transferred to another agent, a new AgentWork record is created. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [AgentWork](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_agentwork.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AbandonedDateTime`|Abandoned Date Time|datetime| | | | |
|`AcceptDateTime`|Accept Date|datetime| | | | |
|`ActiveTime`|Active Time|int|9| | | |
|`AcwExtensionCount`|After Conversation Work Extension Count|int|9| | | |
|`AcwExtensionDuration`|After Conversation Work Extension Duration|int|9| | | |
|`AfterConversationActualTime`|After Conversation Work Actual Time|int|9| | | |
|`AgentCapacityWhenDeclined`|Agent Capacity when Declined|double| | |10|2|
|`AgentIntCapacityWhenDeclined`|Agent Interruptible Capacity when Declined|double| | |10|2|
|`AgenticWorkerReferenceObjId`|Agentic Worker Reference Object ID|reference| |18| | |
|`AssignedDateTime`|Assign Date|datetime| | | | |
|`BotId`|Bot ID|reference| |18| | |
|`BotType`|Bot Type|picklist| |255| | |
|`CancelDateTime`|Cancel Date|datetime| | | | |
|`CapacityPercentage`|Percentage of Capacity|percent| | |5|2|
|`CapacityWeight`|Units of Capacity|double| | |10|2|
|`CloseDateTime`|Close Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeclineDateTime`|Decline Date|datetime| | | | |
|`DeclineReason`|Decline Reason|string| |200| | |
|`FinalStatusTime`|Final Status Time|datetime| | | | |
|`HandleTime`|Handle Time|int|9| | | |
|`Id`|Agent Work ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInterruptible`|Is Interruptible|boolean| | | | |
|`IsPreferredUserRequired`|Is Preferred User Required|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OriginalGroupId`|Group ID|reference| |18| | |
|`OriginalQueueId`|Queue ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PausedCapacityPercentage`|Percentage of Capacity for Paused Work Items|percent| | |5|2|
|`PausedCapacityWeight`|Units of Capacity for Paused Work Items|double| | |10|2|
|`PendingServiceRoutingId`|Pending Service Routing ID|reference| |18| | |
|`PreferredUserId`|User ID|reference| |18| | |
|`PushTimeout`|Push Time-Out|int|9| | | |
|`PushTimeoutDateTime`|Push Time-Out Date|datetime| | | | |
|`RequestDateTime`|Request Date|datetime| | | | |
|`RoutingModel`|Routing Model|picklist| |255| | |
|`RoutingPriority`|Routing Priority|int|9| | | |
|`RoutingType`|Routing Type|picklist| |255| | |
|`ScheduledRoutingDateTime`|Scheduled Routing Date Time|datetime| | | | |
|`ServiceChannelId`|Service Channel ID|reference| |18| | |
|`ShouldSkipCapacityCheck`|Should Skip Capacity Check|boolean| | | | |
|`SpeedToAnswer`|Speed To Answer|int|9| | | |
|`Status`|Status|picklist| |255| | |
|`StatusReason`|Status Reason|string| |200| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetAcceptDateTime`|Target Accept Date Time|datetime| | | | |
|`TransferRequesterId`|User ID|reference| |18| | |
|`UserId`|User ID|reference| |18| | |
|`WorkItemId`|WorkItem ID|reference| |18| | |

## AgentWorkShare

Sharing for AgentWork.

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

