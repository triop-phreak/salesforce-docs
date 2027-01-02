---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7210529ff6e56cd0dd088ee0b40f43e6814c6bfa25a57148120efbf5e1bcaef
title: Reminder Update Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/requests/connect-requests-reminder-update-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-update-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db52ff9fb8e3c6d278ea6c4fcb29e1f6292f697b565aa661092b0312673f500e
products:
  - Industry Solutions
---

# Reminder Update Input

Input representation of a reminder definition to update the reminder based on the ID of the reminder definition.

## JSON Example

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

## Properties

| Name | Type   | Description                    | Required or Optional | Available Version |
| ---- | ------ | ------------------------------ | -------------------- | ----------------- |
| `id` | String | ID of the reminder definition. | Required             | 60.0              |
