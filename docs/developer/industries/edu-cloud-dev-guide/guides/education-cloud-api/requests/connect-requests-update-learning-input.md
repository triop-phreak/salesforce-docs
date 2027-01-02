---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1816b81edddfe5ac15a67489152b50b82a5ce354e8a628ed00e94201a98476af
title: Update Learning Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-update-learning-input.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-update-learning-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26174bdf4f1fa54dfff63bdfdf5c126e2c7f59f3826538011a87b05bcd6aaf1d
products:
  - Education
---

# Update Learning Input

Input representation of the details of the learning along with related outcomes, and foundations for the update.

## JSON Example


```nolang
{
  "learning": {
    "learningId": "0tyLT0000000AQnYAM",
    "learningCourseId": "0vYLT0000000AH72AM",
    "type": "Learning Course",
    "name": "Advanced Data Structures and Algorithms",
    "provider": "001LT000009puL0YAI",
    "description": "This course covers advanced concepts in data structures and algorithms, with a focus on efficient problem-solving and coding techniques.",
    "courseLevelDescription": "Graduate-level course focusing on advanced data structures and algorithms.",
    "subjectAbbreviation": "CS",
    "fieldOfStudy": "Computer Science",
    "courseNumber": 6011,
    "active": true,
    "activeFromDate": "2024-09-01T00:00:00.00Z",
    "activeToDate": "2025-12-31T23:59:59.00Z",
    "duration": 4,
    "durationUnit": "Credit Hours",
    "cipCode": "11.0101",
    "academicLevel": "Graduate"
  },
  "prerequisites": {
    "createRecords": [
      {
        "type": "Single Achievement",
        "minimumGrade": 7,
        "duration": 1,
        "durationUnit": "Credit Hours",
        "learningAchievementId": "0u9LT00000004pBYAQ"
      },
      {
        "type": "Group Achievement",
        "achievementContributors": [
          {
            "id": "0tyLT00000009LcYAI",
            "minimumGrade": 6,
            "type": "Learning"
          },
          {
            "id": "0tyLT00000009LdYAI",
            "minimumGrade": 7,
            "type": "Learning"
          }
        ]
      }
    ],
    "deleteRecords": [
      {
        "foundationItemId": "0wwLT00000004gLYAQ"
      },
      {
        "foundationItemId": "0wwLT00000004elYAA"
      }
    ]
  },
  "corequisites": {},
  "recommended": {},
  "outcomes": []
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`corequisites`|[Requirement Update Item Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-requirement-update-ite.md)|Requirement update item that’s a part of the corequisite set.|Optional|62.0|
|`learning`|[Learning Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-learnin.md)|Learning record to be updated.|Required|62.0|
|`outcomes`|[Single Achievement Mapping Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-concrete-achievement-mappin.md)[]|List of achievement mappings that’s a part of the outcome set.|Optional|62.0|
|`prerequisites`|[Requirement Update Item Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-requirement-update-ite.md)|Requirement update item that’s a part of the prerequisite set.|Optional|62.0|
|`recommended`|[Requirement Update Item Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-requirement-update-ite.md)|Requirement update item that’s a part of the recommended set.|Optional|62.0|

