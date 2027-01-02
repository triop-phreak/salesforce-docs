---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4aa070bdad7d562bb291ad9b72e1ba76e9e09249cc45ce31573af8b603621ee1
title: Course Offering Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/responses/connect-responses-course-offering-output-detail.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-course-offering-output-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96ac1f4c486d2b1c18fb73637f7d44cb84049b469e753f2ff26fb31b4c098d85
products:
  - Education
---

# Course Offering Details

Output representation of each course offering submitted in a bulk request.

## JSON Example


```nolang
{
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
|`courseOffering​Id`|String|ID of the created course offering.|Big, 64.0|64.0|
|`courseSchedules`|[Course Offering Schedule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-course-offering-schedule-output-detail.md)[]|List of details of each course offering schedule.|Big, 64.0|64.0|
|`errors`|[Course Offering Error](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-responses-course-offering-schedule-error-output.md)[]|List of errors encountered during the creation of the course offering.|Big, 64.0|64.0|
|`status`|String|Status of entire payload request.|Big, 64.0|64.0|

