---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43292366abcd2cc3e8c1455b6c8782b7d49d91716117b51cb12c6553d8e61598
title: Course Offering Schedule Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/requests/connect-requests-course-offering-schedule-inpu.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-course-offering-schedule-inpu.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdca3c8c1b9568563a4fb016a97a0d2988f3f306165adc3268e392e048b2b5b8
products:
  - Education
---

# Course Offering Schedule Details Input

Input representation of a single course offering schedule to create and modify within the list of course offering request.

## JSON Example


```nolang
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
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`courseOffering​ScheduleCustom​Attribute`|[Custom Field Input](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/connect-requests-custom-field-input.md)[]|List of custom attributes associated with the course schedule.|Optional|64.0|
|`courseOffering​ScheduleExternalId`|Object|External ID of the course schedule.|Optional|64.0|
|`courseOffering​ScheduleId`|String|Unique ID of the course schedule.|Required when editing an existing schedule|64.0|
|`courseOffering​ScheduleTemplate`|String|Template ID of the course offering schedule.|Optional|64.0|
|`description`|String|Description of the course offering schedule.|Optional|64.0|
|`endTime`|String|End time of the course offering schedule.|Optional|64.0|
|`location`|String|Location of the course offering schedule|Optional|64.0|
|`recurrence​Pattern`|String|Recurrence patternof the course schedule. It uses an RRULE (Recurrence Rule) string, which is based on a subset of the iCalendar (RFC 5545) standard.|Optional|64.0|
|`startDate`|String|Start date of the course offering schedule.|Required|64.0|
|`startTime`|String|Start time of the course offering schedule.|Required|64.0|
|`type`|String|Type of the course offering schedule.|Optional|64.0|

