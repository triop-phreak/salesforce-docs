---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e807cd72f3fa5f59786bb321105be68734b6a79aee19fe821b007d5affaaf89
title: Internal Record Alerts Bulk Actions (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/resources/record-alerts/connect-resources-internal-bulk-alerts-actions.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-internal-bulk-alerts-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86efdd3c1f933d55b4db34164eb3721b7bd368f47dae22ff96ece33615b59ca0
products:
  - Industry Solutions
---

# Internal Record Alerts Bulk Actions (POST)

Snooze bulk internal record alerts for a specified time period or dismiss them.

**note:** You cannot peform multiple actions on a single record alert ID.

## Resource



```nolang
/recordalerts/ids/actions
```

## Resource Examples



```nolang
https://{yourInstance}.salesforce.com/services/data/{vXX.X}/recordalerts
/ids/actions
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
