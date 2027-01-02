---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0041952f737817ebb5cb56082b9c2ff5dd07f37ce6ee837a00ecbe25222be74d
title: DevopsTestExecution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-devopstestexecution.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-devopstestexecution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 852ceeefb0358aaa06877ff5682e1e4eb7ffd8a30bbff0dce928c47cc357f068
products:
  - Salesforce Platform
---

# DevopsTestExecution

Tracks the execution of individual tests within a test suite execution. It records execution timing, status, results, severity, error messages, and related reporting information, enabling teams to monitor, analyze, and troubleshoot test outcomes as part of the DevOps testing process. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DevopsTestExecution](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_devopstestexecution.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DevopsTestId`|DevopsTest ID|reference| |18| | |
|`DevopsTestSuiteExecutionId`|DevopsTestSuiteExecution ID|reference| |18| | |
|`ExecutionEndTime`|Execution End Time|datetime| | | | |
|`ExecutionStartTime`|Execution Start Time|datetime| | | | |
|`ExternalTestRef`|External Test Ref|string| |25| | |
|`Id`|Test Execution ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LearnMore`|Learn More|url| |255| | |
|`Message`|Message|string| |255| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ReportUrl`|Report URL|url| |255| | |
|`ResultDetails`|Result Details|textarea| |255| | |
|`SampleCode`|Sample Code|textarea| |255| | |
|`Severity`|Severity|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## DevopsTestExecutionShare

Sharing for DevopsTestExecution.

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

