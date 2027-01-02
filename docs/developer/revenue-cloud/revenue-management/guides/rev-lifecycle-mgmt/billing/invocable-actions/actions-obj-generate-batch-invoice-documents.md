---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42dd2b749d759630bca3f0b9576b1f50c86100d0943f53db6a45c9040095f70a
title: Generate Invoice Documents Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-generate-batch-invoice-documents.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-generate-batch-invoice-documents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8302a8d6b45ccacd636c6030e28d6ba82164342016b542abef4792d54f39baee
products:
  - Revenue Cloud
---

# Generate Invoice Documents Action

Asynchronously generate PDF documents for the invoices associated with an invoice batch run record that are in the `Draft` or `Posted` status.

This action uses the ID of the invoice batch run record to find the draft or posted invoices from the batch and to generate the PDF documents for its invoices that are in the `Draft` or `Posted` status. This action creates a DocGenerationBatchProcess record that contains the Document Generation Process and Invoice Document records for each of the invoices. This action is available in API version 63.0 and later with Revenue Cloud Billing.

## Special Access Rules

The Generate Invoice Documents action is available in Enterprise, Unlimited, and Developer Editions where Revenue Cloud Billing is enabled. The org must have Billing Docgen enabled and an active Invoice Document Template to generate PDF documents. To use this action, you need either the Billing Operations User or the Billing Admin permission set, along with the Docgen Designer and Docgen Designer Standard User permission sets.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/generateInvoiceDocuments`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`invoiceBatchRunId`|string|Required. ID of the invoice batch run record that created the draft or posted invoices.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`requestId`|string|An alphanumeric string to track the status of the document generation request.|
|`requestStatus`|boolean|Indicates whether the operation is successful (`true`) or not (`false`).|

## Example

**POST**

This example shows a sample request for the Generate Invoice Documents action.


```nolang
{
  "inputs": [
    {
      "invoiceBatchRunId": "5IRSG000001Az014AC"
    }
  ]
}
```

This example shows a sample response for the Generate Invoice Documents action.


```nolang
{
  "actionName": "generateInvoiceDocuments",
  "errors": null,
  "isSuccess": true,
  "outputValues": {
    "requestId": "4sFDU00000000652AA",
    "requestStatus": true
  }
}
```

