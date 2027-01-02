---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c98d61bbd0adc4611a6f2d4b5f0d511e12751d1bf6f99a94a5d6885f15dacbd
title: Requirement Update Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-requirement-update-ite.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-requirement-update-ite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b92bf35721cb8296e43c90570c386ab34dd7c32fc03d5124d991695b1cd1baa6
products:
  - Education
---

# Requirement Update Item Input

Input representation of the learning requirements, such as prerequisites, corequisites, and recommendations during the update.

## JSON Example


```nolang
{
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
  }
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`createRecords`|[Group Achievement Mapping Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-abstract-achievement-mappin.md)[]|List of new prerequisites, corequisites, and recommendations to be created.|Optional|62.0|
|`deleteRecords`|[Learning Foundation Item Lookup Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-learning-foundation-item-looku.md)[]|List of prerequisites, corequisites, and recommendations to be deleted.|Optional|62.0|

