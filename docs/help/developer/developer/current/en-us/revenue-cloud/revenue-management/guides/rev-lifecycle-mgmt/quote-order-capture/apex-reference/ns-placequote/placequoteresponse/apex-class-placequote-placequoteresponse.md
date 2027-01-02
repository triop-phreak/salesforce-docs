---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00b49cf4ebdd38c4763f198fccf25ed87e3271091578649973e99af97a993ac8
title: PlaceQuoteResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-placequote/placequoteresponse/apex-class-placequote-placequoteresponse.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-placequote-placequoteresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7da661be30a5c49d03741a7b8734ef5b8c7544fef710c4e6f73d0007244c5cf2
products:
  - Revenue Cloud
---

# PlaceQuoteResponse Class

Contains properties to hold the response to the place quote request.

## Namespace

[PlaceQuote](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-placequote.md)

## Example

```apex
PlaceQuote.PlaceQuoteResponse resp = PlaceQuote.PlaceQuoteExecutor.execute(internalEnum,graph);
```

-   **[PlaceQuoteResponse Properties](#placequoteresponse-properties)**  

    Learn more about the available properties with the `PlaceQuoteResponse` class.

## PlaceQuoteResponse Properties

Learn more about the available properties with the `PlaceQuoteResponse` class.

The `PlaceQuoteResponse` class includes these properties.

-   **[quoteId](#quoteid)**  

    Get the ID of the quote that’s created after a successful request.

-   **[requestIdentifier](#requestidentifier)**  

    Get the request ID of the process to query the asynchronous status of the Place Quote Apex API.

-   **[responseError](#responseerror)**  

    Get the list of errors encountered during the synchronous processing of the API request.

-   **[statusURL](#statusurl)**  

    Get the asynchronous status URL of the request, if available.

-   **[success](#success)**  

    Get the request status of the synchronous part of the processing.

### `quoteId`

Get the ID of the quote that’s created after a successful request.

#### Signature

`public String quoteId {get; set;}`


#### Property Value

Type: String

### `requestIdentifier`

Get the request ID of the process to query the asynchronous status of the Place Quote Apex API.

#### Signature

`public String requestIdentifier {get; set;}`


#### Property Value

Type: String

### `responseError`

Get the list of errors encountered during the synchronous processing of the API request.

#### Signature

`public List<ConnectApi.PlaceQuoteErrorResponse> responseError {get; set;}`


#### Property Value

Type: List\<ConnectApi.PlaceQuoteErrorResponse>

### `statusURL`

Get the asynchronous status URL of the request, if available.

#### Signature

`public String statusURL {get; set;}`


#### Property Value

Type: String

### `success`

Get the request status of the synchronous part of the processing.

#### Signature

`public Boolean success {get; set;}`


#### Property Value

Type: Boolean

Indicates whether the synchronous part of the processing is successful (`true`) or not (`false`).
