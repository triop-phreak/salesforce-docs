---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b09ac3bd085867c457f33a9db0f255604a17393173e7102e7adf9c697ae75e5e
title: WriteOffInvoiceInputList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-invoicewriteoff/writeoffinvoiceinputlist/apex-class-invoicewriteoff-writeoffinvoiceinputlist.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-invoicewriteoff-writeoffinvoiceinputlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d49fdd8e2cc1e62bbc1389ca147c0bdcd674f152e5511944475bd09d673f0f2
products:
  - Revenue Cloud
---

# WriteOffInvoiceInputList Class

Contains invoice details to write off a list of posted invoices.

## Namespace

[InvoiceWriteOff](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-invoicewriteoff.md)

-   **[WriteOffInvoiceInputList Constructors](#writeoffinvoiceinputlist-constructors)**  


    Learn more about the constructors available with the WriteOffInvoiceInputList class.

-   **[WriteOffInvoiceInputList Properties](#writeoffinvoiceinputlist-properties)**  


    Learn more about the properties available with the WriteOffInvoiceInputList class.


## WriteOffInvoiceInputList Constructors

Learn more about the constructors available with the WriteOffInvoiceInputList class.

The `WriteOffInvoiceInputList` class includes these constructors.

-   **[WriteOffInvoiceInputList(writeOffInvoiceInputList)](#writeoffinvoiceinputlistwriteoffinvoiceinputlist)**  


    Initializes the WriteOffInvoiceInputList class that stores the details of invoices that you want to write off.

-   **[WriteOffInvoiceInputList()](#writeoffinvoiceinputlist)**  


    Initializes the WriteOffInvoiceInputList class.


### `WriteOffInvoiceInputList(writeOffInvoiceInputList)`

Initializes the WriteOffInvoiceInputList class that stores the details of invoices that you want to write off.

#### Signature

`public WriteOffInvoiceInputList(List<InvoiceWriteOff.WriteOffInvoiceInput> writeOffInvoiceInputList)`



#### Parameters

**_writeOffInvoiceInputList_**

Type: List\<I[nvoiceWriteOff.WriteOffInvoiceInput](https://developer.salesforce.com/docs/revenue/revenue-management/writeoffinvoiceinput/apex-class-invoicewriteoff-writeoffinvoiceinput.md#writeoffinvoiceinput-class)>

Input representation of the request to write off a list of posted invoices.

### `WriteOffInvoiceInputList()`

Initializes the WriteOffInvoiceInputList class.

#### Signature

`public WriteOffInvoiceInputList()`



## WriteOffInvoiceInputList Properties

Learn more about the properties available with the WriteOffInvoiceInputList class.

The `WriteOffInvoiceInputList` class includes these properties.

-   **[writeOffInvoiceInputList](#writeoffinvoiceinputlist)**  


    Input representation of the request to write off a list of posted invoices.


### `writeOffInvoiceInputList`

Input representation of the request to write off a list of posted invoices.

#### Signature

`public List<InvoiceWriteOff.WriteOffInvoiceInput> writeOffInvoiceInputList {get; set;}`



#### Property Value

Type: List\<[nvoiceWriteOff.WriteOffInvoiceInput](https://developer.salesforce.com/docs/revenue/revenue-management/writeoffinvoiceinput/apex-class-invoicewriteoff-writeoffinvoiceinput.md#writeoffinvoiceinput-class)>

