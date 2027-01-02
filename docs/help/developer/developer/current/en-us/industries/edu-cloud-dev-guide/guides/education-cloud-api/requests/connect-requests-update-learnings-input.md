---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9159905e02d43423e254ce6c72d944bffec422923e8ac91a33f3539999c8b1d8
title: Update Learnings Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-update-learnings-input.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-update-learnings-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ed0d749bd1f098d64def06fac2c82acdf343e5ef79c1e9c0c09da18a195eafb
products:
  - Education
---

# Update Learnings Input

Input representation of the request details to update learning records.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`learnings`|[Update Learning Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-update-learning-input.md)[]|List of learning requests to be updated.|Required|62.0|

