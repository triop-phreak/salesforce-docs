---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ace5849996f6461b2d10d50f036967ccd1cf95657ac8caae9ffd4fb396bc3c5
title: Course Offering Schedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-course-offering-schedule-output.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-course-offering-schedule-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abf8ea9090bcb3dea8839a2a90b60525fed974c20b36fc088a57790614011171
products:
  - Education
---

# Course Offering Schedule

Output representation of the course offering schedules to the course offering.

## JSON Example


```nolang
{
  "successCount": 1,
  "failureCount": 1,
  "status": "PARTIAL_SUCCESS",
  "courseSchedule": [
    {
      "success": true,
      "courseOfferingScheduleId": "0xAxx0000000001EAA",
      "errors": []
    },
    {
      "success": false,
      "courseOfferingScheduleId": null,
      "errors": [
        {
          "message": "End time < Start time at Course Offering Schedule",
          "field": "courseSchedule.endTime"
        },
        {
          "message": "Type is invalid",
          "field": "courseSchedule.type"
        }
      ]
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`courseSchedules`|[Course Offering Schedule Output Details](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-course-offering-schedule-output-detail.md)[]|Course offering schedules of a course offering.|Big, 64.0|64.0|
|`failureCount`|Integer|Number of schedules that failed.|Big, 64.0|64.0|
|`status`|String|Status of the transaction.|Big, 64.0|64.0|
|`successCount`|Integer|Number of schedules that were added successfully.|Big, 64.0|64.0|

