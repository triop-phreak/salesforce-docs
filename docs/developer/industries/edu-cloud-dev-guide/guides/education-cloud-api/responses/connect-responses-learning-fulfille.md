---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a591450ec87f094c5a67833d550bcd617b6792d2846d8b72a8bd8e35e06e611a
title: Learning Fulfiller
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-learning-fulfille.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-fulfille.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55840658a6972bf5d65ceb1695668aef30874cf16e51811e976c0ae24234d6b7
products:
  - Education
---

# Learning Fulfiller

Output representation of the types of fulfillment options for the learning foundation items.

## Sample Output


```nolang
{
  "fulfilledBy": [
    {
      "learningOutcome": {
        "learningOutcomeId": "0uESB00000000WI2AY",
        "duration": 4,
        "durationUnit": "Credit Hours"
      },
      "learning": {
        "type": "Learning Course",
        "learningCourseId": "0tyxx00000002ppAAA",
        "name": "Basic Calculus 1",
        "subjectAbbreviation": "CALC",
        "courseNumber": 1011,
        "minimumGrade": 3
      }
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`learning`|[Learning](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-outpu.md)|Details about the learning course or program that fulfills the requirement.|Small, 62.0|62.0|
|`learning​OutcomeItem`|[Learning Outcome Item](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-outcome-item-outpu.md)|Details about the learning outcome that fulfills the requirement.|Small, 62.0|62.0|
|`learning​Status`|[Learning Status](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-statu.md)|Status of a learning foundation item.|Small, 62.0|62.0|

