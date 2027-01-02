---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2176808f04790cc635d52777f4bca9a5bafdac5aa16d95fa0155bbbf031d7e11
title: Record Alerts (Financial Accounts)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/connect-resources-get-financial-account-alerts.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-get-financial-account-alerts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ba87d0b119df68530392e30831365192cc4bed0edb361d3f1225f3712de724a
products:
  - Financial Services
---

# Record Alerts (Financial Accounts)

Retrieve a list of active record alerts on financial accounts.

The following is a list of alerts retrieved for a financial account:

-   Alerts for the specified financial account.
-   Alerts on financial transactions that are related to the financial account.

## Resource


```nolang
/financialservices/recordalerts/financialaccount/${financialAccountId}
```

## Resource Examples


```nolang
https://{yourInstance}.SALESFORCE.COM/services/data/V_XX.X/financialservices
/recordalerts/financialaccount/a0URO000000Ccbz2AC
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
      "description" : "Alert description from external source system",
      "severity" : "Test",
      "source" : "External",
      "sourceSystemId" : "sourceSystemId",
      "subject" : "Test external subject",
      "whatId" : "a0URO000000Ccbz2AC"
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
      "description" : "abc",
      "effectiveDate" : "2021-11-11T20:40:06.000Z",
      "id" : "0qZRO000000000Q",
      "parentId" : "a0URO000000Ccbz",
      "recordAlertCategoryName" : "Fraud",
      "severity" : "Error",
      "source" : "Internal",
      "subject" : "Alert on FAT1",
      "validUntilDate" : "2022-03-10T20:00:00.000Z",
      "whatId" : "a0TRO000000DrWJ"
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
      "description" : "Unauthorized transaction on card ending with -XXXX on Nov. 11, 2021 in Norfolk, VA",
      "effectiveDate" : "2021-11-03T19:00:00.000Z",
      "id" : "0qZRO000000003e",
      "recordAlertCategoryName" : "Fraud",
      "severity" : "Error",
      "source" : "Internal",
      "subject" : "Fraudulent Transaction",
      "validUntilDate" : "2022-11-10T20:00:00.000Z",
      "whatId" : "a0URO000000Ccbz"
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
      "description" : "Transaction has an issue",
      "effectiveDate" : "2021-11-10T21:02:48.000Z",
      "id" : "0qZRO000000000u",
      "parentId" : "a0URO000000Ccbz",
      "recordAlertCategoryName" : "Fraud",
      "severity" : "Error",
      "source" : "Internal",
      "subject" : "Transaction has an issue",
      "validUntilDate" : "2021-12-17T20:00:00.000Z",
      "whatId" : "a0TRO000000DrWO"
   } ]
}
```

