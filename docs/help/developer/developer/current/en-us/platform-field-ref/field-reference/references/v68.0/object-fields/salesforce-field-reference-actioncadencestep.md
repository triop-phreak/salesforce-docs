---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 733f9c71fbd8bb633da095fb477280c24505e6ee4a50d0065999753c8f81bf8f
title: ActionCadenceStep
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actioncadencestep.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actioncadencestep.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3983c021c91dc19b75c25b0329d788f01104932ba11918e8d15961d32eecb0b4
products:
  - Salesforce Platform
---

# ActionCadenceStep

Represents a step in a cadence. Use ActionCadenceStep to learn which steps belong to a cadence, and how the steps are connected to each other. This object is available in API version 48.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionCadenceStep](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actioncadencestep.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionCadenceId`|Cadence ID|reference| |18| | |
|`AllCallsCallBackLater`|All Calls Call Back Later Count|int|9| | | |
|`AllCallsLeftVoicemail`|All Calls Left Voicemail Count|int|9| | | |
|`AllCallsMeaningfulConnect`|All Calls Meaningful Connect Count|int|9| | | |
|`AllCallsNotInterested`|All Calls Not Interested Count|int|9| | | |
|`AllCallsUncategorized`|All Calls Uncategorized Count|int|9| | | |
|`AllCallsUnqualified`|All Calls Unqualified Count|int|9| | | |
|`AllEmailsBouncedCount`|All Emails Bounced Count|int|9| | | |
|`AllEmailsDeliveredCount`|All Emails Delivered Count|int|9| | | |
|`AllEmailsHardBouncedCount`|All Emails Hard Bounced Count|int|9| | | |
|`AllEmailsLinkClickedCount`|All Emails Link Clicked Count|int|9| | | |
|`AllEmailsOpenedCount`|All Emails Opened Count|int|9| | | |
|`AllEmailsOutOfOfficeCount`|All Emails Out Of Office Count|int|9| | | |
|`AllEmailsRepliedCount`|All Emails Replied Count|int|9| | | |
|`AllEmailsSentCount`|All Emails Sent Count|int|9| | | |
|`AllEmailsSoftBouncedCount`|All Emails Soft Bounced Count|int|9| | | |
|`AllEmailsTrackedSentCount`|All Emails Tracked Sent Count|int|9| | | |
|`AllEmailsUntrackedSentCount`|All Emails Untracked Sent Count|int|9| | | |
|`AllManuallyCompletedCount`|All Manually Completed|int|9| | | |
|`AllOnTimeCompletedCount`|All On Time Completed|int|9| | | |
|`AllOverdueCompletedCount`|All Overdue Completed|int|9| | | |
|`AllSkippedCount`|All Skipped|int|9| | | |
|`AllTotalCallsCount`|Total Calls|int|9| | | |
|`BranchDefaultStepName`|Branch Default Step Name|string| |255| | |
|`ChainedCadenceId`|Cadence ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DayGroup`|Day Group|int|9| | | |
|`GoToStepIntervalInMinutes`|Go To Step Interval In Minutes|int|9| | | |
|`GoToStepIterationLimit`|Go To Step Iteration Limit|int|9| | | |
|`GoToStepName`|Go To Step Name|string| |255| | |
|`GraphState`|State|picklist| |255| | |
|`HasVariant`|Has Variant|boolean| | | | |
|`Id`|Cadence Step ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsImmediateWakeUp`|Immediate Wake Up|boolean| | | | |
|`IsOrphan`|Orphan|boolean| | | | |
|`IsScheduledDueDateLocked`|Is Scheduled Due Date Locked|boolean| | | | |
|`IsScreenFlowActive`|Is Screen Flow Active|boolean| | | | |
|`IsStepAutomationActive`|Is Step Automation Active|boolean| | | | |
|`IsThreaded`|Send Email as Reply All|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MessageType`|Message Type|picklist| |255| | |
|`MinuteGroup`|Minute Group|int|9| | | |
|`ParentStepName`|Parent Step Name|string| |255| | |
|`RootStepId`|Cadence Step ID|reference| |18| | |
|`ScheduledDaysUntilDue`|Scheduled Days Until Due|int|9| | | |
|`ScheduledDaysUntilStart`|Scheduled Days Until Start|int|9| | | |
|`ScheduledStartDelayInMinutes`|Scheduled Start Delay In Minutes|int|9| | | |
|`ScheduledStartTimeInMinutes`|Scheduled Start Time In Minutes|int|9| | | |
|`ScreenFlowReference`|Screen Flow Reference|string| |255| | |
|`StepAutomationReference`|Step Automation Reference|string| |255| | |
|`StepComments`|Step Comments|textarea| |4000| | |
|`StepName`|Step Name|string| |255| | |
|`StepTitle`|Step Title|string| |255| | |
|`SubCadenceName`|Sub Cadence Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateId`|Template ID|reference| |18| | |
|`Type`|Type|picklist| |255| | |
|`TypeDetail`|Type Detail|string| |255| | |
|`UniqueEmailsLinkClickedCount`|Unique Emails Link Clicked Count|int|9| | | |
|`UniqueEmailsOpenedCount`|Unique Emails Opened Count|int|9| | | |
|`UniqueEmailsRepliedCount`|Unique Emails Replied Count|int|9| | | |
|`WaitTimeInSeconds`|Wait Time In Seconds|int|9| | | |

