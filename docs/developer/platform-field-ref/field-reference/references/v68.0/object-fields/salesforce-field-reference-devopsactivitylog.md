---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87da8436100ccb18e9533dcfa1fbe53cd54f52ac3780075b9d3dac054cb2876c
title: DevopsActivityLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopsactivitylog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopsactivitylog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96679a59bce68d3fa3de3d47bc25d1c1518579338a8a5d173d38c92ace534eb6
products:
  - Salesforce Platform
---

# DevopsActivityLog

Represents the history of activities performed within DevOps Center. The object provides visibility into the users, actions, and outcomes. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsActivityLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopsactivitylog.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Activity`|Activity|string| |1000| | |
|`ActivityDate`|Activity Date|datetime| | | | |
|`ActivityType`|Activity Type|picklist| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|textarea| |5000| | |
|`DevopsRequestInfoId`|DevOps Request Info ID|reference| |18| | |
|`Id`|DevOps Activity Log ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentActivityId`|DevOps Activity Log ID|reference| |18| | |
|`PerformedById`|User ID|reference| |18| | |
|`PipelineId`|DevOps Pipeline ID|reference| |18| | |
|`PipelineStageId`|DevOps Pipeline Stage ID|reference| |18| | |
|`ProjectId`|DevOps Project ID|reference| |18| | |
|`RequestInfoErrorDetails`|Error Details|string| |1333| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TestSuiteGroupExecId`|Test Suite Group Execution ID|reference| |18| | |
|`WorkItemId`|Work Item ID|reference| |18| | |

## DevopsActivityLogShare

Sharing for DevopsActivityLog.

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

