---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 516e10af8f232e7eeed3dd793c1185865c277a701a6a5538271044a13a3260fa
title: Learning Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-learning-statu.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-learning-statu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1666a01d315cbbd51597f52fbc49d2df21985baaf2c9a53852e60b3db825d01
products:
  - Education
---

# Learning Status

Output representation of the details of the learner's status related to an academic course or a program.

## Sample Output


```nolang
{
  "academicSeason": "Fall",
  "academicTermEnrollmentId": "0atxx000000001aAAA",
  "academicTermId": "0atxx000000001bBBB",
  "academicYear": "2023-2024",
  "durationUnit": "Credit Hours",
  "learningId": "0tyxx00000002t3AAA",
  "letterGrade": "A",
  "numericGrade": 95.5,
  "resultStatus": "Pass",
  "status": "Completed",
  "unitsEarned": 3.0
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`academicSeason`|String|Season in which this learning is taken or will be taken.|Small, 62.0|62.0|
|`academicTerm​EnrollmentId`|String|ID for academic term enrollment.|Small, 62.0|62.0|
|`academic​TermId`|String|ID for the academic term.|Small, 62.0|62.0|
|`academicYear`|String|Year in which this learning is taken or will be taken.|Small, 62.0|62.0|
|`durationUnit`|String|Unit of measurement for completion of the course.|Small, 62.0|62.0|
|`learningId`|String|Unique ID of the learning course or program.|Small, 62.0|62.0|
|`letterGrade`|String|Letter grade awarded to the learner for completing the course.|Small, 62.0|62.0|
|`numericGrade`|Double|Numeric grade awarded to the learner for completing the course.|Small, 62.0|62.0|
|`resultStatus`|String|Type or status of the learner's result. <br/>Valid values are:<br/><ul><li>`Pass`</li><li>`Fail`</li></ul>|Small, 62.0|62.0|
|`status`|String|Status of the learning.<br/>Valid values are:<br/><ul><li>`Completed`</li><li>`Enrolled`</li><li>`Planned`</li><li>`Unplanned`</li></ul>|Small, 62.0|62.0|
|`unitsEarned`|Double|Units of value awarded for completing the course.|Small, 62.0|62.0|

