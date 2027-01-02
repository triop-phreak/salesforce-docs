---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 341ce3a8df5a4e079bcb5fa077243b1e88003aa381b6f347ce6fe0ee8f71936c
title: WriteOffInvoiceInput Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-invoicewriteoff/writeoffinvoiceinput/apex-class-invoicewriteoff-writeoffinvoiceinput.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-invoicewriteoff-writeoffinvoiceinput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b458585693679f31bed297d1aae852015852e90ff735d18bcafae812c3de5ae
products:
  - Revenue Cloud
---

# WriteOffInvoiceInput Class

Contains invoice details that are used for the request to write off an invoice.

## Namespace

[InvoiceWriteOff](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-invoicewriteoff.md)

-   **[WriteOffInvoiceInput Constructors](#writeoffinvoiceinput-constructors)**  


    Learn more about the constructors available with the WriteOffInvoiceInput class.

-   **[WriteOffInvoiceInput Properties](#writeoffinvoiceinput-properties)**  


    Learn more about the properties available with the WriteOffInvoiceInput class.


## WriteOffInvoiceInput Constructors

Learn more about the constructors available with the WriteOffInvoiceInput class.

The `WriteOffInvoiceInput` class includes these constructors.

-   **[WriteOffInvoiceInput(invoiceId, reasonCode, reason)](#writeoffinvoiceinputinvoiceid-reasoncode-reason)**  


    Initializes the WriteOffInvoiceInput class that stores the invoice details and reason for writing off invoices.

-   **[WriteOffInvoiceInput()](#writeoffinvoiceinput)**  


    Initializes the WriteOffInvoiceInput class.


### `WriteOffInvoiceInput(invoiceId, reasonCode, reason)`

Initializes the WriteOffInvoiceInput class that stores the invoice details and reason for writing off invoices.

#### Signature

`public WriteOffInvoiceInput(String invoiceId, String reasonCode, String reason)`



#### Parameters

**_invoiceId_**

Type: String

ID of the invoice record that you want to write off.

**_reasonCode_**

Type: String

Code that categorizes the write-off reason. For example, if the reason for the invoice write-off is a disputed amount, the reason code can be Disputed Amount (DA).

**_reason_**

Type: String

Reason for writing off invoices.

### `WriteOffInvoiceInput()`

Initializes the WriteOffInvoiceInput class.

#### Signature

`public WriteOffInvoiceInput()`



## WriteOffInvoiceInput Properties

Learn more about the properties available with the WriteOffInvoiceInput class.

The `WriteOffInvoiceInput` class includes these properties.

-   **[invoiceId](#invoiceid)**  


    Sets the ID of the invoice record that must be written off.

-   **[reason](#reason)**  


    Sets the reason for writing off invoices.

-   **[reasonCode](#reasoncode)**  


    Sets the code that categorizes the write-off reason.


### `invoiceId`

Sets the ID of the invoice record that must be written off.

#### Signature

`public String invoiceId {get; set;}`



#### Property Value

Type: String

### `reason`

Sets the reason for writing off invoices.

#### Signature

`public String reason {get; set;}`



#### Property Value

Type: String

### `reasonCode`

Sets the code that categorizes the write-off reason.

#### Signature

`public String reasonCode {get; set;}`



#### Property Value

Type: String

