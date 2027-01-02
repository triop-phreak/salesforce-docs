---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3d1dcf7ba0a5955ddce74e4cda9c429b7eb0acd136e80fb8b2c5cad2b25faa8
title: REST API for Converting Invoice Lines with Negative Balances
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/blng-dev-negative-il-conversion-rest.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/blng-dev-negative-il-conversion-rest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17349b637c088a38c2e529a0c28bc9cbc540aea23f7fac68fba416aa9eb645e7
products:
  - Salesforce Billing
---

# REST API for Converting Invoice Lines with Negative Balances

Use the REST API service `blng__NegativeInvoiceToCreditNoteAction` to evaluate invoices in bulk and create credit notes for each invoice containing invoice lines with negative balances.

This object is available in API version 48.0 and later.

## Supported REST HTTP Methods

**URI:** `/services/data/XX.X/actions/custom/apex/blng__NegativeInvoiceToCreditNoteAction`

**Formats:** JSON, XML

**HTTP Methods:** POST

**Authentication:** `Authorization: Bearer token`

## Parameters

### `invoiceId`

**Type:** ID

**Description:** The REST service evaluates this invoice for invoice lines with a negative balance. For each invoice, it creates a credit note containing one credit note line for each negative invoice line, unless an error occurs during credit note line creation. If even one of the `-ve` invoice line conversions errors out, all of them fail. No partial conversion can occur.

Each credit note line has a balance that’s the positive equivalent of the corresponding negative invoice line. The credit note lines are unallocated, so users must manually allocate them as needed.

## Response Body

### `invoiceId`

**Type:** String

**Description:** The invoice that the REST service evaluated.

### `isSuccess`

**Type:** Boolean

**Description:** Indicates whether the invoice was successfully evaluated (`True`) or could not be evaluated (`False`).

### `errorMessage`

**Type:** String

**Description:** Error message indicating why the REST service couldn’t convert any negative invoice lines on the provided invoice. For example, the invoice did not have any negative invoice lines.

## Samples

**Sample Request Body**

This payload passes two invoice IDs to the negative invoice line conversion service.


```nolang
{
"inputs":[
        {
            "invoiceId":"a1oS0000001NEixIAG"
        },
        {
            "invoiceId":"a1oS0000001NEixIAE"
        }
    ]
}
```

**Sample Response Body**

In this case, we receive a response with one error because the sample payload contained an invoice that didn’t have any negative invoice lines.


```nolang
[
    {
        "actionName" : "blng__NegativeInvoiceToCreditNoteAction",
        "errors" : null,
        "isSuccess" : true,
        "outputValues" : {
            "errorMessage" : "Null"
            "invoiceId" : "a1oS0000001NEixIAG"
            "isSuccess" : "true" 
        }
    }

 {
        "actionName" : "blng__NegativeInvoiceToCreditNoteAction",
        "errors" : null,
        "isSuccess" : true,
        "outputValues" : {
            "errorMessage" : "The invoice does not have any negative invoice lines."
            "invoiceId" : "a1oS0000001NEixIAE"
            "isSuccess" : "false" 
        }
    }

]
```

