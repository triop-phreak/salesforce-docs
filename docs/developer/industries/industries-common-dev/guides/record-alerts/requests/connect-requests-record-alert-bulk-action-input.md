---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 171d1825bf6c353bcd286ff96d618da3263be0ae2989826d635176a128f15ca0
title: Record Alert Bulk Action Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/requests/connect-requests-record-alert-bulk-action-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-record-alert-bulk-action-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: db6c830450b16f31b9d485a748a55ce2708433fbee2e9e3d4e19ddc0234dedce
products:
  - Industry Solutions
---

# Record Alert Bulk Action Input

Input representation of the actions on bulk record alerts..

## Root XML tag

`RecordAlertBulkActionInputRepresentation`

## JSON Example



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

## Properties

| Name      | Type                                                                         | Description                                 | Required or Optional | Available Version |
| --------- | ---------------------------------------------------------------------------- | ------------------------------------------- | -------------------- | ----------------- |
| `actions` | [Record Alert Action Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-record-alert-action-input.md)[] | Representation of the record alert actions. | Required             | 55.0              |
