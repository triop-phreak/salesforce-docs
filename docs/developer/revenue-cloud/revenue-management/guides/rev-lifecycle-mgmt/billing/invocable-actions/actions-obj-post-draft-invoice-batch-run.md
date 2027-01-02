---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee035f03a50bc0d8eb249eb352580b5c53f2e1f12ec5d81f2f87e65e7063236f
title: Post Draft Invoice Batch Run Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-post-draft-invoice-batch-run.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-post-draft-invoice-batch-run.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aa0e460752085431e23a9701131a9e61d0eaac3a33582a4ae5a4d179de0b6d0
products:
  - Revenue Cloud
---

# Post Draft Invoice Batch Run Action

Update the status of a batch of invoices from `Draft` to `Posted` for a credit memo application.

This action uses the ID of the invoice batch run record to find draft invoices from the batch and to post the draft invoices to an invoice record. This action is available in API version 62.0 and later.

## Special Access Rules

The Post Draft Invoice Batch Run action is available in Enterprise, Unlimited, and Developer Editions where Billing is enabled. To use this action, you need the Billing Operations User permission set.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/postDraftInvoiceBatchRun`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`invoiceBatchRunId`|string|Required. ID of the invoice batch run record that created the draft invoices.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`invBatchDraftToPostedRunId`|string|ID of the record that’s created to track the batch process of posting draft invoices. These draft invoices are associated with the parent invoice batch run record.|

## Example

**POST**

This example shows a sample request for the Post Draft Invoice Batch Run action.


```nolang
{
  "inputs": [
    {
      "invoiceBatchRunId": "5IRSG000001Az014AC"
    }
  ]
}
```

This example shows a sample response for the Post Draft Invoice Batch Run action.


```nolang
{
  "actionName": "postDraftInvoiceBatchRun",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "invBatchDraftToPostedRunId": "4sFDU00000000652AA"
  }
}
```

