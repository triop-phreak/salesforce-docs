---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: baed1c3e9c89ac9100fa93e564abc5d567d329786f84b3b7ed2bdaf5cbbeabc7
title: Prepare Assessment Task
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_prepare_assessment_task_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_prepare_assessment_task_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1269a49a11fe392ea52b25195e187b482782780af563b2a0bc8991266b9b1811
products:
  - Consumer Goods
---
# Prepare Assessment Task

Output representation of the prepare assessment task operation.

## JSON Example

```
{
  "isSuccess": true,
  "upsertedTaskCount": 5,
  "deletedTaskCount": 0,
  "failedCount": 0,
  "failedRecords": []
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`isSuccess`|Boolean|Specifies whether the assessment task definition was processed without any failed records.|68.0|
|`upsertedTaskCount`|Integer|Specifies the number of assessment task records created or updated.|68.0|
|`deletedTaskCount`|Integer|Specifies the number of assessment task records deleted.|68.0|
|`failedCount`|Integer|Specifies the number of records that failed to process. Zero when isSuccess is true.|68.0|
|`failedRecords`|[Prepare Assessment Task Failed Record](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_prepare_asmt_task_failed_record.md)[]|Provides details of records that failed to process. It is empty when isSuccess is true.|68.0|
