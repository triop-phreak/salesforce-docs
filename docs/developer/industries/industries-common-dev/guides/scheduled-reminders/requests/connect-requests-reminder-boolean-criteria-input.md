---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41ec43b342d85f807a4229da6a14bcf7f9b5dc5b8b466fcc7b8839fbba71aeef
title: Reminder Boolean Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/requests/connect-requests-reminder-boolean-criteria-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-boolean-criteria-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c6b3847480b87b895f68421727f45d5a3b068c242ddc40363fadbdc36160be0
products:
  - Industry Solutions
---

# Reminder Boolean Criteria Input

Input representation of the boolean criteria of a reminder.

## JSON Example

Here’s a sample of the boolean criteria to configure the reminder.



```nolang
{
  "criteria": [
    {
      "operator": "Equals",
      "field": "isTrue",
      "fieldType": "Boolean",
      "value": "1"
    }
  ]
}
```

## Properties

| Name        | Type    | Description                                                                                                                                                                                             | Required or Optional | Available Version |
| ----------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `field`     | String  | Name of the criteria field of the reminder.                                                                                                                                                             | Required             | 60.0              |
| `fieldType` | String  | Type of the criteria field of the reminder. Valid value is `Boolean`.                                                                                                                                   | Required             | 60.0              |
| `operator`  | String  | Operator between the `field` and `value` properties within the reminder `criteria` property that’s used to configure the reminder. Valid values are:<br> <ul><li>`Equals`</li><li>`NotEquals`</li></ul> | Required             | 60.0              |
| `value`     | Boolean | Boolean value in the criteria `field` property of the reminder.                                                                                                                                         | Required             | 60.0              |
