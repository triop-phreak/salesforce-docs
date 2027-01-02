---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2591b3f4e759bcecb975e85bf28b46e20349ed0661e4b86e3e27815b2a26bd02
title: PlaceOrderResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-commerceorders/placeorderresult/apex-class-commerceorders-placeorderresult.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-class-commerceorders-placeorderresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2316fbdc8e3bedcc6ba4c9ee63651d9eeb8967fa0a23e7d4e9bafd624f8bb71c
products:
  - Revenue Cloud
---

# PlaceOrderResult Class

Contains properties to hold the response to the place order request.

## Namespace

[CommerceOrders](https://developer.salesforce.com/docs/revenue/revenue-management/apex-namespace-commerceorders.md)

## Example

```apex
CommerceOrders.PlaceOrderResult resp = CommerceOrders.PlaceOrderExecutor.execute(graph,internalEnum,cEnum,cInput,catalogRatesPreference);
```

-   **[PlaceOrderResult Properties](#placeorderresult-properties)**  


    Learn more about the available properties with the `PlaceOrderResult` class.


## PlaceOrderResult Properties

Learn more about the available properties with the `PlaceOrderResult` class.

The `PlaceOrderResult` class includes these properties.

-   **[orderId](#orderid)**  


    Get the ID of the order that’s created after a successful request.

-   **[requestIdentifier](#requestidentifier)**  


    Get the request ID of the process to query the asynchronous status of the Place Order Apex API.

-   **[responseError](#responseerror)**  


    Get the list of errors encountered during the synchronous processing of the API request.

-   **[statusURL](#statusurl)**  


    Get the asynchronous status URL of the request, if available.

-   **[success](#success)**  


    Get the request status of the synchronous part of the processing.


### `orderId`

Get the ID of the order that’s created after a successful request.

#### Signature

`public String orderId {get; set;}`



#### Property Value

Type: String

### `requestIdentifier`

Get the request ID of the process to query the asynchronous status of the Place Order Apex API.

#### Signature

`public String requestIdentifier {get; set;}`



#### Property Value

Type: String

### `responseError`

Get the list of errors encountered during the synchronous processing of the API request.

#### Signature

`public List<commerceorders.PlaceOrderErrorResponse> responseError {get; set;}`



#### Property Value

Type: List\<ConnectApi.PlaceOrderErrorResponse>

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

