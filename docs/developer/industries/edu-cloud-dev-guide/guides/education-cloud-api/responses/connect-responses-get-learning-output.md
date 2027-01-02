---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96d328685d4dfcbf5a14f4bd5b968da90398451136639ba403e08f2bdaf45b98
title: Get Learning
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-get-learning-output.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-get-learning-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c023b8ae1dd6e596f075e43c5daeff3bbd25f1e6015ba408c33a01815baa6bb
products:
  - Education
---

# Get Learning

Output representation of the details of a learning object, including its core details, prerequisites, corequisites, recommended items, and learning outcomes.

## Sample Output


```nolang
{
  "learning": {
    "learningId": "0tyxx00000002t3",
    "learningCourseId": "0vYxx00000002GL",
    "type": "Learning Course",
    "name": "Basic Cloud Computing",
    "provider": "001xx000003GehfAAC",
    "activeFromDate": "2020-01-01T12:00:00.00Z",
    "activeToDate": "2024-01-02T12:00:00.00Z",
    "duration": 6,
    "durationUnit": "Credit Hours",
    "cipCode": "01.0000",
    "academicLevel": "Graduate",
    "active": true,
    "subjectAbbreviation": "CLOUD",
    "courseNumber": 101,
    "fieldOfStudy": "Computer Science",
    "courseLevelDescription": "Basic Cloud Computing course",
    "description": "Basic Cloud Computing Course",
    "learningCourseCustomFields": {
      "custom_attr1": "value1",
      "custom_attr2": "value2"
    }
  },
  "prerequisites": [
    {
      "learningFoundationItemId": "0wwxx000000004r",
      "learningAchievementId": "0u9xx000000020DAAQ",
      "learningAchievementType": "LearningCourse",
      "minimumNumericGrade": 2.5,
      "duration": 4,
      "durationUnit": "Credit Hours",
      "fullfilledBy": [
        {
          "learningOutcomeItem": {
            "duration": 3,
            "durationUnit": "",
            "learningOutcomeId": "0uELT00000004nm2AA"
          },
          "learning": {
            "type": "LearningCourse",
            "courseLevelDescription": "",
            "courseNumber": "",
            "duration": 3,
            "durationUnit": "",
            "fieldOfStudy": "",
            "learningCourseCustomFields": {},
            "learningCourseId": "0vYLT00000009Bo2AI",
            "learningId": "0tyLT00000009LeYAI",
            "name": "OOPS",
            "subjectAbbreviation": ""
          }
        }
      ]
    },
    {
      "learningFoundationItemId": "0wwxx000000004s",
      "learningAchievementId": "0u9xx000000020DEAQ",
      "learningAchievementType": "Badge",
      "minimumNumericGrade": null,
      "duration": null,
      "durationUnit": null,
      "fullfilledBy": [
        {
          "learningOutcomeItem": {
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
            "minimumNumericGrade": 3,
            "duration": 3,
            "durationUnit": ""
          }
        }
      ]
    },
    {
      "learningFoundationItemId": "0wwxx000000004t",
      "learningAchievementId": "0u9xx000000028HEAQ",
      "learningAchievementType": "GroupAchievment",
      "minimumNumericGrade": null,
      "duration": null,
      "durationUnit": null,
      "fullfilledBy": [
        {
          "learningOutcomeItem": {
            "learningOutcomeId": "0uESB00000000WI2AY",
            "duration": 4,
            "durationUnit": "Credit Hours"
          },
          "learning": {
            "type": "Learning Course",
            "learningCourseId": "0tyxx00000002ppAAA",
            "name": "Survey of Calculus 1",
            "subjectAbbreviation": "CALC",
            "courseNumber": 2233,
            "minimumNumericGrade": 3,
            "duration": 3,
            "durationUnit": ""
          }
        },
        {
          "learningOutcomeItem": {
            "learningOutcomeId": "0uESB00000000WJ2AY",
            "duration": 4,
            "durationUnit": "Credit Hours"
          },
          "learning": {
            "type": "Learning Course",
            "learningCourseId": "0tyxx00000002pqAAA",
            "name": "Analytic Geometry & Calculus 1",
            "subjectAbbreviation": "AGC",
            "courseNumber": 501,
            "minimumNumericGrade": 2,
            "duration": 3,
            "durationUnit": ""
          }
        }
      ]
    }
  ],
  "corequisites": [],
  "recommended": [],
  "outcomes": [
    {
      "category": "",
      "duration": 4,
      "durationUnit": "Credit Hours",
      "isPrimary": true,
      "learningAchievementId": "0u9LT00000005anYAA",
      "learningId": "0tyLT0000000AQnYAM",
      "learningOutcomeId": "0uELT00000005ZB2AY",
      "name": "LOI-0000111"
    },
    {
      "category": "",
      "duration": 4,
      "durationUnit": "Credit Hours",
      "isPrimary": false,
      "learningAchievementId": "0u9LT00000004oWYAQ",
      "learningId": "0tyLT0000000AQnYAM",
      "learningOutcomeId": "0uELT00000005ZC2AY",
      "name": "LOI-0000112"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`corequisites`|[Learning Foundation Item](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-foundation-item-outpu.md)[]|List of the corequisites that’s associated with the learning program or course.|Small, 62.0|62.0|
|`errors`|[API Error Details](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-education-api-error-detail.md)[]|Validation errors for the API parameters.|Small, 62.0|62.0|
|`learning`|[Learning](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-outpu.md)|Details about the learning object.|Small, 62.0|62.0|
|`outcomes`|[Learning Outcome Item](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-outcome-item-outpu.md)[]|List of the learning outcomes that’s associated with the learning program or course.|Small, 62.0|62.0|
|`prerequisites`|[Learning Foundation Item](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-foundation-item-outpu.md)[]|List of the prerequisites that’s associated with the learning program or course.|Small, 62.0|62.0|
|`recommended`|[Learning Foundation Item](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-foundation-item-outpu.md)[]|List of the recommended courses or skills that’s associated with the learning program or course.|Small, 62.0|62.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or not (`false`).|Small, 62.0|62.0|

