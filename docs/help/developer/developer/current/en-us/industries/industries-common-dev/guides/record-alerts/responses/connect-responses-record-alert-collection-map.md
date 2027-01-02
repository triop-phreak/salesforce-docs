---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90f877340678ac0b96dda5d094b430709dce74ae585f761d076ddae8e53d6c96
title: Record Alert Collection Map
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/record-alerts/responses/connect-responses-record-alert-collection-map.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-alert-collection-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62b0b7f363cad30fbaffcf573471a2baa391974e01b647a4f9eb959ff261ec15
products:
  - Industry Solutions
---

# Record Alert Collection Map

Output representation of the bulk record alerts request.

## JSON Example



```nolang
{
  "hasErrors": true,
  "results": {
    "001RO000003KPW0YAO": {
      "recordAlertErrors": [
        {}
      ],
      "recordAlerts": [
        {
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
          "effectiveDate": "2022-03-10T20:00:00.000Z",
          "id": "0qZRO000000008o",
          "severity": "Error",
          "snoozeUntilDate": "2022-03-12T19:09:06.000Z",
          "source": "Internal",
          "subject": "Alert Subject",
          "validUntilDate": "2022-03-30T19:00:00.000Z",
          "whatId": "001RO000003KPW0"
        }
      ],
      "status": "SUCCESS"
    },
    "001RO000003NJJrYAO": {
      "recordAlertErrors": [
        {
          "errorCode": "Apex_Execution_Error",
          "errorMessage": "Insufficient access to record"
        }
      ],
      "recordAlerts": [
        {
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
      ]
    },
    "status": "PARTIAL_SUCCESS"
  }
}
```

## Properties

| Property Name | Type                                                                                  | Description                                                                                                  | Filter Group and Version | Available Version |
| ------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `hasErrors`   | Boolean                                                                               | Indicates whether at least one of the results in the result set contains an error (`true`) or not (`false`). | Small, 55.0              | 55.0              |
| `results`     | Map\<String, [Record Alert Collection](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-record-alert-collection.md)> | Represents the collection of record alerts.                                                                  | Small, 55.0              | 55.0              |
