---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96589e9d21079cde6463d635d7e500b848279cd065cbb0c87b4c046c03840080
title: Learning Equivalency ID (GET, PUT)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/resources/connect-resources-learning-equivalency-id.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-resources-learning-equivalency-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d91fcf73a546b27ecf0952abc1b2643f2b60a34a9c6aeb1a70c9cbd45df458ea
products:
  - Education
---

# Learning Equivalency ID (GET, PUT)

Returns a single learning equivalency by its ID. Updates an existing learning equivalency record by its ID, including its source and target learning mappings. The learning equivalency must be in a non-active and non-published state to be updated.

## Resource


```nolang
/connect/education/academic-operations/learning-equivalency/learningEquivalencyId
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/education/academic-operations/learning-equivalency/1VXSG000000015l4AA
```

## Available Version

66.0

## HTTP Methods

GET, PUT

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`learningEquivalencyId`|String|The ID of the learning equivalency.|Required|66.0|

## Response Body for GET

[Learning Equivalency Item](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-learning-equivalency-output-item.md)

## Request Body for PUT

### JSON Example


```nolang
{
  "name": "English Transfer Equivalency",
  "learningEquivalencyType": "General",
  "startDate": "2026-01-01",
  "endDate": "2029-12-25",
  "status": "Draft",
  "isActive": false,
  "isPublished": false,
  "learningProgramIds": ["0u2SG0000004bXFYAY"],
  "category": "International students cat",
  "source": {
    "relationship": "AND",
    "learnings": [
      {
        "referencedLearningId": "1W3SG0000000N1R0AU",
        "minimumNumericGrade": 2,
        "duration": 3,
        "durationUnit": "Credit Hours"
      }
    ]
  },
  "target": [
    {
      "relationship": "AND",
      "learningAchievementName": "ENG 1002 Group",
      "learnings": [
        {
          "referencedLearningId": "0vYSG0000006hrt2AA",
          "minimumNumericGrade": 8,
          "duration": 3,
          "durationUnit": "Credit Hours"
        }
      ]
    }
  ],
  "customAttributes": []
}

```

### Properties

|Name|Type|Required or Optional|Description|Available Version|
|----|----|--------------------|-----------|-----------------|
|`category`|String|Optional|The category of the learning equivalency.|67.0|
|`endDate`|String|Optional|The date until which the learning equivalency is effective.|67.0|
|`isActive`|Boolean|Optional|Indicates whether the Learning Equivalency is active (true) or not (false). Default: false.|67.0|
|`isPublished`|Boolean|Optional|Indicates whether the equivalency is published (true) or not (false). Default: false.|67.0|
|`learningEquivalencyType`|String|Optional|The type of the learning equivalency.|67.0|
|`learningProgramIds`|String[]|Optional|The list of learning program IDs associated with this equivalency.|67.0|
|`name`|String|Required|The name of the learning equivalency.|67.0|
|`source`|[Learnings Mapping Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/requests/connect-requests-learnings-mapping-input.md)[]|Required|The source learning mappings that can be substituted by the target learnings.|67.0|
|`startDate`|String|Optional|The date from which the learning equivalency is effective.|67.0|
|`status`|String|Optional|The status of the learning equivalency (e.g., Draft, Active).|67.0|
|`target`|[Learnings Mapping Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/requests/connect-requests-learnings-mapping-input.md)[]|Optional|The target learning mappings that can substitute the source learnings.|67.0|

## Response Body for PUT

[Learning Equivalency Item](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-learning-equivalency-output-item.md)

