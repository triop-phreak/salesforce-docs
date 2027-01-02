---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6da915480aa5602547e0ce3faf34b6357128c7f6367bba5356f34abe15464ef
title: Reminder Date Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/requests/connect-requests-reminder-date-criteria-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-date-criteria-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 303160ccc0cd525c87c2ef46037b8e0cd2844c021387075f8da3d0034250c22a
products:
  - Industry Solutions
---

# Reminder Date Criteria Input

Input representation of the date criteria of a reminder.

## JSON Example

Here’s a sample of the date criteria to configure the reminder.



```nolang
{
  "criteria": [
    {
      "operator": "Equals",
      "field": "Date",
      "fieldType": "Datetime",
      "value": "10-12-2023 9:47:56"
    }
  ]
}
```

## Properties

| Name        | Type   | Description                                                                                                                                                                                                                                                                                                 | Required or Optional | Available Version |
| ----------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `field`     | String | Name of the criteria field of the reminder.                                                                                                                                                                                                                                                                 | Required             | 60.0              |
| `fieldType` | String | Criteria field type of the reminder. Valid value is `Datetime`.                                                                                                                                                                                                                                             | Required             | 60.0              |
| `operator`  | String | Operator between the `field` and `value` properties within the reminder `criteria` property that’s used to configure the reminder. Valid values are:<br> <ul><li>`Equals`</li><li>`GreaterThan`</li><li>`GreaterThanOrEqualTo`</li><li>`LessThan`</li><li>`LessThanOrEqualTo`</li><li>`NotEquals`</li></ul> | Required             | 60.0              |
| `value`     | String | The timestamp value in the date criteria `field` property of the reminder.                                                                                                                                                                                                                                  | Required             | 60.0              |
