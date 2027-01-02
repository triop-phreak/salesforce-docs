---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40b0f9e10549eab18361cf220f671b08190d1bfbaff1154e2f3efc286579393e
title: Create Learnings Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-create-learnings-input.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-create-learnings-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8628c3785467ceb0a77398de1eda7cce91a82c1b4394ec272df5134f7bad1be
products:
  - Education
---

# Create Learnings Input

Input representation of the details of the request to create learnings.

## JSON Example


```nolang
{
  "learnings": [
    {
      "learning": {
        "type": "Learning Course",
        "name": "Advanced Data Structures and Algorithms",
        "provider": "001LT000009puL0YAI",
        "description": "This course covers advanced concepts in data structures and algorithms, with a focus on efficient problem-solving and coding techniques.",
        "courseLevelDescription": "Graduate-level course focusing on advanced data structures and algorithms.",
        "subjectAbbreviation": "CS",
        "fieldOfStudy": "Computer Science",
        "courseNumber": 601,
        "active": true,
        "activeFromDate": "2024-09-01T00:00:00.00Z",
        "activeToDate": "2025-12-31T23:59:59.00Z",
        "duration": 4,
        "durationUnit": "Credit Hours",
        "cipCode": "11.0101",
        "academicLevel": "Graduate"
      },
      "prerequisites": [
        {
          "type": "Group Achievement",
          "achievementContributors": [
            {
              "id": "0tyLT00000009LOYAY",
              "minimumGrade": 7,
              "type": "Learning"
            },
            {
              "id": "0tyLT00000009LPYAY",
              "minimumGrade": 6.5,
              "type": "Learning"
            }
          ]
        }
      ],
      "corequisites": [
        {
          "type": "Single Achievement",
          "minimumGrade": 3,
          "duration": 3,
          "durationUnit": "Credit Hours",
          "learningId": "0tyLT00000009LQYAY"
        }
      ],
      "recommended": [
        {
          "type": "Single Achievement",
          "minimumGrade": 3,
          "duration": 3,
          "durationUnit": "Credit Hours",
          "learningId": "0tyLT00000009LRYAY"
        }
      ],
      "outcomes": [
        {
          "type": "Single Achievement",
          "minimumGrade": 3,
          "duration": 4,
          "durationUnit": "Credit Hours",
          "learningAchievementId": "0u9LT00000004oWYAQ"
        }
      ]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`learnings`|[Create Learning Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-create-learning-input.md)[]|List of learning requests to be created.|Required|62.0|

