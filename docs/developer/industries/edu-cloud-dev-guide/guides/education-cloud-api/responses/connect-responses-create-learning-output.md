---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc75e0ee429524be7762097c26087d1715c091270391b3ee3c5a3ca2b0626008
title: Manage Learning
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-create-learning-output.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-create-learning-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddf8d4a75b8327d6c2e96a9af9a5fdc5fe23cd882473cda3cfbc7709bc17f9eb
products:
  - Education
---

# Manage Learning

Output representation of the result of creating a learning object. The result includes the success status, encountered errors, and IDs of the objects created or associated with the new learning record.

## Sample Output


```nolang
{
  "details": {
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
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[API Error Details](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-education-api-error-detail.md)[]|Details of the processing errors.|Small, 62.0|62.0|
|`learning​AchievementIds`|String[]|Learning achievement IDs created or updated with the learning.|Small, 62.0|62.0|
|`learning​CourseId`|String|Learning course IDs created or updated with the learning.|Small, 62.0|62.0|
|`learning​FoundationItem​Ids`|String[]|Learning foundation IDs created or updated with the learning.|Small, 62.0|62.0|
|`learningId`|String|Learning IDs created or updated with the learning.|Small, 62.0|62.0|
|`learning​OutcomeItem​Ids`|String[]|Learning outcome IDs created or updated with the learning.|Small, 62.0|62.0|
|`learning​ProgramId`|String|Learning program IDs created or updated with the learning.|Small, 62.0|62.0|
|`success`|Boolean|Indicates whether the learning creation is successful (`true`) or not (`false`).|Small, 62.0|62.0|

