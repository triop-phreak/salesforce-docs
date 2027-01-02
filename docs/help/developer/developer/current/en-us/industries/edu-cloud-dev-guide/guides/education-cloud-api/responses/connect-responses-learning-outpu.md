---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96d46c76d0c3f55544d94aac2f3835ea148b5efd72852359872fc82d0f640d16
title: Learning
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-learning-outpu.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-outpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90fb791af59f339038c165b2b584e21dcb0119d8e0e9d290a075cc51f46d71f4
products:
  - Education
---

# Learning

Output representation of the details of an instructional object, which can be made available as a course, program, or an on-site experience for a contact.

## Sample Output


```nolang
{
  "learningId": "0tyxx00000002t3",
  "type": "Learning Course",
  "name": "Basic Cloud Computing",
  "provider": "001xx000003GehfAAC",
  "description": "Basic Cloud Computing Course",
  "activeFromDate": "2020-01-01T12:00:00.00Z",
  "activeToDate": "2024-01-02T12:00:00.00Z",
  "duration": 6,
  "durationUnit": "Credit Hours",
  "cipCode": "01.0000",
  "academicLevel": "Graduate",
  "active": true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`academicLevel`|String|Academic level of the learning. <br/>Valid values are:<br/><ul><li>`Pre-K/Preschool`</li><li>`Elementary`</li><li>`Middle School`</li><li>`High School`</li><li>`Undergraduate`</li><li>`Graduate`</li><li>`Doctorate`</li><li>`Post-Baccalaureate Certificate`</li><li>`Adult Education`</li><li>`Professional Education`</li></ul>|Small, 62.0|62.0|
|`active`|Boolean|Indicates whether the learning is active (`true`) or not (`false`).|Small, 62.0|62.0|
|`active​FromDate`|String|Start date of the learning's active period.|Small, 62.0|62.0|
|`activeTo​Date`|String|End date of the learning's active period.|Small, 62.0|62.0|
|`cipCode`|String|Classification of the instructional programming code that identifies the program or field of study.|Small, 62.0|62.0|
|`description`|String|Description of the learning framework.|Small, 62.0|62.0|
|`duration`|Double|Allocated length of time for completion of the learning.|Small, 62.0|62.0|
|`durationUnit`|String|Unit of measurement for the length of time for completion. <br/>Valid values are:<br/><ul><li>`Credit Hours`</li><li>`Clock Hours`</li><li>`No Credit`</li><li>`Continuing Education Units`</li><li>`Others`</li></ul>|Small, 62.0|62.0|
|`learningId`|String|Unique ID of the learning program.|Small, 62.0|62.0|
|`name`|String|Name of the learning program.|Small, 62.0|62.0|
|`provider`|String|Account of the institution that provides the learning program plan.|Small, 62.0|62.0|
|`type`|String|Type of the academic learning.|Small, 62.0|62.0|

