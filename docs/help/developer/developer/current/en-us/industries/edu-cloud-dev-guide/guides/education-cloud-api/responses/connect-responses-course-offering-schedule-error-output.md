---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df80b5c0878b45b158129c9c69cea1131fd4011fefb2a6ac898f9bbb6ca664d9
title: Course Offering Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-course-offering-schedule-error-output.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-course-offering-schedule-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee4024aa7e29985d0345c4d53b91b0ed084c5f77104cf600408d3ebdeec64625
products:
  - Education
---

# Course Offering Error

Output representation of the error of the course offering schedule.

## JSON Example


```nolang
{
  "errors": [
    {
      "message": "Type is invalid",
      "field": "courseSchedule.type"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`field`|String|Field where an error occurred.|Big, 64.0|64.0|
|`message`|String|Error message in the creation or updation of the course offering.|Big, 64.0|64.0|

