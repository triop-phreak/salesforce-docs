---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79c64a99058f1010932732ba2a7a6b2c1ae378c7265f1987dd73ca45aa9cf19f
title: OrderSummaryCreation Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-ordersummarycreation-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-ordersummarycreation-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe376dcb34072ecb09d6b4174e3b2c837125e1036229fd1452f96c9fbf841ad2
products:
  - Salesforce Platform
---

# OrderSummaryCreation Class

Create Order Summaries in Order Management.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## OrderSummaryCreation Methods

These methods are for `OrderSummaryCreation`. All methods are static.

-   **[createOrderSummary(orderSummaryInput)](#createordersummaryordersummaryinput)**  


    Create an OrderSummary based on an order. That order is considered the original order for the OrderSummary. Subsequent change orders that apply to the OrderSummary are also represented as orders. You can specify whether the order is managed in Salesforce Order Management or by an external system. Most Salesforce Order Management APIs can run only on orders that it manages.


### `createOrderSummary(orderSummaryInput)`

Create an OrderSummary based on an order. That order is considered the original order for the OrderSummary. Subsequent change orders that apply to the OrderSummary are also represented as orders. You can specify whether the order is managed in Salesforce Order Management or by an external system. Most Salesforce Order Management APIs can run only on orders that it manages.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrderSummaryOutputRepresentation createOrderSummary(ConnectApi.OrderSummaryInputRepresentation orderSummaryInput)`



#### Parameters

- _orderSummaryInput_

    - : Type: [`ConnectApi.OrderSummaryInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-order-summary.md)

      Input object that wraps the ID of the source order.

#### Return Value

Type: [`ConnectApi.OrderSummaryOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-order-summary-output.md)

