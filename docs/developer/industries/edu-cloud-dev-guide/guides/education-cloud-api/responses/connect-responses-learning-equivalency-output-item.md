---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89ea8cab22ed5af34bb9dd9a05c1f35fe78591534a4d38f070d5a3ee59e9a068
title: Learning Equivalency Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-learning-equivalency-output-item.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-equivalency-output-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e6c8732f697e376478f41d1c2346a03b13ee96a2d308929b3465a3cda4be9b5
products:
  - Education
---

# Learning Equivalency Item

Output representation of a single learning equivalency with its source and target mappings.

## JSON Example


```nolang
{
  "name": "English Transfer Equivalency Updated",
  "customAttributes": [],
  "isActive": false,
  "learningEquivalencyId": "1VXSG000000015l4AA",
  "learningEquivalencyType": "General",
  "learningProgramIds": ["0u2SG0000004bXFYAY"],
  "startDate": "2026-01-01",
  "endDate": "2029-12-25",
  "status": "Draft",
  "isPublished": false,
  "category": "International students cat",
  "source": {
    "learningAchievementId": "0u9SG0000002aYrYAI",
    "learningAchievementRecordType": "AchievementGroup",
    "learnings": [
      {
        "duration": 3,
        "durationUnit": "Credit Hours",
        "learningId": "0tySG0000007RRhYAM",
        "minimumLetterGrade": null,
        "minimumNumericGrade": 2,
        "name": "ENG 101",
        "description": "ENG 101 Course",
        "provider": "Allan Hancock Community College",
        "referencedLearningId": "1W3SG0000000N1R0AU"
      }
    ],
    "relationship": "AND"
  },
  "target": [
    {
      "learningAchievementId": "0u9SG0000002aaTYAQ",
      "learningAchievementRecordType": "AchievementGroupAll",
      "learnings": [
        {
          "duration": 3,
          "durationUnit": "Credit Hours",
          "learningId": "0tySG000000EWzJYAW",
          "minimumLetterGrade": null,
          "minimumNumericGrade": 8,
          "name": "ENG 1002",
          "description": "ENG 1002 Course",
          "provider": "Connected College",
          "referencedLearningId": "0vYSG0000006hrt2AA"
        }
      ],
      "relationship": "AND"
    }
  ]
}

```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`customAttributes`|[Custom Field](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-custom-field.md)[]|List of custom attributes associated with the learning equivalency.|Big, 66.0|66.0|
|`endDate`|String|The end date of the learning equivalency in ISO 8601 date format (YYYY-MM-DD).|Big, 67.0|67.0|
|`isActive`|Boolean|Indicates if the equivalency is active.|Big, 66.0|66.0|
|`isPublished`|Boolean|Indicates if the equivalency is published.|Big, 67.0|67.0|
|`learningEquivalencyId`|String|ID of the learning equivalency.|Big, 66.0|66.0|
|`learningEquivalencyType`|String|Type of the learning equivalency.|Big, 66.0|66.0|
|`learningProgramIds`|String[]|List of learning program IDs associated with this equivalency.|Big, 66.0|66.0|
|`name`|String|The name of the learning equivalency.|Big, 66.0|66.0|
|`source`|[Learnings Mapping](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learnings-mapping.md)[]|Source learning mappings that can be substituted by the target learnings.|Big, 66.0|66.0|
|`startDate`|String|The start date of the learning equivalency in ISO 8601 date format (YYYY-MM-DD).|Big, 67.0|67.0|
|`status`|String|The status of the learning equivalency.|Big, 67.0|67.0|
|`target`|[Learnings Mapping](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learnings-mapping.md)[]|Target learning mappings that can substitute the source learnings.|Big, 66.0|66.0|

