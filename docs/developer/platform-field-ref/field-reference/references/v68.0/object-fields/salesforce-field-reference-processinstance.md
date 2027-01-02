---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a4967ded3c1ae3cf0fedd82adeec0e213bf955f4cbd98fe5f66ddf56325058e
title: ProcessInstance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-processinstance.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-processinstance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5099dc73f8c8df2409a4b9c001494edeb822789c62deb5f1ccab289eba0a44db
products:
  - Salesforce Platform
---

# ProcessInstance

Represents an instance of a single, end-to-end approval process. Use this and the node, step, and workitem process instance objects to create approval history reports.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProcessInstance](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_processinstance.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CompletedDate`|Completed Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ElapsedTimeInDays`|Elapsed Time in Days|double| | |7|3|
|`ElapsedTimeInHours`|Elapsed Time in Hours|double| | |7|2|
|`ElapsedTimeInMinutes`|Elapsed Time in Minutes|double| | |8|0|
|`Id`|Process Instance ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastActorId`|User ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ProcessDefinitionId`|Approval Process ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`SubmittedById`|User ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetObjectId`|Target Object ID|reference| |18| | |

## ProcessInstanceHistory

This read-only object shows all steps and pending approval requests associated with an approval process (ProcessInstance).

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProcessInstanceHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_processinstancehistory.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActorId`|Actor ID|reference| |18| | |
|`Comments`|Comments|string| |4000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ElapsedTimeInDays`|Elapsed Time in Days|double| | |18|0|
|`ElapsedTimeInHours`|Elapsed Time in Hours|double| | |7|2|
|`ElapsedTimeInMinutes`|Elapsed Time in Minutes|double| | |8|0|
|`Id`|Process Instance History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPending`|Is Pending|boolean| | | | |
|`OriginalActorId`|Original Actor ID|reference| |18| | |
|`ProcessInstanceId`|Process Instance ID|reference| |18| | |
|`ProcessNodeId`|Process Node ID|reference| |18| | |
|`RemindersSent`|RemindersSent|int|9| | | |
|`StepStatus`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetObjectId`|Target Object ID|reference| |18| | |

