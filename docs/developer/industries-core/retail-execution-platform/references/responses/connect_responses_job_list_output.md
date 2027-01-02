---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7af962851df5a9d7814d259e0b1da16918fce923853597379aecdd0abdd2cca
title: Job List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_job_list_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_job_list_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db409413ba8ea5d1d6b146f3620971b2088083e0984bad3082b3a24aabff8a2e
products:
  - Consumer Goods
---
# Job List

Output representation of the assessment task records matching the supplied filters.

## JSON Example

```
{
  "records": [
    {
      "assessmentTaskId": "a0Fxx0000000001AAA",
      "computedFields": {
        "AssessmentTask.Status": "Open",
        "Account.Name": "Corner Store #12"
      }
    }
  ],
  "isTruncated": false,
  "responseStatus": "SUCCESS",
  "responseMessage": ""
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`records`|[Job](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_job.md)[]|Specifies the response fields and its associated values available under each record.|68.0|
|`isTruncated`|Boolean|Indicates whether the result was capped at the 2,000-record limit and additional qualifying records exist beyond what was returned (true) or when the qualifying records fit within the limit (false).|68.0|
|`responseStatus`|String|Specifies the response status such as Success or Error.|68.0|
|`responseMessage`|String|Specifies the response message with error details.|68.0|
