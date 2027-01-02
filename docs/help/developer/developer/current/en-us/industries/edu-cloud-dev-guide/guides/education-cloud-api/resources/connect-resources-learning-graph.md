---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a6b8c4ec3014f3c9d044bce50824d22dca6aa75a6a74dd2193e5aecdfeafefa
title: Learnings Graph (POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/resources/connect-resources-learning-graph.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-resources-learning-graph.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 221c699c219f0f2c77e1f474edaeb26e5ae3663fa22f0e875e9151a234e88386
products:
  - Education
---

# Learnings Graph (POST, PATCH)

Create a learning graph to include details of learnings, achievements, and their associations. Additionally, update the fields in the learning graph.

## Resource


```nolang
/connect/education/academic-operations/learnings
```

## Resource Example


```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/connect/education/academic-operations/learnings
```

## Available Version

62.0

## HTTP Methods

PATCH, POST

## Request Body for PATCH

### JSON Example


```nolang
{
  "learnings": [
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
  ]
}

```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`learnings`|[Update Learning Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/requests/connect-requests-update-learning-input.md)[]|List of learning requests to be updated.|Required|62.0|

## Response Body for PATCH

[Manage Learnings](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-create-learnings-output.md)

## Request Body for POST

### JSON Example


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

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`learnings`|[Create Learning Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/requests/connect-requests-create-learning-input.md)[]|List of learning requests to be created.|Required|62.0|

## Response Body for POST

[Manage Learnings](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-create-learnings-output.md)

