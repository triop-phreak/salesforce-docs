---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6a09d90f7d4882d5407c7f98d2288cf6fc61674bcc80b51ae0d0441a16361ea
title: Reminder Nonrecurring Schedule Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/requests/connect-requests-reminder-non-recurrence-schedule-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-non-recurrence-schedule-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c96b5460c6efcd712da1f4f00a7cb3c0243734eb15c82e0fd175dee802c285dd
products:
  - Industry Solutions
---

# Reminder Nonrecurring Schedule Input

Input representation of the nonrecurring schedule of a reminder.

## JSON Example

Here’s a sample to configure a nonrecurring reminder.



```nolang
{
  "schedule": {
    "scheduleType": "NonRecurring",
    "firstReminderInterval": 1,
    "secondReminderInterval": 3,
    "thirdReminderInterval": 5,
    "fourthReminderInterval": 7
  }
}
```

## Properties

| Name                      | Type    | Description                                                   | Required or Optional | Available Version |
| ------------------------- | ------- | ------------------------------------------------------------- | -------------------- | ----------------- |
| `firstReminder​Interval`  | Integer | Number of days after which the first reminder is sent.        | Required             | 60.0              |
| `fourthReminder​Interval` | Integer | Number of days after which the fourth reminder must be sent.  | Optional             | 60.0              |
| `secondReminder​Interval` | Integer | Number of days after which the second reminder must be sent.  | Optional             | 60.0              |
| `scheduleType`            | String  | Schedule type of the reminder. Valid value is `NonRecurring`. | Required             | 60.0              |
| `thirdReminder​Interval`  | Integer | Number of days after which the third reminder must be sent.   | Optional             | 60.0              |
