---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 898b5f7a3973d39ef85c38a0d024b313675516fb901d71315d04b08cb001cde6
title: ApexTestRunResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-apextestrunresult.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-apextestrunresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e9be7256fc85adf91c3299ab1003273ff80ab7551e371524507917fd07c7cd3
products:
  - Salesforce Platform
---

# ApexTestRunResult

Contains summary information about all the test methods that were run in a particular Apex job. This object is available in API version 37.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ApexTestRunResult](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apextestrunresult.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AsyncApexJobId`|Apex Job ID|reference| |18| | |
|`ClassesCompleted`|Number of classes completed in this test run|int|9| | | |
|`ClassesEnqueued`|Number of classes enqueued in this test run|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndTime`|End time of the test run|datetime| | | | |
|`Id`|Apex Test Run Result ID|id| |18| | |
|`IsAllTests`|allTests|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`JobName`|Name of the job|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MethodsCompleted`|Number of methods completed in this test run|int|9| | | |
|`MethodsEnqueued`|Number of methods enqueued in this test run|int|9| | | |
|`MethodsFailed`|Number of methods failed in this test run|int|9| | | |
|`Source`|Client that kicked off the test run|string| |255| | |
|`StartTime`|Start time of the test run|datetime| | | | |
|`Status`|Status of the test run|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TestSetupTime`|Time(ms) spent running test setup|int|9| | | |
|`TestTime`|Time(ms) actually spent running tests|int|9| | | |
|`UserId`|User ID|reference| |18| | |

