---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08aec99cb2718b5d6e176c150c02a86ec9263bde91781d561b664037058fb504
title: Record Alert Action Collection Map
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/responses/connect-responses-record-alert-action-collection-map.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-alert-action-collection-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34d39be13c04a8b8734cdde947639e84200f252439416a5195386af43d50aec9
products:
  - Industry Solutions
---

# Record Alert Action Collection Map

Output representation of the record alert bulk actions.

## JSON Example



```nolang
{
  "hasErrors": true,
  "results": {
    "0qZRO00000000B1": {
      "status": "SUCCESS",
      "recordAlertErrors": [],
      "recordAlert": {
        "actions": {
          "actionInfoCollection": [
            {
              "actionName": "snooze",
              "parameters": [
                "snoozeUntilDate"
              ]
            },
            {
              "actionName": "dismiss",
              "parameters": []
            }
          ]
        },
        "active": true,
        "description": "Alert Description",
        "effectiveDate": "2022-03-08T20:00:00.000Z",
        "id": "0qZRO00000000BO",
        "severity": "Info",
        "snoozeUntilDate": "2022-03-21T15:26:45.000Z",
        "source": "Internal",
        "subject": "Alert Subject",
        "validUntilDate": "2022-03-31T19:00:00.000Z",
        "whatId": "001RO000003NJJr"
      }
    },
    "0qZRO00000000B2": {
      "recordAlertErrors": [
        {
          "errorCode": "Internal_Error",
          "errorMessage": "Insufficient access to record"
        }
      ],
      "status": "Failure"
    },
    "0qZRO00000000B3": {
      "recordAlertErrors": [
        {
          "errorCode": "Internal_Error",
          "errorMessage": "Insufficient access to record"
        }
      ],
      "status": "Failure"
    }
  }
}
```

## Properties

| Property Name | Type                                                                                 | Description                                                                                                  | Filter Group and Version | Available Version |
| ------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `hasErrors`   | Boolean                                                                              | Indicates whether at least one of the results in the result set contains an error (`true`) or not (`false`). | Small, 55.0              | 55.0              |
| `results`     | Map\<String, [Record Alert Action](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-alert-action-output.md)> | Representation of the record alert action.                                                                   | Small, 55.0              | 55.0              |
