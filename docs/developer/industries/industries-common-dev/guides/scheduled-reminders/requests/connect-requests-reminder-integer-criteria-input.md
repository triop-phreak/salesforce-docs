---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e438b06a1875c5e0ec18449af081bb2431e3f6770b70430b8d05c8b7fae3e3a
title: Reminder Integer Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/requests/connect-requests-reminder-integer-criteria-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-integer-criteria-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5669df47677975758d655073fc9e85242d8b592ee7feb6cd6c98edaf1a75af06
products:
  - Industry Solutions
---

# Reminder Integer Criteria Input

Input representation of the integer criteria of a reminder.

## JSON Example

Here’s a sample of the integer type criteria to configure the reminder.



```nolang
{
  "criteria": [
    {
      "operator": "Equals",
      "field": "IntegerField",
      "fieldType": "Integer",
      "value": "10"
    }
  ]
}
```

## Properties

| Name        | Type    | Description                                                                                                                                                                                                                                                                                                 | Required or Optional | Available Version |
| ----------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `field`     | String  | Name of the criteria field of the reminder.                                                                                                                                                                                                                                                                 | Required             | 60.0              |
| `fieldType` | String  | Criteria field type of the reminder. Valid value is `Integer`.                                                                                                                                                                                                                                              | Required             | 60.0              |
| `operator`  | String  | Operator between the `field` and `value` properties within the reminder `criteria` property that’s used to configure the reminder. Valid values are:<br> <ul><li>`Equals`</li><li>`GreaterThan`</li><li>`GreaterThanOrEqualTo`</li><li>`LessThan`</li><li>`LessThanOrEqualTo`</li><li>`NotEquals`</li></ul> | Required             | 60.0              |
| `value`     | Integer | Integer value of the `field` property of the reminder criteria.                                                                                                                                                                                                                                             | Required             | 60.0              |
