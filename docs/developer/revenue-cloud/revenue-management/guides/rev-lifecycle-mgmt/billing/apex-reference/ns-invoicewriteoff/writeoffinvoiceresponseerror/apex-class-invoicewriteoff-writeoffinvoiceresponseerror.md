---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6eac39ed3f8993d3dca6331fa941d91dd237a2b19d6c0cd7080d7a32c2e917f
title: WriteOffInvoiceResponseError Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-invoicewriteoff/writeoffinvoiceresponseerror/apex-class-invoicewriteoff-writeoffinvoiceresponseerror.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-invoicewriteoff-writeoffinvoiceresponseerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58c64e10db1ddb5caa30527abadd428266c613c48ea8f05c93467f83cec9af08
products:
  - Revenue Cloud
---

# WriteOffInvoiceResponseError Class

Contains properties to store the error response that's associated with a request to write off a posted invoice.

## Namespace

[InvoiceWriteOff](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-invoicewriteoff.md)

-   **[WriteOffInvoiceResponseError Constructors](#writeoffinvoiceresponseerror-constructors)**  


    Learn more about the constructors available with the WriteOffInvoiceResponseError class.

-   **[WriteOffInvoiceResponseError Properties](#writeoffinvoiceresponseerror-properties)**  


    Learn more about the properties available with the WriteOffInvoiceResponseError class.


## WriteOffInvoiceResponseError Constructors

Learn more about the constructors available with the WriteOffInvoiceResponseError class.

The `WriteOffInvoiceResponseError` class includes these constructors.

-   **[WriteOffInvoiceResponseError(errorCode, errorMessage)](#writeoffinvoiceresponseerrorerrorcode-errormessage)**  


    Initializes the WriteOffInvoiceResponseError class that stores the error response that's associated with a request to write off a posted invoice.


### `WriteOffInvoiceResponseError(errorCode, errorMessage)`

Initializes the WriteOffInvoiceResponseError class that stores the error response that's associated with a request to write off a posted invoice.

#### Signature

`public WriteOffInvoiceResponseError(String errorCode, String errorMessage)`



#### Parameters

**_errorCode_**

Type: String

Code that represents the error.

**_errorMessage_**

Type: String

Message that describes the error.

## WriteOffInvoiceResponseError Properties

Learn more about the properties available with the WriteOffInvoiceResponseError class.

The `WriteOffInvoiceResponseError` class includes these properties.

-   **[errorCode](#errorcode)**  


    Get the error code details.

-   **[errorMessage](#errormessage)**  


    Get the error message details.


### `errorCode`

Get the error code details.

#### Signature

`public String errorCode {get; set;}`



#### Property Value

Type: String

### `errorMessage`

Get the error message details.

#### Signature

`public String errorMessage {get; set;}`



#### Property Value

Type: String

