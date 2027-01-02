---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1eb8bb1256d77e5dbfa585b61fba09104d64bfa2535e3d8556f16da67c28802b
title: Reminder Decimal Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/requests/connect-requests-reminder-decimal-criteria-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-decimal-criteria-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 439ee9e9376c79e798bdbad2475fb57345b09bd365126d9c128b60ad044c1922
products:
  - Industry Solutions
---

# Reminder Decimal Criteria Input

Input representation of the decimal criteria of a reminder.

## JSON Example

Here’s a sample of the decimal type criteria to configure the reminder.



```nolang
{
  "criteria": [
    {
      "operator": "Equals",
      "field": "DecimalField",
      "fieldType": "Decimal",
      "value": "10.0"
    }
  ]
}
```

## Properties

| Name        | Type   | Description                                                                                                                                                                                                                                                                                             | Required or Optional | Available Version |
| ----------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `field`     | String | Name of the criteria field of the reminder.                                                                                                                                                                                                                                                             | Required             | 60.0              |
| `fieldType` | String | Criteria field type of the reminder. Valid value is `Decimal`.                                                                                                                                                                                                                                          | Required             | 60.0              |
| `operator`  | String | Operator between `field` and `value` properties within the reminder `criteria` property that’s used to configure the reminder. Valid values are:<br> <ul><li>`Equals`</li><li>`GreaterThan`</li><li>`GreaterThanOrEqualTo`</li><li>`LessThan`</li><li>`LessThanOrEqualTo`</li><li>`NotEquals`</li></ul> | Required             | 60.0              |
| `value`     | Double | Decimal value in the decimal criteria `field` property of the reminder.                                                                                                                                                                                                                                 | Required             | 60.0              |
