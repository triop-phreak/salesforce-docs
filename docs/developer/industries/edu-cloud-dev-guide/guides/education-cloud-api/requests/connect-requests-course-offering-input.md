---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2db106548fe550abd0d83189eca82702aab73d3930ed1bfd152c08e1be73739
title: Course Offering Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-course-offering-input.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-course-offering-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a022d4e085a1b7cd2641630fec26fc9ca6aacb1b384e4a564b79ca5fd655ee5
products:
  - Education
---

# Course Offering Input

Input representation of the course offering request.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`courseOfferingInput`|[Course Offering Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-course-offering-inpu.md)[]|List of course offering input to be processed.|Required|64.0|

