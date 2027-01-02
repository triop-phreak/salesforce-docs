---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f558d003fa84809f719773aa0ab13c4afaaf88ccb4ebe2dfdd2ab1b229d1ff1c
title: Learning Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-learning-details-input.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-learning-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5654dd68dc873d158d042a4b3170d7f2d7fc1916bb05d21b910cb5bad745649e
products:
  - Education
---

# Learning Details Input

Input representation for learning details in equivalency mappings.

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

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`category`|String|The category of the learning equivalency.|Optional|67.0|
|`duration`|Integer|The length of the course.|Optional|67.0|
|`durationUnit`|String|The unit of measurement for the course duration.|Optional|67.0|
|`learningId`|String|The identifier of the parent learning record.|Optional|67.0|
|`minimumLetterGrade`|String|The letter grade required for the learning.|Optional|67.0|
|`minimumNumericGrade`|Integer|The numeric grade required for the learning.|Optional|67.0|
|`referencedLearningId`|String|The identifier of the child learning record.|Optional|67.0|

