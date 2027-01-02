---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ac4b5d09f64d024405704394637955c92f1ed45bd4f54c5a8c129c3d5891f1b
title: Learning Equivalency (GET, POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/resources/connect-resources-learning-equivalency.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-resources-learning-equivalency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0d5b1213f00afa818627e6477b5d9fa016ab5625f0644dbd1f4bd1231b83c5f
products:
  - Education
---

# Learning Equivalency (GET, POST)

Retrieves and creates a learning equivalency record along with its source and target learning mappings.

## Resource


```nolang
/connect/education/academic-operations/learning-equivalency
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/education/academic-operations/learning-equivalency
```

## Available Version

66.0

## HTTP Methods

GET, POST

## Request Parameters for GET

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`isActive`|Boolean|Indicates if the equivalency is active.|Optional|66.0|
|`sourceExternalLearningIds`|String|The ID of source external learning.|Required|66.0|

## Response Body for GET

[Learning Equivalency Result](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-learning-equivalency-result.md)

## Request Body for POST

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

## Response Body for POST

[Learning Equivalency Creation](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-learning-equivalency-creation-output.md)

