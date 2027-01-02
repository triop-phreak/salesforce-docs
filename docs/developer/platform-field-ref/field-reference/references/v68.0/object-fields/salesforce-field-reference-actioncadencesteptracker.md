---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e28672af026be15c21e7d4c177c343e41803fb898b8a5183d8b45fd75091ba1
title: ActionCadenceStepTracker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actioncadencesteptracker.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actioncadencesteptracker.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1bada661f0f0fcaa4798c21379e3f733f72ccf0d5b455ebd5c8de19b140ae8c
products:
  - Salesforce Platform
---

# ActionCadenceStepTracker

Represents a step in an active cadence for a specific cadence target. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionCadenceStepTracker](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actioncadencesteptracker.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionCadenceId`|Cadence ID|reference| |18| | |
|`ActionCadenceName`|Cadence Name|string| |255| | |
|`ActionCadenceStepId`|Cadence Step ID|reference| |18| | |
|`ActionCadenceTrackerId`|Cadence Tracker ID|reference| |18| | |
|`ActionTakenDateTime`|Action Taken Date Time|datetime| | | | |
|`BranchIterationCount`|Track Iteration Count|int|9| | | |
|`Channel`|Channel|picklist| |255| | |
|`CompletedById`|User ID|reference| |18| | |
|`CompletionDate`|Completion Date|datetime| | | | |
|`CompletionReason`|Completion Reason|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DueDateTime`|Due Date Time|datetime| | | | |
|`ErrorCode`|Error Code|picklist| |255| | |
|`GoToStepIterationCount`|Step Iteration Count|int|9| | | |
|`Id`|Cadence Step Tracker ID|id| |18| | |
|`IsActionTaken`|Is Action Taken|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MessageType`|Message Type|picklist| |255| | |
|`NumberOfManualRetries`|Number of Manual Retries|int|9| | | |
|`ReviewCriteriaFlowStatus`|Review Criteria Flow Status|picklist| |255| | |
|`ReviewDisposition`|Review Disposition|picklist| |255| | |
|`ScheduledStartDateTime`|Scheduled Start Date Time|datetime| | | | |
|`SecondsOverdue`|Seconds Overdue|int|9| | | |
|`State`|State|picklist| |255| | |
|`StepTitle`|Cadence Step Title|string| |255| | |
|`StepType`|Cadence Step Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetId`|Target ID|reference| |18| | |
|`WasEverPaused`|Was Ever Paused|boolean| | | | |

