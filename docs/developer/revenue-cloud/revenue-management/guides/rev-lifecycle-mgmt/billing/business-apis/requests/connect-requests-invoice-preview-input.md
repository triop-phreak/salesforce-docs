---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03e9b2a41c71ad83301d090e5149af112291012c6aa6b8a4c089f912d5c53a01
title: Invoice Preview Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-invoice-preview-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-invoice-preview-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 259973f339ee30d5b7dfdb29ed938f34492f653a34c2f6050d17417f5764b96a
products:
  - Revenue Cloud
---

# Invoice Preview Input

Input representation of the details of the billing transaction that the preview invoices are generated for.

## JSON Example


```nolang
{
    "billingTransactionId": "801Z600000004LoIAI",
    "numberOfBillingPeriods": 2,
    "previewDate": "2024-12-04"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`billing​TransactionId`|String|ID of the record to generate the preview invoices for.|Required|63.0|
|`numberOf​BillingPeriods`|Integer|Number of billing periods that the invoice preview is generated for. If unspecified, the default value is `2`.|Optional|64.0|
|`preview​Date`|String|The date on which the preview invoice is generated. For the first invoice, the preview date is the target date for generating the invoice. For the second invoice, the target date is calculated based on the preview date and the minimum billing frequency of the transactions. The default value is the current date.|Optional|63.0|

