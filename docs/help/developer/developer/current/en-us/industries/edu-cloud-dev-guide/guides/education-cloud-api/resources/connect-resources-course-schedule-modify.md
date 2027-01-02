---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15ca41683944856ce50f3807e5165618d1e8a395056ee36a544d8307922ca55e
title: Course Offering Schedules (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/resources/connect-resources-course-schedule-modify.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-resources-course-schedule-modify.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5df0dbef6549e5689df1f237253b8d25bcc1305574c61bbdcfb902bb3a70a8bd
products:
  - Education
---

# Course Offering Schedules (POST)

Add or modify course offering schedules to the course offering. This resource is used to modify the schedules of an existing course offering by adding new schedules or updating the existing schedules.

## Resource


```nolang
/connect/education/academic-operations/course-offering/${courseOfferingId}/course-schedule
```

## Resource Example


```nolang
https://yourInstance.salesforce.com/services/data/v68.0/connect/education/academic-operations/course-offering/${courseOfferingId}/course-schedule
```

## Available Version

64.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
  "courseOfferingSchedule": [
    {
      "courseOfferingScheduleExternalId": {
        "fieldName": "customField__c",
        "fieldValue": "custom field value CRW616"
      },
      "courseOfferingScheduleCustomAttribute": [
        {
          "fieldName": "customField1__c",
          "fieldValue": "custom field value CRW616"
        }
      ],
      "recurrencePattern": "RRULE:FREQ=DAILY;INTERVAL=2;UNTIL=20251130T000000Z;",
      "startTime": "19:00:00.000Z",
      "endTime": "20:30:00.000Z",
      "location": "131xx0000004FpxAAE",
      "courseOfferingScheduleTemplate": "0wZxx0000000001EAA",
      "startDate": "2024-12-09T20:00:00.000Z",
      "type": "Lab",
      "description": "Class session A updated 01"
    },
    {
      "courseOfferingScheduleExternalId": {
        "fieldName": "customField__c",
        "fieldValue": "custom field value CRW614"
      },
      "courseOfferingScheduleCustomAttribute": [
        {
          "fieldName": "customField1__c",
          "fieldValue": "custom field value CRW614"
        }
      ],
      "recurrencePattern": "RRULE:FREQ=DAILY;INTERVAL=2;UNTIL=20251130T000000Z;",
      "startTime": "21:00:00.000Z",
      "endTime": "20:30:00.000Z",
      "location": "111xx0000004FpxAAE",
      "courseOfferingScheduleTemplate": "0wZxx0000000001EAA",
      "startDate": "2024-12-09T20:00:00.000Z",
      "type": "Lab",
      "description": "Class session A updated 01"
    },
    {
      "courseOfferingScheduleExternalId": {
        "fieldName": "customField__c",
        "fieldValue": "custom field value CRW615"
      },
      "courseOfferingScheduleCustomAttribute": [
        {
          "fieldName": "customField1__c",
          "fieldValue": "custom field value CRW615"
        }
      ],
      "recurrencePattern": "RRULE:FREQ=DAILY;INTERVAL=2;UNTIL=20251130T000000Z;",
      "startTime": "22:00:00.000Z",
      "endTime": "20:30:00.000Z",
      "location": "131xx0000004FpxAAE",
      "courseOfferingScheduleTemplate": "0qZxx0000000001EAA",
      "startDate": "2024-12-09T20:00:00.000Z",
      "type": "Lab",
      "description": "Class session A updated 01"
    }
  ]
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`courseOffering​ Schedule`|[Course Offering Schedule Details Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/requests/connect-requests-course-offering-schedule-inpu.md)[]|List of course offering schedules to be added or modified to the course offering.|Required|64.0|

## Response Body for POST

[Course Offering Schedule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/responses/connect-responses-course-offering-schedule-output.md)

