---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42cf89ac9320f3496475c69d4352d39c360a658dc34033cf86644b6a622ce6be
title: Manage Learnings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-create-learnings-output.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-create-learnings-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a2a739c96d26e975f469908d26b66afd48d1c9afcec574418d4220556f8c536
products:
  - Education
---

# Manage Learnings

Output representation of the results of new learning objects, such as courses or programs.

## Sample Output


```nolang
{
  "successeCount": "integer",
  "failureCount": "integer",
  "status": "string",
  "details": [
    {
      "success": "boolean",
      "learningId": "string",
      "learningCourseId": "string",
      "learningAchievementIds": [
        "string"
      ],
      "learningFoundationItemIds": [
        "string"
      ],
      "learningOutcomeItemIds": [
        "string"
      ],
      "errors": [
        {
          "field": "string",
          "message": "string"
        }
      ]
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`details`|[Manage Learning](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-create-learning-output.md)[]|Details of the learning response.|Small, 62.0|62.0|
|`failureCount`|Integer|Number of transactions that failed to be created.|Small, 62.0|62.0|
|`status`|String|Status of a bulk transaction.|Small, 62.0|62.0|
|`successCount`|Integer|Number of transactions that were created.|Small, 62.0|62.0|

