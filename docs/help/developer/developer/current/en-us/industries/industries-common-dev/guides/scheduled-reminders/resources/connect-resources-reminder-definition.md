---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29486a9de096f51f26db9ec1683d247f96809c969235d5e7a4b1ad54f6650fa5
title: Reminder Definition (POST, PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/resources/connect-resources-reminder-definition.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-reminder-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b8ecd64412c531cfa96011d48b0d183044fa1dcc754f200268064d1d41bed89
products:
  - Industry Solutions
---

# Reminder Definition (POST, PATCH)

Create and update a reminder definition and a communication channel to send reminders to users about important occurrences and occasions.

Configure a reminder by defining the reminder schedule type, such as recurring and non-recurring. Set rules and communication channels for a reminder to send the desired notifications to the users.

## Resource



```nolang
/connect/reminder/reminder-definition
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/reminder/reminder-definition
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

60.0

## HTTP Methods

POST, PATCH

## Request Body for POST

### JSON Example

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

### Properties

| Name                | Type                                                                                                                                                                                                                         | Description                                                                                                                                                                                                                                                                                                                                                                                    | Required or Optional | Available Version |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `event`             | String                                                                                                                                                                                                                       | Reserved for future use.                                                                                                                                                                                                                                                                                                                                                                       | Optional             | 60.0              |
| `name`              | String                                                                                                                                                                                                                       | Name of the reminder definition.                                                                                                                                                                                                                                                                                                                                                               | Required             | 60.0              |
| `parentEntity`      | String                                                                                                                                                                                                                       | Reserved for future use.                                                                                                                                                                                                                                                                                                                                                                       | Optional             | 60.0              |
| `parentRecordId`    | String                                                                                                                                                                                                                       | ID of the record for which the reminder is created.                                                                                                                                                                                                                                                                                                                                            | Required             | 60.0              |
| `reminder​Channels` | [Reminder Email Channel Input []](../requests/connect-requests-reminder-email-channel-input.md)                                                                                                                              | Communication channel that’s used to send the reminder.                                                                                                                                                                                                                                                                                                                                        | Required             | 60.0              |
| `rule`              | [Reminder Logical Operation Rule Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-reminder-logical-operation-rule-input.md)[]                                                                                                             | Rule that’s used to configure the reminder.                                                                                                                                                                                                                                                                                                                                                    | Optional             | 60.0              |
| `schedule`          | [Reminder Non-Recurrence Schedule Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-reminder-non-recurrence-schedule-input.md)<br>[Reminder Recurrence Schedule Input](https://developer.salesforce.com/docs/industries/industries-common-dev/requests/connect-requests-reminder-recurrence-schedule-input.md) | Schedule that’s used to send the reminder.                                                                                                                                                                                                                                                                                                                                                     | Required             | 60.0              |
| `status`            | String                                                                                                                                                                                                                       | Status of the reminder definition. Valid values are:<br> <ul><li>`Active`—The reminder is operational and is actively providing notifications based on the specified schedule or rule.</li><li>`Draft`—The reminder is created but not activated. You can modify the reminder definition if the status is `Draft`.</li><li>`Inactive`—The reminder is either deactivated or expired.</li></ul> | Required             | 60.0              |

## Response Body for POST

[Reminder Details](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-reminder-create-output.md)

## Request Body for PATCH

### JSON Example

Here’s a sample input of a non-recurring reminder to update the reminder.



```nolang
{
  "id": "17jSB00000000eLYAQ",
  "name": "FirstReminder",
  "parentRecordId": "0Kdxx0000004C92CAE",
  "status": "Draft",
  "schedule": {
    "reminderType": "NonRecurring",
    "firstReminderInterval": 1,
    "secondReminderInterval": 5,
    "thirdReminderInterval": 9,
    "fourthReminderInterval": 13
  },
  "reminderChannels": [
    {
      "reminderDefinitionChannelId": "17kSB000000Y4dtYAC",
      "channel": "Email",
      "templateId": "00Xxx000000k1DvEAI",
      "sendFrom": "john.doe@example.com",
      "operationType": "Update"
    }
  ],
  "rule": {
    "criteriaLogic": "Or",
    "criteria": [
      {
        "operator": "Equals",
        "field": "Status",
        "fieldType": "StaticEnum",
        "value": "Completed"
      },
      {
        "operator": "NotEquals",
        "field": "Status",
        "fieldType": "Integer",
        "value": 7
      }
    ]
  }
}
```

### Properties

| Name | Type   | Description                    | Required or Optional | Available Version |
| ---- | ------ | ------------------------------ | -------------------- | ----------------- |
| `id` | String | ID of the reminder definition. | Required             | 60.0              |

## Response Body for PATCH

[Reminder Details](https://developer.salesforce.com/docs/industries/industries-common-dev/responses/connect-responses-reminder-create-output.md)
