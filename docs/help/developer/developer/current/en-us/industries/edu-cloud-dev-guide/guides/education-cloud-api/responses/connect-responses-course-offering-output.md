---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 529a5d238c66add3d3935e84895eb960506af2366ccb1a0d229638d9fdd4f0c1
title: Course Offering
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-course-offering-output.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-course-offering-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24de4a8832a11efc137cc3c326daf0c14b28b057f638cfd64ff0f6eaac2ca481
products:
  - Education
---

# Course Offering

Output representation of the course offering.

## JSON Example


```nolang
{
  "successCount": 1,
  "partialSuccessCount": 1,
  "failureCount": 1,
  "status": "PARTIAL_SUCCESS",
  "details": [
    {
      "status": "SUCCESS",
      "errors": [],
      "courseOfferingId": "0xAxx0000000001EAA",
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
    },
    {
      "success": "PARTIAL_SUCCESS",
      "courseOfferingId": "0xAxx0000000001EDD",
      "errors": [],
      "courseSchedule": [
        {
          "success": true,
          "courseOfferingScheduleId": "0eAxx0000000001EEE",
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
    },
    {
      "success": "FAILURE",
      "courseOfferingId": null,
      "errors": [
        {
          "message": "Academic Session is invalid",
          "field": "courseOffering.academicSessionId"
        }
      ],
      "courseSchedule": []
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`details`|[Course Offering](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-course-offering-output-detail.md)[]|List of details of each course offering and course offering schedule.|Big, 64.0|64.0|
|`failureCount`|Integer|Number of course offerings that failed to be created.|Big, 64.0|64.0|
|`partialSuccess​Count`|Integer|Number of course offerings that were partially successful.|Big, 64.0|64.0|
|`status`|String|Status of the entire payload request.|Big, 64.0|64.0|
|`successCount`|Integer|Number of course offerings that were successfully created.|Big, 64.0|64.0|

