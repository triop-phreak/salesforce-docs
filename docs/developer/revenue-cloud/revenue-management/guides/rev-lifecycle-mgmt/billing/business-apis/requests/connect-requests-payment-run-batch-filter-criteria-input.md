---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 323289e555637e822a0a414df0281976d4cbbc559eeeda64d534ae7dd631988b
title: Payment Run Batch Filter Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-payment-run-batch-filter-criteria-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-payment-run-batch-filter-criteria-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa2f1ca09f9f66747b7666ba2c4bb24109872989decebd46c51b3e60ebe876e9
products:
  - Revenue Cloud
---

# Payment Run Batch Filter Criteria Input

Input representation of the filter criteria for an invoice batch run. This representation covers the criteria and sequence for filtering payment run details. It specifies the field and object names, comparison operations, and values to be used for filtering.

## JSON Example


```nolang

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
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`criteriaSequence`|Integer|Sequence that's used to filter the payment run details.|Required|64.0|
|`fieldName`|String|Name of the field that this filter is applicable for. Valid value is `PaymentRunMatchingValue`.|Required|64.0|
|`objectName`|Object|Name of the object that the filter is applicable for. Valid value is `PaymentScheduleItem`.|Required|64.0|
|`operation`|String|Operation that's used for comparison. Valid values are `Equals`, `InList`, or `NotEquals`.|Required|64.0|
|`value`|String|Value that's used for the filter criteria.|Required|64.0|

