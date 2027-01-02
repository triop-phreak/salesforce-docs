---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8c0624c5c1ceefd9336fb6cd2f4efc82b12b32b34b1d5a8613c8a147aa48f33
title: External Record Alerts Bulk Actions (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/resources/record-alerts/connect-resources-external-bulk-alerts-actions.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-external-bulk-alerts-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ad7d381f5881a9144c8b838ac3345f2b74c349c431f13702b73069dd5f26362
products:
  - Industry Solutions
---

# External Record Alerts Bulk Actions (POST)

Snooze bulk external record alerts for a specified time period or dismiss them.

**note:** You cannot peform multiple actions on a single record alert ID.

## Resource



```nolang
/recordalerts/externalIds/actions
```

## Resource Examples



```nolang
https://{yourInstance}.salesforce.com/services/data/{vXX.X}/recordalerts
/externalIds/actions
```

{vXX.X} is the API version.

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

55.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



```nolang
{
  "actions": [
    {
      "recordAlertId": "0qZRO00000000B1",
      "actionParameters": [
        {
          "name": "snoozeUntilDate",
          "value": "2022-03-08T02:16:35.477Z"
        }
      ],
      "actionName": "snooze"
    },
    {
      "recordAlertId": "0qZRO00000000B2",
      "actionParameters": [],
      "actionName": "dismiss"
    },
    {
      "recordAlertId": "0qZRO00000000B3",
      "actionParameters": [
        {
          "name": "snoozeUntilDate",
          "value": "2022-03-08T02:16:35.477Z"
        }
      ],
      "actionName": "snooze"
    }
  ]
}
```

### Properties

| Name      | Type                                                                                        | Description                                 | Required or Optional | Available Version |
| --------- | ------------------------------------------------------------------------------------------- | ------------------------------------------- | -------------------- | ----------------- |
| `actions` | [Record Alert Action Input](https://developer.salesforce.com/docs/industries/requests/connect-requests-record-alert-action-input.md)[] | Representation of the record alert actions. | Required             | 55.0              |

## Response Body for POST

[Record Alert Action Collection Map](https://developer.salesforce.com/docs/industries/responses/connect-responses-record-alert-action-collection-map.md)
