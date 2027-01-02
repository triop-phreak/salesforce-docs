---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb8bf460da099d86694da04e484926073578ae4cda04e66faa2e5f4910460b09
title: BatchInvoiceApplication Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/batchinvoiceapplication/apex-connectapi-batchinvoiceapplication-static-methods.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-batchinvoiceapplication-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67b5df0146191a8a81341bcbd69e3ab74dc1c2b6dd0158adc7d06ab8d231af18
products:
  - Revenue Cloud
---

# BatchInvoiceApplication Class

Update a batch of invoices from Draft to Posted status for a credit memo application. by using the BatchInvoiceApplication class.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm)

## BatchInvoiceApplication Methods

These methods are for `BatchInvoiceApplication`. All methods are static.

-   **[triggerInvoiceBatchDraftToPosted(invoiceBatchRunId)](#triggerinvoicebatchdrafttopostedinvoicebatchrunid)**  


    Update a batch of invoices from Draft to Posted status for a credit memo application.


### `triggerInvoiceBatchDraftToPosted(invoiceBatchRunId)`

Update a batch of invoices from Draft to Posted status for a credit memo application.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.InvoiceBatchDraftToPostedResult triggerInvoiceBatchDraftToPosted(String invoiceBatchRunId)`



#### Parameters

**_invoiceBatchRunId_**

Type: String

ID of the invoice batch run record that creates the draft invoices.

#### Return Value

Type: [`ConnectApi.InvoiceBatchDraftToPostedResult`](https://developer.salesforce.com/docs/revenue/revenue-management/output-classes/apex-connectapi-output-invoice-batch-draft-to-posted-output.md)

#### Usage

You need the Billing Operations User permission set to use this method.

This method posts the draft invoices and changes the status of the invoices from `Draft` to `Posted`.

