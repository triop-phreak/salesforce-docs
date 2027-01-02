---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c8cb96eb00255ae8daa5486246676789c46abc40f2d98aa95a13faba3f51ea3
title: MacroUsage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-macrousage.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-macrousage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cced82c49fd37d67a91f3fd488b4735386dbd306511ead5db20319c3bea771b
products:
  - Salesforce Platform
---

# MacroUsage

Represents macro usage on a record, including which macro was used, who used it, and how they used it. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MacroUsage](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_macrousage.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AppContext`|App Context|picklist| |255| | |
|`ConditionCount`|Condition Count|int|9| | | |
|`ContextRecord`|Context Record|string| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DurationInMs`|Duration In Milliseconds|int|9| | | |
|`ExecutedInstructionCount`|Executed Instruction Count|int|9| | | |
|`ExecutionEndTime`|Execution End Time|datetime| | | | |
|`ExecutionState`|Execution State|picklist| |255| | |
|`FailureReason`|Failure Reason|picklist| |255| | |
|`FolderId`|Folder ID|reference| |18| | |
|`Id`|Macro Usage ID|id| |18| | |
|`InstructionCount`|Instruction Count|int|9| | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsFromBulk`|From Bulk Execution|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MacroId`|Macro ID|reference| |18| | |
|`Name`|Macro Usage Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

## MacroUsageShare

Sharing for MacroUsage.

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

