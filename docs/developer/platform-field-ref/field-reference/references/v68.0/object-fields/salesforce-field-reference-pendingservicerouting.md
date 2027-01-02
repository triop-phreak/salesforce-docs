---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 410083ec92ceab2b651971c08a6c9da8a918108301e2885fea62fe5c216ee7ab
title: PendingServiceRouting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-pendingservicerouting.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-pendingservicerouting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0597d429cb7adc88e2da0783de3be905399044698baa6ed342fb8bd42d09c7d7
products:
  - Salesforce Platform
---

# PendingServiceRouting

Represents the routing details of a work item that’s waiting to be routed or assigned. This object is available in API version 40.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [PendingServiceRouting](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_pendingservicerouting.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AgenticWorkerReferenceObjId`|Agentic Worker Reference Object ID|reference| |18| | |
|`BotId`|Bot ID|reference| |18| | |
|`BotType`|Bot Type|picklist| |255| | |
|`CapacityPercentage`|Capacity Percentage|percent| | |5|2|
|`CapacityWeight`|Capacity Weight|double| | |10|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomRequestedDateTime`|Custom Requested Date|datetime| | | | |
|`DropAdditionalSkillsTimeout`|Drop Additional Skills Time-Out|int|9| | | |
|`GroupId`|Group ID|reference| |18| | |
|`Id`|Pending Service Routing ID|id| |18| | |
|`IsConference`|Is Conference|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInterruptible`|Is Interruptible|boolean| | | | |
|`IsPreferredUserRequired`|Is Preferred User Required|boolean| | | | |
|`IsPushAttempted`|Is Push Attempted|boolean| | | | |
|`IsPushed`|Is Pushed|boolean| | | | |
|`IsReadyForRouting`|Is Ready For Routing|boolean| | | | |
|`IsTransfer`|Is Transfer|boolean| | | | |
|`LastDeclinedAgentSession`|Last Declined Agent Session|string| |200| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PausedCapacityPercentage`|Percentage of Capacity for Paused Work Items|percent| | |5|2|
|`PausedCapacityWeight`|Units of Capacity for Paused Work Items|double| | |10|2|
|`PreferredUserId`|User ID|reference| |18| | |
|`PushTimeout`|Push Time-Out|int|9| | | |
|`QueueId`|Queue ID|reference| |18| | |
|`RoutingModel`|Queue's Routing Model|picklist| |255| | |
|`RoutingPriority`|Routing Priority|int|9| | | |
|`RoutingType`|Routing Type|picklist| |255| | |
|`ScheduledRoutingDateTime`|Scheduled Routing Date Time|datetime| | | | |
|`Serial`|Serial|int|9| | | |
|`ServiceChannelId`|Service Channel ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetAcceptDateTime`|Target Accept Date Time|datetime| | | | |
|`TransferRequesterId`|User ID|reference| |18| | |
|`WorkItemId`|WorkItem ID|reference| |18| | |

## PendingServiceRoutingShare

Sharing for PendingServiceRouting.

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

