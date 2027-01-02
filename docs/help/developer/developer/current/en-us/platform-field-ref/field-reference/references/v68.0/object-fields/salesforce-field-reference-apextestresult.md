---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df338b86b89493bf44a2db86fdedfd94b4095fe85217ff994d1abe29a9c44653
title: ApexTestResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-apextestresult.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-apextestresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8f46c7b7d83941c69c5f269f0855d94fb0b495e5b4031f58b470ced11146939
products:
  - Salesforce Platform
---

# ApexTestResult

Repres ents the result of an Apex test method execution. This object is available in API version 23.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ApexTestResult](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_apextestresult.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApexClassId`|Class ID|reference| |18| | |
|`ApexLogId`|Log ID|reference| |18| | |
|`ApexTestRunResultId`|Apex Test Run Result ID|reference| |18| | |
|`AsyncApexJobId`|Apex Job ID|reference| |18| | |
|`Id`|Application Test Result ID|id| |18| | |
|`IsTestSetup`|Is Test Setup|boolean| | | | |
|`Message`|Error Message|string| |4000| | |
|`MethodName`|Method Name|string| |255| | |
|`Outcome`|Pass/Fail|picklist| |40| | |
|`QueueItemId`|Apex Test Queue Item ID|reference| |18| | |
|`RunTime`|Run Time|int|9| | | |
|`StackTrace`|Stack Trace|string| |4000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TestCategory`|Test Category|string| |81| | |
|`TestName`|Dynamic test class name|string| |255| | |
|`TestNamespace`|Dynamic test class namespace|string| |81| | |
|`TestTimestamp`|Time Started|datetime| | | | |

