---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77e0457850f9c6b9ebed09975f05a572bfea6661e4c63c6ef4a99cdce582c647
title: Course Offering Schedule Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-course-offering-schedule-input.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-course-offering-schedule-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8706feba7dc43f7bd18851f4b2c2e52fd292981968a6e1378c5b2c7f556137d
products:
  - Education
---

# Course Offering Schedule Input

Input representation of the list of course offering schedules to be created or updated for the course offering.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`courseOffering​ Schedule`|[Course Offering Schedule Details Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-course-offering-schedule-inpu.md)[]|List of course offering schedules to be added or modified to the course offering.|Required|64.0|

