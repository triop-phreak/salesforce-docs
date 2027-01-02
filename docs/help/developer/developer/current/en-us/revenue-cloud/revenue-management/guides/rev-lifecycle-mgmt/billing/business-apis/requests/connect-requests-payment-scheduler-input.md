---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2dce37da0e46f6de998c8815008f94eccad8941e4ea5235228d436a4eab6de0
title: Payment Batch Scheduler Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-payment-scheduler-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-payment-scheduler-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bef2ab0590fa8b2e393a514338c7efeb27385756479582aa1aee002177616021
products:
  - Revenue Cloud
---

# Payment Batch Scheduler Input

Input representation of the details of the request to create a payment scheduler. This representation sets the rules and timing for a payment scheduler, including match types, dates, frequency, and filter criteria.

## JSON Example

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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`criteria​MatchType`|String|Match type for the criteria of the payment scheduler. Valid values are `Match Any` or `Match None`.|Required if the `frequencyCadence` property is set to `Monthly`.|64.0|
|`endDate`|String|End date of the payment scheduler.|Required if the `frequencyCadence` property is set to `Monthly`.|64.0|
|`frequency​Cadence`|String|Frequency cadence of the payment scheduler.|Required|64.0|
|`filter​Criteria`|[Payment Run Batch Filter Criteria Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-payment-run-batch-filter-criteria-input.md)|List of criteria that are used to filter the payment run details.|Required if the `frequencyCadence` property is set to `Monthly`.|64.0|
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

