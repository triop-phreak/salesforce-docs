---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcdf8e140b1814d21654fd3addb6b988856028e73631ad84aa0447cf0e675ee7
title: DevopsTestSuiteExecution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopstestsuiteexecution.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopstestsuiteexecution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d61072278d8964a1c0605322ea544b5d1a104cfe5e53441cdde9c721b8449159
products:
  - Salesforce Platform
---

# DevopsTestSuiteExecution

Records the individual execution lifecycle, results, and metrics of a specific test suite within a DevOps pipeline stage. It tracks granular outcomes like code coverage, pass/fail rates, and links directly back to the overarching test suite group. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsTestSuiteExecution](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopstestsuiteexecution.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Coverage`|Coverage|percent| | |3|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DevopsTestSuiteGroupExecId`|DevopsTestSuiteGroupExec ID|reference| |18| | |
|`DevopsTestSuiteId`|DevopsTestSuite ID|reference| |18| | |
|`DevopsTestSuiteStageId`|DevopsTestSuiteStage ID|reference| |18| | |
|`ExecutionEndTime`|Execution End Time|datetime| | | | |
|`ExecutionStartTime`|Execution Start Time|datetime| | | | |
|`ExternalIdRef`|External Id Ref|string| |18| | |
|`FailureCount`|Failure Count|int|9| | | |
|`FailureRate`|Failure Rate|percent| | |3|0|
|`Id`|Test Suite Execution ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LearnMore`|Learn More|url| |255| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`QualityGateStatus`|Quality Gate Status|picklist| |255| | |
|`ReportUrl`|Report Url|url| |255| | |
|`ResultDetails`|Result Details|textarea| |5000| | |
|`Status`|Status|picklist| |255| | |
|`SuccessCount`|Success Count|int|9| | | |
|`SuccessRate`|Success Rate|percent| | |3|0|
|`SystemModstamp`|System Modstamp|datetime| | | | |

## DevopsTestSuiteExecutionShare

Sharing for DevopsTestSuiteExecution.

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

