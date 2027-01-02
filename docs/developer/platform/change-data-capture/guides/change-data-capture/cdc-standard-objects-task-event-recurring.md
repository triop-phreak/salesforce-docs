---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 730b33c4be359b7aacc0eaa1b99d1ad85041f13a27529f75c11f3fc3a993aba9
title: Recurring Activities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-standard-objects-task-event-recurring.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-standard-objects-task-event-recurring.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f2f6324ffda49a1392265d3664d9f06bf9d251978e35d87e492502838e35db3
products:
  - Salesforce Platform
---

# Recurring Activities

The activity series record is tracked in a single change event. Each occurrence in the series is tracked by an individual change event.


## Example

These two change events are delivered to a Pub/Sub API client when creating a recurring calendar event. The first change event is for the event series record, which represents the recurrence pattern, with `GroupEventType` set to 3. The second change event is for the first occurrence. The `ActivityDateTime` and `ActivityDate` are in Epoch time. The other occurrences are omitted in this example.

```json
// Change event generated for the event series record.
{
  "ChangeEventHeader": {
    "entityName": "Event",
    "recordIds": [
      "00UZM000000wuBw2AI"
    ],
    "changeType": "CREATE",
    "changeOrigin": "com/salesforce/api/soap/61.0;client=SfdcInternalAPI/",
    "transactionKey": "000a48c7-f73c-5d0b-7650-123ab3a20e70",
    "sequenceNumber": 1,
    "commitTimestamp": 1714408223000,
    "commitNumber": 72779532308,
    "commitUser": "005ZM000000M6o1YAC",
    "nulledFields": [],
    "diffFields": [],
    "changedFields": []
  },
  "WhoId": null,
  "WhatId": null,
  "Subject": "Product Planning",
  "Location": "San Francisco",
  "IsAllDayEvent": false,
  "ActivityDateTime": 1715014800000,
  "ActivityDate": 1714953600000,
  "DurationInMinutes": 60,
  "Description": "Let's meet to discuss product requirements.",
  "AccountId": null,
  "OwnerId": "005ZM000000M6o1YAC",
  "Type": null,
  "IsPrivate": false,
  "ShowAs": "Busy",
  "IsChild": false,
  "IsGroupEvent": false,
  "GroupEventType": "3",
  "CreatedDate": 1714408223000,
  "CreatedById": "005ZM000000M6o1YAC",
  "LastModifiedDate": 1714408223000,
  "LastModifiedById": "005ZM000000M6o1YAC",
  "RecurrenceActivityId": null,
  "IsRecurrence": false,
  "RecurrenceStartDateTime": null,
  "RecurrenceEndDateOnly": null,
  "RecurrenceTimeZoneSidKey": null,
  "RecurrenceType": null,
  "RecurrenceInterval": null,
  "RecurrenceDayOfWeekMask": null,
  "RecurrenceDayOfMonth": null,
  "RecurrenceInstance": null,
  "RecurrenceMonthOfYear": null,
  "ReminderDateTime": null,
  "IsReminderSet": false,
  "IsRecurrence2Exclusion": false,
  "Recurrence2PatternText": "RRULE:FREQ=WEEKLY;BYDAY=MO;WKST=SU;INTERVAL=1;COUNT=13",
  "Recurrence2PatternVersion": "1",
  "ActivityRecurrence2Id": "828ZM0000000001YAA",
  "ActivityRecurrence2ExceptionId": null
}

// Change event generated for the first occurrence.
{
  "ChangeEventHeader": {
    "entityName": "Event",
    "recordIds": [
      "00UZM000000wuBx2AI"
    ],
    "changeType": "CREATE",
    "changeOrigin": "com/salesforce/api/soap/61.0;client=SfdcInternalAPI/",
    "transactionKey": "000a48c7-f73c-5d0b-7650-123ab3a20e70",
    "sequenceNumber": 2,
    "commitTimestamp": 1714408224000,
    "commitNumber": 72779532308,
    "commitUser": "005ZM000000M6o1YAC",
    "nulledFields": [],
    "diffFields": [],
    "changedFields": []
  },
  "WhoId": null,
  "WhatId": null,
  "Subject": "Product Planning",
  "Location": "San Francisco",
  "IsAllDayEvent": false,
  "ActivityDateTime": 1715014800000,
  "ActivityDate": 1714953600000,
  "DurationInMinutes": 60,
  "Description": "Let's meet to discuss product requirements.",
  "AccountId": null,
  "OwnerId": "005ZM000000M6o1YAC",
  "Type": null,
  "IsPrivate": false,
  "ShowAs": "Busy",
  "IsChild": false,
  "IsGroupEvent": false,
  "GroupEventType": "0",
  "CreatedDate": 1714408224000,
  "CreatedById": "005ZM000000M6o1YAC",
  "LastModifiedDate": 1714408224000,
  "LastModifiedById": "005ZM000000M6o1YAC",
  "RecurrenceActivityId": null,
  "IsRecurrence": false,
  "RecurrenceStartDateTime": null,
  "RecurrenceEndDateOnly": null,
  "RecurrenceTimeZoneSidKey": null,
  "RecurrenceType": null,
  "RecurrenceInterval": null,
  "RecurrenceDayOfWeekMask": null,
  "RecurrenceDayOfMonth": null,
  "RecurrenceInstance": null,
  "RecurrenceMonthOfYear": null,
  "ReminderDateTime": null,
  "IsReminderSet": false,
  "IsRecurrence2Exclusion": false,
  "Recurrence2PatternText": "RRULE:FREQ=WEEKLY;BYDAY=MO;WKST=SU;INTERVAL=1;COUNT=13",
  "Recurrence2PatternVersion": "1",
  "ActivityRecurrence2Id": "828ZM0000000001YAA",
  "ActivityRecurrence2ExceptionId": null
}
```

