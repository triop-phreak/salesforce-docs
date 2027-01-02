---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8fcb6afc0eee0cf9210101cc50be46aa88b5d545443a34028100090b3ec2ff7
title: GoalAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-goalassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-goalassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b25942ae07d4597b4c7df8f9d35be0cc9dc2e57e4ab2eb0a07caaddb915375c
products:
  - Salesforce Platform
---

# GoalAssignment

Represents the assignment of a goal. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see GoalAssignment in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Case Management Guide*, *Education Cloud Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssignedById`|Assigned By ID|reference| |18| | |
|`CompletionDate`|Completion Date|date| | | | |
|`CompletionPercentage`|Completion Percentage|percent| | |5|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CustomGoalName`|Custom Goal Name|string| |255| | |
|`Description`|Description|textarea| |32000| | |
|`DescriptionCodeId`|Description Code ID|reference| |18| | |
|`ExtlGoalDefIdentifier`|External Goal Definition Identifier|string| |255| | |
|`GoalAssigneeId`|Goal Assignee ID|reference| |18| | |
|`GoalDefinitionId`|Goal Definition ID|reference| |18| | |
|`GoalType`|Goal Type|string| |255| | |
|`Id`|Goal Assignment ID|id| |18| | |
|`IsContinuousGoal`|Continuous Goal|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentRecordId`|Parent Record ID|reference| |18| | |
|`Priority`|Priority|picklist| |255| | |
|`ProgressionStatus`|Progression Status|picklist| |40| | |
|`SortOrder`|Sort Order|double| | |18|0|
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SourceSystemModifiedDateTime`|Source System Modified Date|datetime| | | | |
|`SourceSystemName`|Source System Name|string| |255| | |
|`StartDate`|Start Date|date| | | | |
|`StartEventCodeId`|Start Event Code ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`StatusDate`|Status Date|datetime| | | | |
|`StatusReason`|Status Reason|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Target`|Target|double| | |12|2|
|`TargetCompletionDate`|Target Completion Date|date| | | | |
|`TargetCompletionPercentage`|Target Completion Percentage|percent| | |5|2|
|`TaskJobStatus`|Task Job Status|picklist| |255| | |
|`TaskJobStatusMessage`|Task Job Status Message|textarea| |2000| | |

## GoalAssignmentFeed

Feed tracking for GoalAssignment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## GoalAssignmentHistory

History for tracked fields of GoalAssignment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`GoalAssignmentId`|Goal Assignment ID|reference| |18| | |
|`Id`|Goal Assignment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## GoalAssignmentShare

Sharing for GoalAssignment.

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

