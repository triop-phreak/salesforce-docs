---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ece37ef4ed3716e0627334c3412d7b355b0f33d25d7c018db5668ea28b693411
title: Reminder Recurring Schedule Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/requests/connect-requests-reminder-recurrence-schedule-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-recurrence-schedule-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6115b7a1518346478fadddf67d8492a8f647cc41b7675059b3126692f85bb026
products:
  - Industry Solutions
---

# Reminder Recurring Schedule Input

Input representation of the recurring schedule of a reminder.

## JSON Example

Here’s a sample to configure a recurring reminder.



```nolang
{
  "schedule": {
    "recurrenceRule": "RRULE:FREQ=DAILY;INTERVAL=1;UNTIL=20231130T000000Z;",
    "scheduleType": "Recurring"
  }
}
```

## Properties

| Name             | Type   | Description                                                | Required or Optional | Available Version |
| ---------------- | ------ | ---------------------------------------------------------- | -------------------- | ----------------- |
| `recurrenceRule` | String | Recurrence rule for the reminder.                          | Required             | 60.0              |
| `scheduleType`   | String | Schedule type of the reminder. Valid value is `Recurring`. | Required             | 60.0              |
