---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 387537f89d3e6fe332f3121bf24a7dafb9ea6dfaa0be7accdbb6d5b485daa00f
title: Learning Foundation Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-learning-foundation-item-outpu.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-foundation-item-outpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4ece434b15fa777dd1cf829137ba3dd96de3ec06d512358dca4718b56c8b67b
products:
  - Education
---

# Learning Foundation Item

Output representation of a foundation item associated with a learning object, such as a prerequisite, corequisite, or recommended item.

## Sample Output


```nolang
{
  "corequisites": {
    "learningFoundationItemId": "0wwxx000000004r",
    "name": "Basic Cloud Computing",
    "learningId": "0tyxx00000002p5",
    "learningAchievementId": "0u9xx000000020DAAQ",
    "learningAchievementType": "LearningCourse",
    "minimumNumericGrade": 2.5,
    "duration": 4,
    "durationUnit": "Credit Hours",
    "type": "Prerequisite",
    "category": "Core",
    "isFulfilled": false,
    "fulfilledDuration": 0,
    "remainingDuration": 4,
    "fulfilledBy": [
      {
        "learningOutcome": {
          "learningOutcomeId": "0uESB00000000WI2AY",
          "duration": 4,
          "durationUnit": "Credit Hours"
        },
        "learning": {
          "type": "Learning Course",
          "learningCourseId": "0tyxx00000002ppAAA",
          "name": "Basic Calculus 1",
          "subjectAbbreviation": "CALC",
          "courseNumber": 1011,
          "minimumGrade": 3
        }
      }
    ]
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`category`|String|Category of the foundation item.|Small, 62.0|62.0|
|`duration`|Double|Duration allocated for the completion of the learning.|Small, 62.0|62.0|
|`durationUnit`|String|Unit of the duration.|Small, 62.0|62.0|
|`fulfilledBy`|[Learning Fulfiller](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-fulfille.md)[]|List of the learning fulfillers that provides more details about how the foundation item can be fulfilled.|Small, 62.0|62.0|
|`fulfilled​Duration`|Double|Completed duration toward fulfilling the learning foundation item.|Small, 62.0|62.0|
|`isFulfilled`|Boolean|Indicates whether the learning foundation item is fulfilled (`true`) or unfulfilled (`false`).|Small, 62.0|62.0|
|`learning​AchievementId`|String|Achievement ID of the learning object.|Small, 62.0|62.0|
|`learning​AchievementType`|String|Type of achievement of the learning object.|Small, 62.0|62.0|
|`learning​Foundation​ItemId`|String|ID of the learning foundation item.|Small, 62.0|62.0|
|`learningId`|String|Learning ID associated with the learning foundation item.|Small, 62.0|62.0|
|`minimumNumeric​Grade`|Double|Minimum numeric grade required to fulfill the learning foundation item.|Small, 62.0|62.0|
|`name`|String|Name of the learning foundation item.|Small, 62.0|62.0|
|`remaining​Duration`|Double|Remaining duration required to fulfill the learning foundation item.|Small, 62.0|62.0|
|`type`|String|Type of foundation.|Small, 62.0|62.0|

