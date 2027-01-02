---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb10f01176fedfee588a7021cbff2973c13ecfec235c485c89d079cdce1131dd
title: Learning Equivalency Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-learning-equivalency-result.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-equivalency-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efcc0098b796419bb25e0f094fb6f063e28754063d3982161a5bd8ae10e50cec
products:
  - Education
---

# Learning Equivalency Result

Output representation of the response for learning equivalency.

## JSON Example


```nolang
{
  "equivalencies": [
    {
      "name": "English Transfer Equivalency",
      "customAttributes": [ ],
      "isActive": true,
      "learningEquivalencyId": "1VXSG000000015l4AA",
      "learningEquivalencyType": "General",
      "learningProgramIds": [ "0u2SG0000004bXFYAY"],
      "source": {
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
      },
      "target": [
        {
          "learningAchievementId": "0u9SG0000002aaTYAQ",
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
        {
          "learningAchievementId": "0u9SG0000003nk9YAA",
          "learnings": [
            {
              "duration": 3,
              "durationUnit": "Credit Hours",
              "learningId": "0tySG0000007R8LYAU",
              "minimumLetterGrade": null,
              "minimumNumericGrade": 1,
              "name": "ENG 1001",
              "provider": "",
              "referencedLearningId": "0vYSG0000004oO12AI"
            }
          ],
          "relationship": "AND"
        }
      ]
    },
    {
      "customAttributes": [
        
      ],
      "isActive": true,
      "learningEquivalencyId": "1VXSG00000001lh4AA",
      "learningEquivalencyType": "General",
      "learningProgramIds": [
        
      ],
      "name": "English Equivalency",
      "source": {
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
      },
      "target": [
        {
          "learningAchievementId": "0u9SG0000003WEfYAM",
          "learnings": [
            {
              "duration": 3,
              "durationUnit": "Credit Hours",
              "learningId": "0tySG0000007R8LYAU",
              "minimumLetterGrade": null,
              "minimumNumericGrade": null,
              "name": "ENG 1001",
              "provider": "UCLA",
              "referencedLearningId": "0vYSG0000004oO12AI"
            },
            {
              "duration": 2,
              "durationUnit": "Credit Hours",
              "learningId": "0tySG0000006HuDYAU",
              "minimumLetterGrade": null,
              "minimumNumericGrade": null,
              "name": "B.S in Computer Science",
              "provider": "UCLA",
              "referencedLearningId": "0u2SG0000004bXFYAY"
            }
          ],
          "relationship": "AND"
        }
      ]
    }
  ]
}


```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`equivalencies`|[Learning Equivalency Item](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-equivalency-output-item.md)[]|List of learning equivalencies matching the search criteria.|Big, 66.0|66.0|

