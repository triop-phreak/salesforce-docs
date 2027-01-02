---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d3397b84662e5181e5b275f9d91da04202f7b66a590a299addcd988bb7cf7ec
title: Learning Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-learning-details.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e61aa219679d1182631f7f71a55eedef7c09b424515e426df84d38854c702652
products:
  - Education
---

# Learning Details

Output representation of the detailed information about a specific learning item.

## JSON Example


```nolang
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
        ]

```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`duration`|Integer|The length of the course.|Big, 66.0|66.0|
|`durationUnit`|String|The unit of measurement for the course duration|Big, 66.0|66.0|
|`learningId`|String|The identifier of the parent learning record.|Big, 66.0|66.0|
|`minimumLetterGrade`|String|The letter grade required for the learning.|Big, 66.0|66.0|
|`minimumNumericGrade`|Integer|The numeric grade required for the learning.|Big, 66.0|66.0|
|`name`|String|The name of learning.|Big, 66.0|66.0|
|`provider`|String|The provider or institution offering the learning.|Big, 66.0|66.0|
|`referencedLearningId`|String|The identifier of the child learning record.|Big, 66.0|66.0|

