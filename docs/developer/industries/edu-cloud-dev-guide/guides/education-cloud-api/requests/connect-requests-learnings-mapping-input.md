---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 375908b7f5e951ba585505f2553ab85561dd2e1a06c17c29df320cafb083030e
title: Learnings Mapping Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-learnings-mapping-input.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-learnings-mapping-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28bbd981e76cbe339b7bee88efed48d74ef93ea5ed3c24326f381764adb54d88
products:
  - Education
---

# Learnings Mapping Input

Input representation for mapping learnings with AND/OR relationships.

## JSON Example


```nolang
{
  "learningAchievementId": "0u9SG0000002aYrYAI",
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
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`learningAchievementName`|String|The name for the learning achievement group.|Optional|67.0|
|`learningAchievementId`|String|The ID of the learning achievement.|Required|67.0|
|`learnings`|[Learning Details Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-learning-details-input.md)[]|The list of learning items within the mapping group. Maximum 100 per group.|Required|67.0|
|`relationship`|String|AND or OR relationship between learnings. Source supports both; target supports AND only.|Required|67.0|

