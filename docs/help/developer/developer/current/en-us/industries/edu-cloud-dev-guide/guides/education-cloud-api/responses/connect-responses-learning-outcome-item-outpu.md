---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 429a595050a568df2bbb6e10dafbc5dc7afd652132fb511aa8a29259998662d6
title: Learning Outcome Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-learning-outcome-item-outpu.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-outcome-item-outpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9111975a4dff8a2580c8bc7cbe83a261bfa6435de625dbcb040db64d0d6694d
products:
  - Education
---

# Learning Outcome Item

Output representation of the details of the learning outcome item.

## Sample Output


```nolang
[
  {
    "learningOutcome": {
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
      "minimumGrade": 3
    }
  },
  {
    "learningOutcome": {
      "learningOutcomeId": "0uESB00000000WJ2AY"
    },
    "learning": {
      "type": "Learning Course",
      "learningCourseId": "0tyxx00000002pqAAA",
      "name": "Analytic Geometry & Calculus 1",
      "subjectAbbreviation": "AGC",
      "courseNumber": 501,
      "minimumGrade": 2
    }
  }
]
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`category`|String|Category associated with the learning outcome item.|Small, 62.0|62.0|
|`duration`|Double|Allocated length of time for completion of the learning.|Small, 62.0|62.0|
|`durationUnit`|String|Unit of measurement for the length of time for completion. <br/>Valid values are:<br/><ul><li>`Credit Hours`</li><li>`Clock Hours`</li><li>`No Credit`</li><li>`Continuing Education Units`</li><li>`Others`</li></ul>|Small, 62.0|62.0|
|`isPrimary`|Boolean|Indicates whether the learning outcome item is primary (`true`) or not (`false`).|Small, 62.0|62.0|
|`learning​AchievementId`|String|ID associated with the learning achievement.|Small, 62.0|62.0|
|`learningId`|String|Unique ID of the learning program.|Small, 62.0|62.0|
|`learning​OutcomeId`|String|Unique ID of the learning outcome.|Small, 62.0|62.0|
|`minimum​NumericGrade`|Double|Minimum numeric grade required to achieve the learning outcome.|Small, 62.0|62.0|
|`name`|String|Name of the learning outcome.|Small, 62.0|62.0|

