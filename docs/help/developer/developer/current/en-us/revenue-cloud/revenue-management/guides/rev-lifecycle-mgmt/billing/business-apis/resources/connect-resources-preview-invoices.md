---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10b0730d4105566c201e2a7b0147c6819e70352b8aa8cd9d6af7de2745a3547c
title: Invoice Preview (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/resources/connect-resources-preview-invoices.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-preview-invoices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d2f5124f1573dec3841a410afb109198a90f6cc496cb2f55f1766f1353c841fa
products:
  - Revenue Cloud
---

# Invoice Preview (POST)

Generate preview invoices, which includes the estimated tax amounts, for a billing transaction for the next two billing periods.

Invoice preview provides details of the upcoming invoices for orders or quotes within the system.

## Special Access Rules

You need the Billing Operations User or Billing Customer Service permission set to use this API.

See these [requirements](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_preview_procedure_plan_create.htm) to learn more about the configuration prerequisites.

## Resource


```nolang
/commerce/invoicing/invoices/collection/actions/preview
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/commerce/invoicing/invoices/collection/actions/preview
```

## Available Version

63.0

## HTTP Methods

POST

## Request Body for POST

**JSON Example**


```nolang
{
    "billingTransactionId": "801Z600000004LoIAI",
    "numberOfBillingPeriods": 2,
    "previewDate": "2024-12-04"
}
```

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`billing​TransactionId`|String|ID of the record to generate the preview invoices for.|Required|63.0|
|`numberOf​BillingPeriods`|Integer|Number of billing periods that the invoice preview is generated for. If unspecified, the default value is `2`.|Optional|64.0|
|`preview​Date`|String|The date on which the preview invoice is generated. For the first invoice, the preview date is the target date for generating the invoice. For the second invoice, the target date is calculated based on the preview date and the minimum billing frequency of the transactions. The default value is the current date.|Optional|63.0|

## Response Body for POST

[Invoice Preview](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-invoice-preview-output.md)

