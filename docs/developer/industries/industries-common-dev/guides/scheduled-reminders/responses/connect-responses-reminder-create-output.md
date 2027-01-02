---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56d26df0b4f69cd48738a54e6c2ce10e0fae54ecf2b3ffa7933590acebfc2959
title: Reminder Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/responses/connect-responses-reminder-create-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-reminder-create-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2dff0a246c89ac531a7a3084441d9e21335ec9f93f2a5fe730f1f879cdb33526
products:
  - Industry Solutions
---

# Reminder Details

Output representation of the reminder definition request to create or update a reminder.

## JSON Example

Here’s a sample response body of a created or updated reminder definition.



```nolang
{
  "errors": [],
  "reminderDefinitionId": "17jSB00000000fx",
  "reminderDefinitionName": "Reminder-Status",
  "status": "Success",
  "warnings": []
}
```

## Properties

| Property Name             | Type     | Description                                                                                                                      | Filter Group and Version | Available Version |
| ------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `errors`                  | String[] | Errors that indicate why the request failed.                                                                                     | Small, 60.0              | 60.0              |
| `reminder​DefinitionId`   | String   | ID of the reminder definition that’s created or updated.                                                                         | Small, 60.0              | 60.0              |
| `reminder​DefinitionName` | String   | Name of the reminder definition.                                                                                                 | Small, 60.0              | 60.0              |
| `status`                  | String   | Status of the reminder definition that’s created or updated. Valid values are:<br> <ul><li>`Failure`</li><li>`Success`</li></ul> | Small, 60.0              | 60.0              |
| `warnings`                | String[] | Warnings that are shown when the request is processed.                                                                           | Small, 60.0              | 60.0              |
