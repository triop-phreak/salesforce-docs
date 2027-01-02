---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff5d93f53bdc206a997aa14dd2095bc5d70f9f9954fa13edeb0194f78cb6b067
title: Reminder Email Channel Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/requests/connect-requests-reminder-email-channel-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-email-channel-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3fb9ff62ce342943c870eb26b0a09b4a16f68b00b16566c8c0b064b952ea9dce
products:
  - Industry Solutions
---

# Reminder Email Channel Input

Input representation of an email channel that’s used to send a reminder.

## JSON Example

Here’s a sample of the reminder channel that’s used to send the reminder.



```nolang
{
  "reminderChannels": [
    {
      "channel": "Email",
      "templateId": "00Xxx000000k1DvEAI",
      "sendFrom": "john.doe@example.com"
    }
  ]
}
```

## Properties

| Name                           | Type   | Description                                                                                                                                                                    | Required or Optional           | Available Version |
| ------------------------------ | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------ | ----------------- |
| `channel`                      | String | Communication channel that's used to send the reminder. Valid value is `Email`.                                                                                                | Required                       | 60.0              |
| `operationType`                | String | Type of the HTTP operation that the reminder definition channel supports. Valid values are:<br> <ul><li>`Create`</li><li>`Update`</li></ul> <br>The default value is `Create`. | Optional                       | 60.0              |
| `reminderDefinition​ChannelId` | String | ID of the reminder definition channel that’s used to send the reminder.                                                                                                        | Required to update a reminder. | 60.0              |
| `templateId`                   | String | ID of the messaging template that's used to send the reminder.                                                                                                                 | Required to create a reminder. | 60.0              |
| `sendFrom`                     | String | Email address that’s used to send the reminder.                                                                                                                                | Required                       | 60.0              |
