---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d4ae9149e1d78cd2a196be9f452d742a71f61ffb02c773833b539c6a14814fe
title: Internal Record Alert Actions (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/resources/record-alerts/connect-resources-internal-record-alerts-actions.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-internal-record-alerts-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a7f365235f61a57b830943a808fa967b89639000cfb6746abb2044e9aa80244
products:
  - Industry Solutions
---

# Internal Record Alert Actions (POST)

Snooze internal record alerts for a specified time period or dismiss them.

## Resource



```nolang
/recordalerts/id/${alertId}/actions
```

## Resource Examples



```nolang
https://{yourInstance}.salesforce.com/services/data/{vXX.X}/recordalerts
/id/0qZRO000000005a2AA/actions
```

{vXX.X} is the API version.

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example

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

### Properties

| Name               | Type                                                                                                            | Description                                                                                                                                                                                                                                   | Required or Optional | Available Version |
| ------------------ | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `actionName`       | String                                                                                                          | The action to perform on a record alert.<br>Possible values are:<br><ul><li>`Dismiss`—The record alert notification doesn’t appear again.</li><li>`Snooze`—The record alert notification reappears after the specified time period.</li></ul> | Required             | 54.0              |
| `actionParameters` | [Record Alert Action Parameter Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-record-alert-action-parameter-input.md)[] | Represents the parameter specified for the record alert action.                                                                                                                                                                               | Optional             | 54.0              |

## Response Body for POST

[Record Alert](https://developer.salesforce.com/docs/industries/responses/connect-responses-record-alert.md)
