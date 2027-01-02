---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85a0930c2dbcb934e65e0321990005e6ab19b65fc576010678947fc7bef3e3da
title: Reminder Logical Operation Rule Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/scheduled-reminders/requests/connect-requests-reminder-logical-operation-rule-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-logical-operation-rule-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6017e190bb5369ee6ebba585e112c5e1be59cea29d0387b7bb21e4cdcded2dc
products:
  - Industry Solutions
---

# Reminder Logical Operation Rule Input

Input representation of the logical rule that’s used to configure a reminder.

## JSON Example

Here’s a sample of the criteria logic to configure the reminder.



```nolang
{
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

| Name            | Type                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Description                                                                                                                  | Required or Optional | Available Version |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `criteria`      | [Reminder Date Criteria Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-date-criteria-input.md)[]<br>[Reminder Decimal Criteria Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-decimal-criteria-input.md)[]<br>[Reminder Integer Criteria Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-integer-criteria-input.md)[]<br>[Reminder Text Criteria Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-text-criteria-input.md)[]<br>[Reminder Boolean Criteria Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-reminder-boolean-criteria-input.md)[] | Criteria to send the reminder.                                                                                               | Required             | 60.0              |
| `criteriaLogic` | String                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Logic type between each criterion within the `criteria` property. Valid values are:<br> <ul><li>`And`</li><li>`Or`</li></ul> | Required             | 60.0              |
