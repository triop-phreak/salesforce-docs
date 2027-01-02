---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efa91fd556821fb408458ba3d7393e96e699a41d2c61f9436a56becac6e595c2
title: Learning Equivalency Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-learning-equivalency-input.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-learning-equivalency-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 635ed1857f2e5614adaf3c92b9df35430c46e504723864fc648a9bbbf348789e
products:
  - Education
---

# Learning Equivalency Input

Input representation for creating or updating a learning equivalency.

## JSON Example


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

## Properties

|Name|Type|Required or Optional|Description|Available Version|
|----|----|--------------------|-----------|-----------------|
|`category`|String|Optional|The category of the learning equivalency.|67.0|
|`endDate`|String|Optional|The date until which the learning equivalency is effective.|67.0|
|`isActive`|Boolean|Optional|Indicates whether the Learning Equivalency is active (true) or not (false). Default: false.|67.0|
|`isPublished`|Boolean|Optional|Indicates whether the equivalency is published (true) or not (false). Default: false.|67.0|
|`learningEquivalencyType`|String|Optional|The type of the learning equivalency.|67.0|
|`learningProgramIds`|String[]|Optional|The list of learning program IDs associated with this equivalency.|67.0|
|`name`|String|Required|The name of the learning equivalency.|67.0|
|`source`|[Learnings Mapping Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-learnings-mapping-input.md)[]|Required|The source learning mappings that can be substituted by the target learnings.|67.0|
|`startDate`|String|Optional|The date from which the learning equivalency is effective.|67.0|
|`status`|String|Optional|The status of the learning equivalency (e.g., Draft, Active).|67.0|
|`target`|[Learnings Mapping Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-learnings-mapping-input.md)[]|Optional|The target learning mappings that can substitute the source learnings.|67.0|

