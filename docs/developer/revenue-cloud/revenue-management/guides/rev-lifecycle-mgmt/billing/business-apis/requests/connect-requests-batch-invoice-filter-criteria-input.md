---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28f38154322da5af887979343bc3a495907f0281088d9698fba2148516881687
title: Batch Invoice Filter Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-batch-invoice-filter-criteria-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-batch-invoice-filter-criteria-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d738e60acafe11bf0e3cceb39766faf799bfbcfe64bcd6e50b9472b86c59c69
products:
  - Revenue Cloud
---

# Batch Invoice Filter Criteria Input

Input representation of the filter criteria for an invoice batch run.

## JSON Example


```nolang
    "filterCriteria": [
        {
            "operation": "InList",
            "value": "Batch 2,Batch 3,Batch 4",
            "criteriaSequence": 1,
            "objectName": "BillingSchedule",
            "fieldName": "InvoiceRunMatchingValue"
        },
        {
            "operation": "Equals",
            "value": "001xx000003GZG5AAO",
            "criteriaSequence": 2,
            "objectName": "BillingSchedule",
            "fieldName": "BillingAccount"
        },
        {
            "operation": "Equals",
            "value": "0fwxx0000000001AAA",
            "criteriaSequence": 3,
            "objectName": "BillingScheduleGroup",
            "fieldName": "LegalEntity"
        },
        {
            "operation": "InList",
            "value": "OneTime,Recurring",
            "criteriaSequence": 4,
            "objectName": "BillingSchedule",
            "fieldName": "BillingTermUnit"
        },
        {
            "operation": "Equals",
            "value": "USD",
            "criteriaSequence": 5,
            "objectName": "BillingSchedule",
            "fieldName": "Currency_Iso_code"
        }
    ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`field​Name`|String|Name of the field that this filter is applicable for. Valid values are `Currency_Iso_code`—If multiple currencies are enabled for the org, then this value is required, `InvoiceRunMatchingValue`, `BillingAccount`, `LegalEntity`, or `BillingTermUnit`.|Required|62.0|
|`object​Name`|Object|Name of the object that the filter is applicable for. Valid values are `BillingSchedule` or `BillingScheduleGroup`.|Required|62.0|
|`operation`|String|Operation to be performed for comparison. Valid values are `Equals`; `InList`—This value supports only the `InvoiceRunMatchingValue` and `BillingTermUnit` fields with API version 62.0 and later. In addition, this value supports the `CurrencyIsoCode` field with API version 63.0 and later; or `NotEquals`.|Required|62.0|
|`value`|String|Value for the filter criteria.|Required|62.0|

