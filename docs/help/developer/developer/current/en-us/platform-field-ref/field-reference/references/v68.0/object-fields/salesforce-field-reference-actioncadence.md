---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b39b6e16b9663de4acbdc4cc86cd62ec19d3bfa1378b93f56058269a4d22cde5
title: ActionCadence
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actioncadence.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actioncadence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8cd841627896e9d753c3b7fa0a0f717047a7586a78d84d87b0a1320d1d215465
products:
  - Salesforce Platform
---

# ActionCadence

Represents the definition of a cadence. This object is available in API version 45.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionCadence](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actioncadence.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActivatedDate`|Activated Date|date| | | | |
|`ActiveTargets`|Active Targets|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |4000| | |
|`ErrorMessage`|Error Message|string| |255| | |
|`FolderId`|Folder ID|reference| |18| | |
|`FolderName`|Folder Name|string| |256| | |
|`Id`|Cadence ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsWaitAllowedBeforeDaisyChain`|Is Wait Allowed Before Daisy Chain|boolean| | | | |
|`LastEditedDateTime`|Last Edited Date Time|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`State`|State|picklist| |255| | |
|`SuccessfulCompletions`|Successful Completions|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalSteps`|Total Steps|int|9| | | |
|`TotalTargets`|Total Targets|int|9| | | |
|`Type`|Type|picklist| |255| | |

## ActionCadenceShare

Sharing for ActionCadence.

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

