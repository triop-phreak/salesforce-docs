---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26b1e478e2f8424c8c66a20b4c2d714f533d946381d9c7b52ade5f6ee83407ea
title: Course Offering (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/resources/connect-resources-course-offering.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-resources-course-offering.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f4312cc36662b629e2822c97befb2e471c194df1f179c67021d28b09bd3df2a
products:
  - Education
---

# Course Offering (POST)

Create course offerings and their associated course offering schedules in bulk. Use this API to create course schedules that specify when courses are offered, helping students plan their registrations without conflicts.

## Resource


```nolang
/connect/education/academic-operations/course-offering
```

## Resource Example


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/education/academic-operations/course-offering?overwrite=false
```

## Available Version

64.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
[
  {
    "courseOffering": {
      "courseOfferingExternalId": {
        "fieldName": "externalField__c",
        "fieldValue": "custom field value"
      },
      "courseOfferingCustomAttribute": [
        {
          "fieldName": "customField__c",
          "fieldValue": "custom field value"
        }
      ],
      "courseOfferingId": "",
      "courseOfferingName": "Operating System",
      "academicSessionId": "0vcxx00000000ODAAY",
      "learningCourseId": "0vYxx00000000ODEAY",
      "primaryFacultyId": "003xx000004Wj36AAC",
      "startDate": "2024-12-09T20:00:00.000Z",
      "endDate": "2025-12-15T20:00:00.000Z",
      "isActive": "true",
      "enrollmentCapacity": 12,
      "waitlistedCapacity": 2,
      "description": "Course Offering Summer 2025 Operating System",
      "sectionNumber": 1,
      "courseOfferingSchedule": [
        {
          "courseOfferingScheduleExternalId": {
            "fieldName": "customField__c",
            "fieldValue": "custom field value"
          },
          "courseOfferingScheduleCustomAttribute": [
            {
              "fieldName": "customField1__c",
              "fieldValue": "custom field value"
            }
          ],
          "recurrencePattern": "RRULE:FREQ=DAILY;INTERVAL=1;UNTIL=20251130T000000Z;",
          "startTime": "00:15:00.000",
          "endTime": "01:15:00.000",
          "location": "131xx0000004FoLAAU",
          "courseOfferingScheduleTemplate": null,
          "startDate": "2024-12-01",
          "type": "Class",
          "description": "LT for OS class",
          "courseOfferingScheduleId": ""
        },
        {
          "courseOfferingScheduleExternalId": {
            "fieldName": "customField__c",
            "fieldValue": "custom field value"
          },
          "courseOfferingScheduleCustomAttribute": [
            {
              "fieldName": "customField1__c",
              "fieldValue": "custom field value"
            }
          ],
          "recurrencePattern": "RRULE:FREQ=DAILY;INTERVAL=1;UNTIL=20251130T000000Z;",
          "startTime": "00:15:00.000",
          "endTime": "01:15:00.000",
          "location": "131xx0000004FoLAAU",
          "courseOfferingScheduleTemplate": null,
          "startDate": "2024-12-01",
          "type": "Class",
          "description": " class",
          "courseOfferingScheduleId": ""
        }
      ]
    }
  }
]
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`courseOfferingInput`|[Course Offering Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/requests/connect-requests-course-offering-inpu.md)[]|List of course offering input to be processed.|Required|64.0|

## Request Parameters for POST

|Parameter Name|Type|Description|Required or Optional|Available Version|
|--------------|----|-----------|--------------------|-----------------|
|`courseOffering​InputRepresentation`|Object|Create course offerings in bulk fashion.|Required|64.0|
|`overwrite`|Boolean|Indicates whether the external ID in the request already exists `(true)` or not `(false)`.|Optional|64.0|

## Response Body for POST

[Course Offering](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-course-offering-output.md)

