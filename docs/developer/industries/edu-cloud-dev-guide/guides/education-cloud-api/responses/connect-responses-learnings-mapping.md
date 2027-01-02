---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f37afa2d19c65fbce7f657f13f655fc64e8b636a206f3f92f8edf6ac445dee8
title: Learnings Mapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-learnings-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learnings-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8ade3d643fa9ee61237403b6d16aa0b077428e380df7a08714cc33d2f1a1a07
products:
  - Education
---

# Learnings Mapping

The mappings between learnings within the group.

## JSON Example


```nolang

      "source": {
        "learningAchievementId": "0u9SG0000002aYrYAI",
        "learningAchievementRecordType": "LearningAchievement",
        "learnings": [
          {
            "duration": 3,
            "durationUnit": "Credit Hours",
            "learningId": "0tySG0000007RRhYAM",
            "minimumLetterGrade": null,
            "minimumNumericGrade": 2,
            "name": "ENG 101",
            "provider": "Allan Hancock Community College",
            "referencedLearningId": "1W3SG0000000N1R0AU"
          }
        ],
        "relationship": "AND"
      },
      "target": [
        {
          "learningAchievementId": "0u9SG0000002aaTYAQ",
          "learningAchievementRecordType": "LearningAchievement",
          "learnings": [
            {
              "duration": 3,
              "durationUnit": "Credit Hours",
              "learningId": "0tySG000000EWzJYAW",
              "minimumLetterGrade": null,
              "minimumNumericGrade": 8,
              "name": "ENG 1002",
              "provider": "Connected College",
              "referencedLearningId": "0vYSG0000006hrt2AA"
            }
          ],
          "relationship": "AND"
        },
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`learningAchievementId`|String|The ID of the learning achievement.|Big, 66.0|66.0|
|`learnings`|[Learning Details](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-details.md)[]|List of learning items within this mapping group.|Big, 66.0|66.0|
|`relationship`|String|AND or OR relationship between learnings.|Big, 66.0|66.0|

