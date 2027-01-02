---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52809648e815dc7777a11e22cde095cf655d2612172fba5eea9a24ffe704fdbf
title: DevopsTestSuiteGroupExec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopstestsuitegroupexec.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopstestsuitegroupexec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3be21e470802037ed8d6a45b7fc78d456142f161b56e2cb3923f882cd0abdc51
products:
  - Salesforce Platform
---

# DevopsTestSuiteGroupExec

Records the execution lifecycle of a test suite group within a DevOps pipeline stage, including execution status, quality gate outcomes, timing information, and deployment request details. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsTestSuiteGroupExec](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopstestsuitegroupexec.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DevopsPipelineStageTriggerId`|Pipeline Stage Trigger ID|reference| |18| | |
|`ExecutionEndTime`|Execution End Time|datetime| | | | |
|`ExecutionStartTime`|Execution Start Time|datetime| | | | |
|`Id`|Test Suite Group Execution ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PendingExecutionCount`|Pending Execution Count|int|9| | | |
|`QualityGateStatus`|Quality Gates Status|picklist| |255| | |
|`RequestInfoId`|DevOps Request Info ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## DevopsTestSuiteGroupExecShare

Sharing for DevopsTestSuiteGroupExec.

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

