---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b991b0cd9d7d48e1682f6202a3b78f6475b40211427049376d426e59fce1f57c
title: InvoiceWriteOff Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-invoicewriteoff/apex-namespace-invoicewriteoff.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-namespace-invoicewriteoff.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c6b5a16121587f3a56c08a1bb69032496421247353589174b44418996c990f4
products:
  - Revenue Cloud
---

# InvoiceWriteOff Namespace

Create credit memos with the total charge amount on the invoice as the write-off amount and close the invoice.

The `InvoiceWriteOff` namespace includes these classes.

## Usage

You need the Billing Operations User or Credit Memo Operations User permission set to access this namespace.

-   **[WriteOffInvoiceInput Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-invoicewriteoff/writeoffinvoiceinput/apex-class-invoicewriteoff-writeoffinvoiceinput.md#writeoffinvoiceinput-class)**  


    Contains invoice details that are used for the request to write off an invoice.

-   **[WriteOffInvoiceInputList Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-invoicewriteoff/writeoffinvoiceinputlist/apex-class-invoicewriteoff-writeoffinvoiceinputlist.md#writeoffinvoiceinputlist-class)**  


    Contains invoice details to write off a list of posted invoices.

-   **[WriteOffInvoiceResponse Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-invoicewriteoff/writeoffinvoiceresponse/apex-class-invoicewriteoff-writeoffinvoiceresponse.md#writeoffinvoiceresponse-class)**  


    Contains properties to store the response details to the request to write off a posted invoice.

-   **[WriteOffInvoiceResponseError Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-invoicewriteoff/writeoffinvoiceresponseerror/apex-class-invoicewriteoff-writeoffinvoiceresponseerror.md#writeoffinvoiceresponseerror-class)**  


    Contains properties to store the error response that's associated with a request to write off a posted invoice.

-   **[WriteOffInvoiceResponseList Class](https://developer.salesforce.com/docs/revenue/revenue-management/ns-invoicewriteoff/writeoffinvoiceresponselist/apex-class-invoicewriteoff-writeoffinvoiceresponselist.md#writeoffinvoiceresponselist-class)**  


    Contains properties to store the response details of the list of invoices that are written off.


