---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a209a3b64bd3e69c16a18dcd6cd251729162317980144d121a1c9f1544097b5
title: WriteOffInvoiceResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-invoicewriteoff/writeoffinvoiceresponse/apex-class-invoicewriteoff-writeoffinvoiceresponse.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-invoicewriteoff-writeoffinvoiceresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03ddec4d1c7a602eeefff47e78515356e51532e5a8a9273161b05b60f332e3f3
products:
  - Revenue Cloud
---

# WriteOffInvoiceResponse Class

Contains properties to store the response details to the request to write off a posted invoice.

## Namespace

[InvoiceWriteOff](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-invoicewriteoff.md)

-   **[WriteOffInvoiceResponse Constructors](#writeoffinvoiceresponse-constructors)**  


    Learn more about the constructors available with the WriteOffInvoiceResponse class.

-   **[WriteOffInvoiceResponse Properties](#writeoffinvoiceresponse-properties)**  


    Learn more about the properties available with the WriteOffInvoiceResponse class.


## WriteOffInvoiceResponse Constructors

Learn more about the constructors available with the WriteOffInvoiceResponse class.

The `WriteOffInvoiceResponse` class includes these constructors.

-   **[WriteOffInvoiceResponse(errors, invoiceId, requestIdentifier, success)](#writeoffinvoiceresponseerrors-invoiceid-requestidentifier-success)**  


    Initializes the WriteOffInvoiceResponse class that stores the response details to the request to write off a posted invoice.


### `WriteOffInvoiceResponse(errors, invoiceId, requestIdentifier, success)`

Initializes the WriteOffInvoiceResponse class that stores the response details to the request to write off a posted invoice.

#### Signature

`public WriteOffInvoiceResponse(InvoiceWriteOff.WriteOffInvoiceResponseError errors, String invoiceId, String requestIdentifier, Boolean success)`



#### Parameters

**_errors_**

Type: [InvoiceWriteOff.WriteOffInvoiceResponseError](https://developer.salesforce.com/docs/revenue/revenue-management/writeoffinvoiceresponseerror/apex-class-invoicewriteoff-writeoffinvoiceresponseerror.md#writeoffinvoiceresponseerror-class)

If the request fails, this property contains a list of errors.

**_invoiceId_**

Type: String

ID of the invoice record that's written off.

**_requestIdentifier_**

Type: String

If the request is successful, this property contains an asynchronous API request identifier for an invoice ID.

**_success_**

Type: Boolean

Indicates whether the invoice write-off request was successful (`true`) or not (`false`).

## WriteOffInvoiceResponse Properties

Learn more about the properties available with the WriteOffInvoiceResponse class.

The `WriteOffInvoiceResponse` class includes these properties.

-   **[errors](#errors)**  


    Get the list of errors if the request to write off posted invoices fails.

-   **[invoiceId](#invoiceid)**  


    Get the ID of the invoice record that's written off.

-   **[requestIdentifier](#requestidentifier)**  


    Get the identifier of the asynchronous API request for an invoice ID if the request is successful.

-   **[success](#success)**  


    Get the request status of the invoice write-off request.


### `errors`

Get the list of errors if the request to write off posted invoices fails.

#### Signature

`public InvoiceWriteOff.WriteOffInvoiceResponseError errors {get; set;}`



#### Property Value

Type: [InvoiceWriteOff.WriteOffInvoiceResponseError](https://developer.salesforce.com/docs/revenue/revenue-management/writeoffinvoiceresponseerror/apex-class-invoicewriteoff-writeoffinvoiceresponseerror.md#writeoffinvoiceresponseerror-class)

### `invoiceId`

Get the ID of the invoice record that's written off.

#### Signature

`public String invoiceId {get; set;}`



#### Property Value

Type: String

### `requestIdentifier`

Get the identifier of the asynchronous API request for an invoice ID if the request is successful.

#### Signature

`public String requestIdentifier {get; set;}`



#### Property Value

Type: String

### `success`

Get the request status of the invoice write-off request.

#### Signature

`public Boolean success {get; set;}`



#### Property Value

Type: Boolean

