---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a275cf6086f9b5e9b5a93589b21e998924cac36133cee04d5418d84498c34e4
title: WriteOffInvoiceResponseList Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-invoicewriteoff/writeoffinvoiceresponselist/apex-class-invoicewriteoff-writeoffinvoiceresponselist.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-invoicewriteoff-writeoffinvoiceresponselist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be2a9ad25df60d5c9a2203a9983cdf377c14c9b3ab07c953f3d48d1a517de46e
products:
  - Revenue Cloud
---

# WriteOffInvoiceResponseList Class

Contains properties to store the response details of the list of invoices that are written off.

## Namespace

[InvoiceWriteOff](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-invoicewriteoff.md)

-   **[WriteOffInvoiceResponseList Constructors](#writeoffinvoiceresponselist-constructors)**  


    Learn more about the constructors available with the WriteOffInvoiceResponseList class.

-   **[WriteOffInvoiceResponseList Properties](#writeoffinvoiceresponselist-properties)**  


    Learn more about the properties available with the WriteOffInvoiceResponseList class.


## WriteOffInvoiceResponseList Constructors

Learn more about the constructors available with the WriteOffInvoiceResponseList class.

The `WriteOffInvoiceResponseList` class includes these constructors.

-   **[WriteOffInvoiceResponseList(writeOffInvoiceResponseList)](#writeoffinvoiceresponselistwriteoffinvoiceresponselist)**  


    Initializes the WriteOffInvoiceResponseList class that stores the response details of the list of invoices that are written off.

-   **[WriteOffInvoiceResponseList()](#writeoffinvoiceresponselist)**  


    Initializes the WriteOffInvoiceResponseList class.


### `WriteOffInvoiceResponseList(writeOffInvoiceResponseList)`

Initializes the WriteOffInvoiceResponseList class that stores the response details of the list of invoices that are written off.

#### Signature

`public WriteOffInvoiceResponseList(List<InvoiceWriteOff.WriteOffInvoiceResponse> writeOffInvoiceResponseList)`



#### Parameters

**_writeOffInvoiceResponseList_**

Type: List\<[InvoiceWriteOff.WriteOffInvoiceResponse](https://developer.salesforce.com/docs/revenue/revenue-management/writeoffinvoiceresponse/apex-class-invoicewriteoff-writeoffinvoiceresponse.md#writeoffinvoiceresponse-class)>

Details of the invoices for which the write-off process is initiated.

### `WriteOffInvoiceResponseList()`

Initializes the WriteOffInvoiceResponseList class.

#### Signature

`public WriteOffInvoiceResponseList()`



## WriteOffInvoiceResponseList Properties

Learn more about the properties available with the WriteOffInvoiceResponseList class.

The `WriteOffInvoiceResponseList` class includes these properties.

-   **[writeOffInvoiceResponseList](#writeoffinvoiceresponselist)**  


    Get the details of the invoices for which the write-off posted invoice process is initiated.


### `writeOffInvoiceResponseList`

Get the details of the invoices for which the write-off posted invoice process is initiated.

#### Signature

`public List<InvoiceWriteOff.WriteOffInvoiceResponse> writeOffInvoiceResponseList {get; set;}`



#### Property Value

Type: List\<[InvoiceWriteOff.WriteOffInvoiceResponse](https://developer.salesforce.com/docs/revenue/revenue-management/writeoffinvoiceresponse/apex-class-invoicewriteoff-writeoffinvoiceresponse.md#writeoffinvoiceresponse-class)>

