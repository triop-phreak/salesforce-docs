---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdddd3879b6ffc3403f59c171be808e525f1fe0caeaaab5e5d4ced1af36a245e
title: PlaceSalesTransactionResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-revsalestrxn/placesalestransactionresponse/apex-class-revsalestrxn-placesalestransactionresponse.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-revsalestrxn-placesalestransactionresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf40fc07849c162c2d8e0facba85e6ed2b51ea3ceb50824a240f6c544953c0df
products:
  - Revenue Cloud
---

# PlaceSalesTransactionResponse Class

Contains properties to hold the response to the place sales transaction request.

## Namespace

[RevSalesTrxn](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-revsalestrxn.md)

## Example

```apex
RevSalesTrxn.PlaceSalesTransactionResponse resp = RevSalesTrxn.PlaceSalesTransactionExecutor.execute(graph, pricingPrefEnum, configurationExecutionEnum, new RevSalesTrxn.ConfigurationOptionsInput(), null);
```

-   **[PlaceSalesTransactionResponse Properties](#placesalestransactionresponse-properties)**  

    Learn more about the available properties with the PlaceSalesTransactionResponse class.

## PlaceSalesTransactionResponse Properties

Learn more about the available properties with the PlaceSalesTransactionResponse class.

The `PlaceSalesTransactionResponse` class includes these properties.

-   **[contextDetails](#contextdetails)**  

    Get the details of the context that’s created for the sales transaction.

-   **[errorResponse](#errorresponse)**  

    Get the list of errors encountered during the synchronous processing of the API request.

-   **[isSuccess](#issuccess)**  

    Get the request status of the synchronous part of the processing.

-   **[salesTransactionId](#salestransactionid)**  

    Get the ID of the sales transaction, such as a quote or an order.

-   **[statusUrl](#statusurl)**  

    Get the asynchronous status URL of the request, if available.

-   **[trackerId](#trackerid)**  

    Get the unique identifier assigned to a specific operation or request that's used for tracking and referencing the operation.

### `contextDetails`

Get the details of the context that’s created for the sales transaction.

#### Signature

`public ConnectApi.ContextDetails contextDetails {get; set;}`


#### Property Value

Type: ConnectApi.ContextDetails

### `errorResponse`

Get the list of errors encountered during the synchronous processing of the API request.

#### Signature

`public List<ConnectApi.PlaceSalesTransactionErrorResponse> errorResponse {get; set;}`


#### Property Value

Type: List\<ConnectApi.PlaceSalesTransactionErrorResponse>

### `isSuccess`

Get the request status of the synchronous part of the processing.

#### Signature

`public Boolean isSuccess {get; set;}`


#### Property Value

Type: Boolean

Indicates whether the synchronous part of the processing is successful (`true`) or not (`false`).

### `salesTransactionId`

Get the ID of the sales transaction, such as a quote or an order.

#### Signature

`public String salesTransactionId {get; set;}`


#### Property Value

Type: String

### `statusUrl`

Get the asynchronous status URL of the request, if available.

#### Signature

`public String statusUrl {get; set;}`


#### Property Value

Type: String

### `trackerId`

Get the unique identifier assigned to a specific operation or request that's used for tracking and referencing the operation.

#### Signature

`public String trackerId {get; set;}`


#### Property Value

Type: String
