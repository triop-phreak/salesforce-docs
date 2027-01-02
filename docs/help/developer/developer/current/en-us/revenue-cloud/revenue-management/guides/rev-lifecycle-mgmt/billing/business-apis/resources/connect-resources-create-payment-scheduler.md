---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ba9f530948adfab57322123f3e3cbb8204f4d6d860e575ae79a6733b344dac3
title: Batch Payment Scheduler (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-create-payment-scheduler.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-create-payment-scheduler.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a87ecca003ad7635775d77468bdb15207da4937f5688454f89a406328ea779e7
products:
  - Revenue Cloud
---

# Batch Payment Scheduler (POST)

Create a payment scheduler to automate and process payment runs on a recurring basis.

## Special Access Rules

You need the Payment Ops permission set to use this API.

## Resource


```nolang
/commerce/payments/payment-schedulers/
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/payments/payment-schedulers/
```

## Available Version

64.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**

**JSON Example**


```nolang
{
  "schedulerName": "Payment Scheduler",
  "startDate": "2022-01-01",
  "endDate": "2022-12-31",
  "preferredTime": "02:05:00.000",
  "frequencyCadence": "Monthly",
  "recursEveryMonthOnDay": "28",
  "criteriaMatchType": "MatchAny",
  "status": "Active",
  "filterCriteria": [
    {
      "objectName": "PaymentScheduleItem",
      "fieldName": "PaymentRunMatchingValue",
      "operation": "Equals",
      "value": "1",
      "criteriaSequence": 1
    },
    {
      "objectName": "PaymentScheduleItem",
      "fieldName": "PaymentRunMatchingValue",
      "operation": "Equals",
      "value": "2",
      "criteriaSequence": 2
    },
    {
      "objectName": "PaymentScheduleItem",
      "fieldName": "PaymentRunMatchingValue",
      "operation": "Equals",
      "value": "3",
      "criteriaSequence": 3
    }
  ]
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`criteria​MatchType`|String|Match type for the criteria of the payment scheduler. Valid values are `Match Any` or `Match None`.|Required if the `frequencyCadence` property is set to `Monthly`.|64.0|
|`endDate`|String|End date of the payment scheduler.|Required if the `frequencyCadence` property is set to `Monthly`.|64.0|
|`frequency​Cadence`|String|Frequency cadence of the payment scheduler.|Required|64.0|
|`filter​Criteria`|[Payment Run Batch Filter Criteria Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-payment-run-batch-filter-criteria-input.md)|List of criteria that are used to filter the payment run details.|Required if the `frequencyCadence` property is set to `Monthly`.|64.0|
|`preferredTime`|String|Preferred time for the payment scheduler run.|Required|64.0|
|`recursEvery​MonthOnDay`|String|Date when the payment scheduler recurs.|Required if the `frequencyCadence` property is set to `Monthly`.|64.0|
|`scheduler​Name`|String|Name of the payment scheduler.|Required|64.0|
|`startDate`|String|Start date of the payment scheduler.|Required|64.0|
|`status`|String|Status of the payment scheduler. Valid values are `Active`, `Canceled`, `Draft`, or `Inactive`.|Required|64.0|

Valid values are:

-   `Once`
-   `Daily`
-   `Weekly`
-   `Monthly`

## Response Body for POST

[Batch Payments Scheduler](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-payment-scheduler-output.md)

