---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40f3d3f09eef7bd16d970b51f22a52357636114d02a4b59221d17653e5087416
title: ActionCadenceTracker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actioncadencetracker.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actioncadencetracker.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 757b0e07e63f8228b87702c90b91f09459d00b53e398418ae2172173c58372c5
products:
  - Salesforce Platform
---

# ActionCadenceTracker

Represents an active cadence target. This object is available in API version 45.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionCadenceTracker](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actioncadencetracker.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionCadenceId`|Cadence ID|reference| |18| | |
|`CompletionDisposition`|Target Disposition|picklist| |40| | |
|`CompletionReason`|Completion Reason|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentStepId`|Cadence Step Tracker ID|reference| |18| | |
|`DaisyChainIteration`|Daisy Chain Iteration|int|9| | | |
|`ErrorMessage`|Error message|string| |255| | |
|`ExitGlobalRuleId`|Cadence Rule ID|reference| |18| | |
|`Id`|Cadence Tracker ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsTrackerActive`|Is Cadence Tracker Active|boolean| | | | |
|`LastCompletedStepId`|Cadence Step Tracker ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ScheduledResumeDateTime`|Scheduled Resume Date Time|datetime| | | | |
|`State`|State|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetId`|Target ID|reference| |18| | |

## ActionCadenceTrackerShare

Sharing for ActionCadenceTracker.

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

