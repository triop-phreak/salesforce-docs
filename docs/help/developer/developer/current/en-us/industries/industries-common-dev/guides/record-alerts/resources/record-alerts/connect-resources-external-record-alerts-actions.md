---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30465392df43c07758d7336559b7cdbe1dc8de7c8cd5830294e47a48d301f207
title: External Record Alert Actions (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/resources/record-alerts/connect-resources-external-record-alerts-actions.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-external-record-alerts-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac17ee51b631dea8e51ac2f6d436ea0e3c018b2fab6d7872a0e7334edfa80451
products:
  - Industry Solutions
---

# External Record Alert Actions (POST)

Snooze external record alerts that are from an external source system for a specified time period or dismiss them.

## Resource



```nolang
/recordalerts/externalId/${sourceSystemId}/actions
```

## Resource Examples



```nolang
https://{yourInstance}.salesforce.com/services/data/{vXX.X}/recordalerts
/externalId/254be9562893/actions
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
