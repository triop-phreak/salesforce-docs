---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36bc85cc0898de566aa6b0920bd6db4c2a42fd5effc6c00bdfa6b75c70ec4656
title: Reminder Text Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/requests/connect-requests-reminder-text-criteria-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-text-criteria-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 664499a8e7dbba8e8d944a83a4e8866a75f9fa758360688dca66632eff203c6a
products:
  - Industry Solutions
---

# Reminder Text Criteria Input

Input representation of the text criteria of a reminder.

## JSON Example

Here’s a sample of the text type criteria to configure the reminder.



```nolang
{
  "criteria": [
    {
      "operator": "Contains",
      "field": "TextField",
      "fieldType": "Text",
      "value": "reminder-definition"
    }
  ]
}
```

## Properties

| Name        | Type   | Description                                                                                                                                                                                                                                                        | Required or Optional | Available Version |
| ----------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------- | ----------------- |
| `field`     | String | Name of the criteria field of the reminder.                                                                                                                                                                                                                        | Required             | 60.0              |
| `fieldType` | String | Criteria field type of the reminder. Valid values are:<br> <ul><li>`Text`</li><li>`Reference`</li><li>`StaticEnum`</li></ul>                                                                                                                                       | Required             | 60.0              |
| `operator`  | String | Operator between the `field` and `value` properties within the reminder `criteria` property that’s used to configure the reminder. Valid values are:<br> <ul><li>`Contains`</li><li>`EndsWith`</li><li>`Equals`</li><li>`NotEquals`</li><li>`StartsWith`</li></ul> | Required             | 60.0              |
| `value`     | String | Value of the text criteria `field` property of the reminder.                                                                                                                                                                                                       | Required             | 60.0              |
