---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d70d684399350d02940f02d305e46575fe9e59bd88e8e27478591d3daf918e2a
title: Create Learning Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-create-learning-input.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-create-learning-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a856a55c665c9f61b540b00768c6b007df83d1f082d48f9ba44f410200b91d0
products:
  - Education
---

# Create Learning Input

Input representation of the details to create learning objects, related outcomes, and foundations.

## JSON Example


```nolang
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
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`corequisites`|[Group Achievement Mapping Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-abstract-achievement-mappin.md)[]|List of the achievement mappings that are a part of the corequisite set. This list contains co requisites that must be fulfilled concurrently with this learning.|Optional|62.0|
|`learning`|[Learning Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-learnin.md)|Learning record that contains the attributes of the course or program.|Required|62.0|
|`outcomes`|[Single Achievement Mapping Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-concrete-achievement-mappin.md)[]|List of the achievement mappings that are a part of the outcomes set. These are concrete achievements that learners are expected to accomplish upon completion.|Optional|62.0|
|`prerequisites`|[Group Achievement Mapping Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-abstract-achievement-mappin.md)[]|List of the achievement mappings that are a part of the prerequisite set. This list contains the prerequisites that must be met before enrolling in this learning.|Optional|62.0|
|`recommended`|[Group Achievement Mapping Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-abstract-achievement-mappin.md)[]|List of the achievement mappings that are a part of the recommended set.|Optional|62.0|
|`skills`|[Skill Achievement Mapping Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-skill-achievement-mappin.md)[]|List of the skill achievement mappings that associate specific skills with this learning. This list defines the skills that a learner is expected to acquire or improve through this learning.|Optional|62.0|

