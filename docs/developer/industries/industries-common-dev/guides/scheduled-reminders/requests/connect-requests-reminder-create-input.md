---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8cd511b71eac0043683a86508709168e13251cbf84bb1cb08e8d5ce7ad599fc
title: Reminder Create Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/requests/connect-requests-reminder-create-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-create-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1dfc0c97ccaf289bc9d9598ae311bbb57ac072f90315dd92419945cb164bb32
products:
  - Industry Solutions
---

# Reminder Create Input

Input representation of a reminder definition to configure reminders along with the reminder channel.

## JSON Example

Here’s a sample to create non-recurring reminders.



```nolang
{
  "name": "FirstReminder",
  "parentRecordId": "0Kdxx0000004C92CAE",
  "status": "Draft",
  "schedule": {
    "scheduleType": "NonRecurring",
    "firstReminderInterval": 1,
    "secondReminderInterval": 1,
    "thirdReminderInterval": 1,
    "fourthReminderInterval": 1
  },
  "reminderChannels": [
    {
      "channel": "Email",
      "templateId": "00Xxx000000k1DvEAI",
      "sendFrom": "john.doe@example.com"
    }
  ],
  "rule": {
    "criteriaLogic": "And",
    "criteria": [
      {
        "operator": "Equals",
        "field": "Status",
        "fieldType": "StaticEnum",
        "value": "Completed"
      }
    ]
  }
}
```

This example shows a sample to create recurring reminders.



```nolang
{
  "name": "FirstReminder",
  "parentRecordId": "0Kdxx0000004C92CAE",
  "status": "Draft",
  "schedule": {
    "recurrenceRule": "RRULE:FREQ=DAILY;INTERVAL=1;UNTIL=20231130T000000Z;",
    "scheduleType": "Recurring"
  },
  "reminderChannels": [
    {
      "channel": "Email",
      "templateId": "00Xxx000000k1DvEAI",
      "sendFrom": "john.doe@example.com"
    }
  ],
  "rule": {
    "criteriaLogic": "And",
    "criteria": [
      {
        "operator": "Equals",
        "field": "Status",
        "fieldType": "StaticEnum",
        "value": "Completed"
      }
    ]
  }
}
```

## Properties

| Name                | Type                                                                                                                                                                                                 | Description                                                                                                                                                                                                                                                                                                                                                                                    | Required or Optional | Available Version |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `event`             | String                                                                                                                                                                                               | Reserved for future use.                                                                                                                                                                                                                                                                                                                                                                       | Optional             | 60.0              |
| `name`              | String                                                                                                                                                                                               | Name of the reminder definition.                                                                                                                                                                                                                                                                                                                                                               | Required             | 60.0              |
| `parentEntity`      | String                                                                                                                                                                                               | Reserved for future use.                                                                                                                                                                                                                                                                                                                                                                       | Optional             | 60.0              |
| `parentRecordId`    | String                                                                                                                                                                                               | ID of the record for which the reminder is created.                                                                                                                                                                                                                                                                                                                                            | Required             | 60.0              |
| `reminder​Channels` | [Reminder Email Channel Input []](connect-requests-reminder-email-channel-input.md)                                                                                                                  | Communication channel that’s used to send the reminder.                                                                                                                                                                                                                                                                                                                                        | Required             | 60.0              |
| `rule`              | [Reminder Logical Operation Rule Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-logical-operation-rule-input.md)[]                                                                                                 | Rule that’s used to configure the reminder.                                                                                                                                                                                                                                                                                                                                                    | Optional             | 60.0              |
| `schedule`          | [Reminder Non-Recurrence Schedule Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-non-recurrence-schedule-input.md)<br>[Reminder Recurrence Schedule Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-recurrence-schedule-input.md) | Schedule that’s used to send the reminder.                                                                                                                                                                                                                                                                                                                                                     | Required             | 60.0              |
| `status`            | String                                                                                                                                                                                               | Status of the reminder definition. Valid values are:<br> <ul><li>`Active`—The reminder is operational and is actively providing notifications based on the specified schedule or rule.</li><li>`Draft`—The reminder is created but not activated. You can modify the reminder definition if the status is `Draft`.</li><li>`Inactive`—The reminder is either deactivated or expired.</li></ul> | Required             | 60.0              |
