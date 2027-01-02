---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b620e457bef256636f92e6cc5cca73fc28b48ac1f399952b67f0ca105868f03
title: Record Alerts (Person Accounts)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-get-person-account-alerts.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-get-person-account-alerts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdef39c368beee132918a55495a9ef8c985664ecc28f9928a11f81bf0db2631e
products:
  - Financial Services
---

# Record Alerts (Person Accounts)

Retrieve a list of active record alerts on person accounts.

The following is a list of alerts retrieved for a person account:

-   Alerts for the specified person account.
-   Alerts for the financial accounts owned by the person.
-   Alerts on financial transactions that are related to the financial accounts.

## Resource


```nolang
/financialservices/recordalerts/person/${personId}
```

## Resource Examples


```nolang
https://{yourInstance}.SALESFORCE.COM/services/data/V_XX.X/financialservices
/recordalerts/person/001RO000002Kn4BYAS
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

54.0

## Requires Chatter

No

## HTTP Methods

GET

## Response Body for GET

[Record Alert Collection](https://developer.salesforce.com/docs/industries/industries/responses/connect-responses-record-alert-collection.md)

## JSON Example of Response Body


```nolang
{
   "recordAlerts" : [ {
      "actions" : {
      "actionInfoCollection" : [ {
        "actionName" : "dismiss",
        "parameters" : [ ]
      }, {
        "actionName" : "snooze",
        "parameters" : [ "effectiveDate" ]
      } ]
      },
      "description" : "Alert description from an external source system",
      "severity" : "Test",
      "source" : "External",
      "sourceSystemId" : "sourceSystemId",
      "subject" : "foo apex subject",
      "whatId" : "001RO000002Kn4BYAS"
   }, {
      "actions" : {
        "actionInfoCollection" : [ {
          "actionName" : "dismiss",
          "parameters" : [ ]
        }, {
          "actionName" : "snooze",
          "parameters" : [ "effectiveDate" ]
        } ]
      },
      "active" : true,
      "description" : "Unauthorized transaction on card",
      "effectiveDate" : "2021-11-10T20:00:00.000Z",
      "id" : "0qZRO000000003Z",
      "recordAlertCategoryName" : "Fraud",
      "severity" : "Error",
      "source" : "Internal",
      "subject" : "Fraud Transaction 3",
      "validUntilDate" : "2022-11-10T20:00:00.000Z",
      "whatId" : "001RO000002Kn4B"
   }, {
      "actions" : {
        "actionInfoCollection" : [ {
          "actionName" : "dismiss",
          "parameters" : [ ]
        }, {
          "actionName" : "snooze",
          "parameters" : [ "effectiveDate" ]
        } ]
      },
      "active" : true,
      "description" : "Your card was used in a fraudulent transaction on 11/4/2021",
      "effectiveDate" : "2021-11-10T20:00:00.000Z",
      "id" : "0qZRO000000003K",
      "recordAlertCategoryName" : "Fraud",
      "severity" : "Error",
      "source" : "Internal",
      "subject" : "Fraud Transaction Alert",
      "validUntilDate" : "2022-11-04T19:00:00.000Z",
      "whatId" : "001RO000002Kn4B"
   } ]
}
```

