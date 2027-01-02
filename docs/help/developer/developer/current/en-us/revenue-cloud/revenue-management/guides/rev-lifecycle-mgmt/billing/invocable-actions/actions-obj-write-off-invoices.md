---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71d37fac4f80a6ce0c607ea7dcbdadf6202caaddbe04488d4a4f4b234ebe2238
title: Write Off Invoices Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/invocable-actions/actions-obj-write-off-invoices.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/actions-obj-write-off-invoices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d318c171ee48d173aa458b6c902d0f9c028a5e09565a12c988f542aa1307f341
products:
  - Revenue Cloud
---

# Write Off Invoices Action

Write off partially paid or unpaid invoices to manage pending debts and to maintain accurate financial records. This action calls the Posted Invoice List Write-Off (POST) API.

This action is available in API version 64.0 and later.

## Special Access Rules

The Write Off Invoices action is available in Enterprise, Developer, and Unlimited Editions where Billing is enabled. To use this action, you need the Billing Operations User and Credit Memo Operations User permission sets.

## Supported REST HTTP Methods

**URI:** `/services/data/v68.0/actions/standard/writeOffInvoices`

**Formats:** JSON, XML

**HTTP Methods:** GET

**Authentication:** `Authorization: Bearer TOKEN`

Where TOKEN is a placeholder for your OAuth access token.

**Notes:** You can also call the associated Connect REST API endpoint or InvoiceWriteOff Apex methods. See [Posted Invoice List Write-Off (POST)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_write_off_invoices.htm) API or [InvoiceWriteOff Namespace](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_namespace_InvoiceWriteOff.htm).

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`writeOffInvoiceInputList`|Apex-defined|Required. A collection of Apex input records that contain details about the invoices to be written off. See [InvoiceWriteOff Namespace](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_namespace_InvoiceWriteOff.htm) for the list of input parameters.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`writeOffInvoiceResponseList`|Apex-defined|A collection of Apex output records that contain details about the invoices that were written off. See [InvoiceWriteOff Namespace](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/apex_namespace_InvoiceWriteOff.htm) for the list of output parameters.|

## Example

**GET**

This sample request is for the Write Off Invoices action.


```nolang
{
  "inputs": [
    {
      "apexClass": "InvoiceWriteOff__WriteOffInvoiceInputList",
      "bytelength": 0,
      "configuration": false,
      "defaultValue": null,
      "description": "A collection of Apex WriteOffInvoiceInputList records that contain details about the invoices to be written-off.",
      "label": "WriteOffInvoiceInputList",
      "maxOccurs": 1,
      "name": "writeOffInvoiceInputList",
      "picklistValues": null,
      "placeholderText": null,
      "required": true,
      "sObjectType": null,
      "setupReferenceType": null,
      "toolingType": null,
      "type": null
    }
  ]
}
```

This sample response is for the Write Off Invoices action.


```nolang
{
  "outputs": [
    {
      "additionalAttributes": null,
      "apexClass": "InvoiceWriteOff__WriteOffInvoiceResponseList",
      "description": "A collection Apex WriteOffInvoiceResponseList records that contain details about the invoices that were written off.",
      "label": "WriteOffInvoiceResponseList",
      "maxOccurs": 1,
      "name": "writeOffInvoiceResponseList",
      "picklistValues": null,
      "sobjectType": null,
      "type": null
    }
  ]
}
```

