---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b29ca1f59575293185f8abb625cb9cb305b3c46aed7e618231b13b625a77ee4b
title: ReturnOrder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-returnorder-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42f03286e938c31a87ecda354c5d06ecc95e91542808eaa6d98eb6aa498fc23f
products:
  - Salesforce Platform
---

# ReturnOrder Class

Process ReturnOrders in Order Management, limited to 2,000 requests per hour.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## ReturnOrder Methods

These methods are for `ReturnOrder`. All methods are static.

-   **[createReturnOrder(returnOrderInput)](#createreturnorderreturnorderinput)**  


    Create a ReturnOrder and ReturnOrderLineItems for items belonging to an OrderSummary.

-   **[returnItems(returnOrderId, returnItemsInput)](#returnitemsreturnorderid-returnitemsinput)**  


    Process ReturnOrderLineItems belonging to a ReturnOrder. Processing a ReturnOrderLineItem generates a change Order and makes that ReturnOrderLineItem read-only. The change order for a returned item or delivery charge has a positive amount and should be used to create a credit memo. The change order for a return fee has a negative amount and should be used to create an invoice. If a processed ReturnOrderLineItem has any remaining expected quantity, then the API creates a separate ReturnOrderLineItem representing that quantity.


### `createReturnOrder(returnOrderInput)`

Create a ReturnOrder and ReturnOrderLineItems for items belonging to an OrderSummary.

#### API Version

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ReturnOrderOutputRepresentation createReturnOrder(ConnectApi.ReturnOrderInputRepresentation returnOrderInput)`



#### Parameters

- _returnOrderInput_

    - : Type: [`ConnectApi.ReturnOrderInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-return-order.md)

      Data for creating a ReturnOrder and ReturnOrderLineItems.

#### Return Value

Type: [`ConnectApi.ReturnOrderOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-return-order-output.md)

**See Also**  


-   [returnItems(returnOrderId, returnItemsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md#returnitemsreturnorderid-returnitemsinput)

### `returnItems(returnOrderId, returnItemsInput)`

Process ReturnOrderLineItems belonging to a ReturnOrder. Processing a ReturnOrderLineItem generates a change Order and makes that ReturnOrderLineItem read-only. The change order for a returned item or delivery charge has a positive amount and should be used to create a credit memo. The change order for a return fee has a negative amount and should be used to create an invoice. If a processed ReturnOrderLineItem has any remaining expected quantity, then the API creates a separate ReturnOrderLineItem representing that quantity.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ReturnItemsOutputRepresentation returnItems(String returnOrderId, ConnectApi.ReturnItemsInputRepresentation returnItemsInput)`



#### Parameters

- _returnOrderId_

    - : Type: String

      ID of the ReturnOrder.

- _returnItemsInput_

    - : Type: [`ConnectApi.ReturnItemsInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-return-items.md)

      Data about products and delivery charges to return, as well as associated return fees.

#### Return Value

Type: [`ConnectApi.ReturnItemsOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-return-items-output.md)

**See Also**  


-   [createMultipleInvoices(invoicesInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#createmultipleinvoicesinvoicesinput)
-   [ensureRefundsAsync(orderSummaryId, ensureRefundsInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-ordersummary-static-methods.md#ensurerefundsasyncordersummaryid-ensurerefundsinput)

-   [createReturnOrder(returnOrderInput)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-returnorder-static-methods.md#createreturnorderreturnorderinput)

