---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6aa5733af99274e0f8e682c83051279604c5baa6f09ae4bdedbd1e93e88bfd17
title: Course Offering Schedule Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-course-offering-schedule-output-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-course-offering-schedule-output-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bde4065031eb3c9f3c730e1a858d909825aa3443959ec0caa9151710f3b20101
products:
  - Education
---

# Course Offering Schedule Details

Output representation that contains details about each course offering schedule. It includes the unique ID of the schedule, its success status, and any errors encountered.

## JSON Example


```nolang
{
  "courseSchedule": [
    {
      "success": true,
      "courseOfferingScheduleId": "0eAxx0000000001EBB",
      "errors": []
    },
    {
      "success": true,
      "courseOfferingScheduleId": "0eAxx0000000001ECC",
      "errors": []
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`courseOffering​ScheduleId`|String|ID of the created or updated course offering schedule.|Big, 64.0|64.0|
|`errors`|[Course Offering Error](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-course-offering-schedule-error-output.md)[]|List of errors encountered during the creation or updation of the course offering schedule.|Big, 64.0|64.0|
|`success`|Boolean|Indicates whether the course offering schedule was successfully created (`true`) or not `(false)`.|Big, 64.0|64.0|

