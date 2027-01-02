---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16e7fccf3ceb80ce3de56f8d8569c5910cc5fc29edde5dfbf4ccda50b7389f67
title: HarmonizeBilling Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/harmonizebilling/apex-connectapi-harmonizebilling-static-methods.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-harmonizebilling-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0a93813c6f8cb9f7d5f41a7cc76fcddf2658aa775b0af9c4e4a94c79c9ac312
products:
  - Revenue Cloud
---

# HarmonizeBilling Class

Update the status of the invoice from Draft to Posted by using the HarmonizeBilling class.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm)

## HarmonizeBilling Methods

These methods are for `HarmonizeBilling`. All methods are static.

-   **[postDraftInvoices(inputRequest)](#postdraftinvoicesinputrequest)**  


    Update the status of the invoice from Draft to Posted.


### `postDraftInvoices(inputRequest)`

Update the status of the invoice from Draft to Posted.

#### API Version

62.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RevenueAsyncRepresentation postDraftInvoices(ConnectApi.InvoiceDraftToPostedInputRequest inputRequest)`



#### Parameters

**_inputRequest_**

Type: [`ConnectApi.InvoiceDraftToPostedInputRequest`](https://developer.salesforce.com/docs/revenue/revenue-management/input-classes/apex-connectapi-input-invoice-draft-to-posted.md)

Input representation of the details of the draft invoice that’s posted.

#### Return Value

Type: [`ConnectApi.RevenueAsyncRepresentation`](https://developer.salesforce.com/docs/revenue/revenue-management/output-classes/apex-connectapi-output-revenue-async.md)

#### Usage

You need the Billing Operations User permission set to use this method.

This method calls an external tax engine to calculate taxes for the draft invoice, posts the invoice, and updates the related billing schedules and billing periods.

