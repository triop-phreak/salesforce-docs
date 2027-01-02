---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5115cdc4dfe72f4cd094445e85c41519536d85931bffd2dc0a8d3269fb3efc1a
title: Record Alert Action Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/requests/connect-requests-record-alert-action-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-record-alert-action-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bd61a51d605e6f3bd0a7bde35e140f9332ae5e3b089cfb1938f2a0034bcfca8
products:
  - Industry Solutions
---

# Record Alert Action Input

Input representation of the record alert action.

## Root XML tag

`RecordAlertActionInput`

## JSON Example

Dismiss a record alert:



```nolang
{
   "actionName": "dismiss"
}
```

Snooze a record alert:



```nolang
{
   "actionParameters": [ {
      "name": "effectiveDate",
      "value": "2021-12-11T02:16:35.477Z"
   } ],
   "actionName": "snooze"
}
```

## Properties

| Name               | Type                                                                                             | Description                                                                                                                                                                                                                                   | Required or Optional | Available Version |
| ------------------ | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `actionName`       | String                                                                                           | The action to perform on a record alert.<br>Possible values are:<br><ul><li>`Dismiss`—The record alert notification doesn’t appear again.</li><li>`Snooze`—The record alert notification reappears after the specified time period.</li></ul> | Required             | 54.0              |
| `actionParameters` | [Record Alert Action Parameter Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-record-alert-action-parameter-input.md)[] | Represents the parameter specified for the record alert action.                                                                                                                                                                               | Optional             | 54.0              |
