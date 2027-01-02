---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05939460af1664204b1d5bd9312e57774843159312f75bb3d94841f55b57e9c3
title: FulfillmentOrder Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-fulfillmentorder-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-fulfillmentorder-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef49b64f16ffe02540a04806dfd733eb82358ed7384b393abc62297aa2f09254
products:
  - Salesforce Platform
---

# FulfillmentOrder Class

Fulfill orders in Order Management.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## FulfillmentOrder Methods

These methods are for `FulfillmentOrder`. All methods are static.

-   **[cancelFulfillmentOrderLineItems(fulfillmentOrderId, cancelFulfillmentOrderLineItemsInput)](#cancelfulfillmentorderlineitemsfulfillmentorderid-cancelfulfillmentorderlineitemsinput)**  


    Cancel FulfillmentOrderLineItems from a FulfillmentOrder. This action doesn’t cancel the associated OrderItemSummaries, so reallocate the canceled quantities to a new FulfillmentOrder.

-   **[createFulfillmentOrders(fulfillmentOrderInput)](#createfulfillmentordersfulfillmentorderinput)**  


    Create one or more FulfillmentOrders and FulfillmentOrderLineItems for an OrderDeliveryGroupSummary, which defines a delivery method and recipient for an OrderSummary. You specify the OrderItemSummaries to allocate, which can be fulfilled from different locations. Specifying multiple fulfillment groups creates one FulfillmentOrder for each location. For each OrderItemSummary, a FulfillmentOrderLineItem is created and assigned to the corresponding FulfillmentOrder.

-   **[createInvoice(fulfillmentOrderId, invoiceInput)](#createinvoicefulfillmentorderid-invoiceinput)**  


    Create an invoice for a FulfillmentOrder that doesn’t have one.

-   **[createMultipleFulfillmentOrder(multipleFulfillmentOrderInput)](#createmultiplefulfillmentordermultiplefulfillmentorderinput)**  


    Create FulfillmentOrders for multiple OrderDeliveryGroups in a single request.

-   **[createMultipleInvoices(invoicesInput)](#createmultipleinvoicesinvoicesinput)**  


    Create Invoices for multiple FulfillmentOrders.


### `cancelFulfillmentOrderLineItems(fulfillmentOrderId, cancelFulfillmentOrderLineItemsInput)`

Cancel FulfillmentOrderLineItems from a FulfillmentOrder. This action doesn’t cancel the associated OrderItemSummaries, so reallocate the canceled quantities to a new FulfillmentOrder.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FulfillmentOrderCancelLineItemsOutputRepresentation cancelFulfillmentOrderLineItems(String fulfillmentOrderId, ConnectApi.FulfillmentOrderLineItemsToCancelInputRepresentation cancelFulfillmentOrderLineItemsInput)`



#### Parameters

- _fulfillmentOrderId_

    - : Type: String

      ID of the FulfilllmentOrder.

- _cancelFulfillmentOrderLineItemsInput_

    - : Type: [`ConnectApi.FulfillmentOrderLineItemsToCancelInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-fulfillment-order-line-items-to-cancel.md)

      List of FulfillmentOrderLineItems to cancel.

#### Return Value

Type: [`ConnectApi.FulfillmentOrderCancelLineItemsOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-fulfillment-order-cancel-line-items-output.md)

#### Example


```apex
String fulfillmentOrderId = '0a3xx0000000085AAA';
List<ConnectApi.FulfillmentOrderLineItemInputRepresentation> itemToCancelList = new List<ConnectApi.FulfillmentOrderLineItemInputRepresentation>();

for(FulfillmentOrderLineItem fulfillmentOrderLineItem : fulfillmentOrder.FulfillmentOrderLineItems){
  ConnectApi.FulfillmentOrderLineItemInputRepresentation itemToCancel = new ConnectApi.FulfillmentOrderLineItemInputRepresentation();
  itemToCancel.fulfillmentOrderLineItemId = fulfillmentOrderLineItem.Id;
  itemToCancel.quantity = 1;
  itemToCancelList.add(itemToCancel);
}

ConnectAPI.FulfillmentOrderLineItemsToCancelInputRepresentation input = new ConnectAPI.FulfillmentOrderLineItemsToCancelInputRepresentation();        
input.fulfillmentOrderLineItemsToCancel = itemToCancelList;

ConnectAPI.FulfillmentOrderCancelLineItemsOutputRepresentation result = ConnectAPI.FulfillmentOrder.cancelFulfillmentOrderLineItems(fulfillmentOrderId, input);
```

### `createFulfillmentOrders(fulfillmentOrderInput)`

Create one or more FulfillmentOrders and FulfillmentOrderLineItems for an OrderDeliveryGroupSummary, which defines a delivery method and recipient for an OrderSummary. You specify the OrderItemSummaries to allocate, which can be fulfilled from different locations. Specifying multiple fulfillment groups creates one FulfillmentOrder for each location. For each OrderItemSummary, a FulfillmentOrderLineItem is created and assigned to the corresponding FulfillmentOrder.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FulfillmentOrderOutputRepresentation createFulfillmentOrders(ConnectApi.FulfillmentOrderInputRepresentation fulfillmentOrderInput)`



#### Parameters

- _fulfillmentOrderInput_

    - : Type: [`ConnectApi.FulfillmentOrderInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-fulfillment-order.md)

      OrderItemSummaries to allocate, with location and delivery information.

#### Return Value

Type: [`ConnectApi.FulfillmentOrderOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-fulfillment-order-output.md)

#### Example


```apex
String orderSummaryId = '1Osxx0000004CCG';
String fulfillmentType = 'warehouse';

String warehouseFromLocationId = [SELECT Id from Location WHERE LocationType='Warehouse' LIMIT 1].Id;

ConnectApi.FulfillmentOrderInputRepresentation fulfillmentOrderInput = new ConnectApi.FulfillmentOrderInputRepresentation();
fulfillmentOrderInput.orderSummaryId = orderSummaryId;

List<OrderDeliveryGroupSummary> orderDeliveryGroupSummaryList = [SELECT Id FROM OrderDeliveryGroupSummary WHERE OrderSummaryId =: orderSummaryId];

for (OrderDeliveryGroupSummary orderDeliveryGroupSummary: orderDeliveryGroupSummaryList){

  fulfillmentOrderInput.orderDeliveryGroupSummaryId = orderDeliveryGroupSummary.Id;
  List<ConnectApi.FulfillmentGroupInputRepresentation> fulfillmentGroups = new List<ConnectApi.FulfillmentGroupInputRepresentation>();
  ConnectApi.FulfillmentGroupInputRepresentation fulfillmentGroup = new ConnectApi.FulfillmentGroupInputRepresentation();
  fulfillmentGroup.fulfilledFromLocationId = warehouseFromLocationId;
  fulfillmentGroup.fulfillmentType = fulfillmentType;

  List<ConnectApi.OrderItemSummaryInputRepresentation> orderItemSummaries = new List<ConnectApi.OrderItemSummaryInputRepresentation>();

  List<OrderItemSummary> orderItemSummaryList = [Select Id, quantity FROM OrderItemSummary WHERE OrderSummaryId =: orderSummaryId AND OrderDeliveryGroupSummaryId =: orderDeliveryGroupSummary.Id];
  for(OrderItemSummary orderItemSummary : orderItemSummaryList){
    ConnectApi.OrderItemSummaryInputRepresentation oisInputRepresentation = new ConnectApi.OrderItemSummaryInputRepresentation();
    oisInputRepresentation.orderItemSummaryId = orderItemSummary.Id;
    oisInputRepresentation.quantity = orderItemSummary.quantity;
    orderItemSummaries.add(oisInputRepresentation);
  }

  fulfillmentGroup.orderItemSummaries = orderItemSummaries;
  fulfillmentGroups.add(fulfillmentGroup);      
  fulfillmentOrderInput.fulfillmentGroups = fulfillmentGroups;

}

ConnectApi.FulfillmentOrderOutputRepresentation result = ConnectAPI.FulfillmentOrder.createFulfillmentOrders(fulfillmentOrderInput);
```

### `createInvoice(fulfillmentOrderId, invoiceInput)`

Create an invoice for a FulfillmentOrder that doesn’t have one.

#### API Version

48.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FulfillmentOrderInvoiceOutputRepresentation createInvoice(String fulfillmentOrderId, ConnectApi.FulfillmentOrderInvoiceInputRepresentation invoiceInput)`



#### Parameters

- _fulfillmentOrderId_

    - : Type: String

      ID of the FulfillmentOrder.

- _invoiceInput_

    - : Type: [`ConnectApi.FulfillmentOrderInvoiceInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-fulfillment-order-invoice.md)

      Required input with no data.

#### Return Value

Type: [`ConnectApi.FulfillmentOrderInvoiceOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-fulfillment-order-invoice-output.md)

#### Example


```apex
String fulfillmentOrderId = '0a3xx0000000085AAA';

ConnectApi.FulfillmentOrderInvoiceInputRepresentation input = new ConnectApi.FulfillmentOrderInvoiceInputRepresentation();
ConnectAPI.FulfillmentOrderInvoiceOutputRepresentation result = ConnectApi.FulfillmentOrder.createInvoice(fulfillmentOrderId, input);
```

### `createMultipleFulfillmentOrder(multipleFulfillmentOrderInput)`

Create FulfillmentOrders for multiple OrderDeliveryGroups in a single request.

#### API Version

50.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.MultipleFulfillmentOrderOutputRepresentation createMultipleFulfillmentOrder(ConnectApi.MultipleFulfillmentOrderInputRepresentation multipleFulfillmentOrderInput)`



#### Parameters

- _multipleFulfillmentOrderInput_

    - : Type: [`ConnectApi.MultipleFulfillmentOrderInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-multiple-fulfillment-order.md)

      Wraps a list of inputs for creating fulfillment orders.

#### Return Value

Type: [`ConnectApi.MultipleFulfillmentOrderOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-multiple-fulfillment-order-output.md)

### `createMultipleInvoices(invoicesInput)`

Create Invoices for multiple FulfillmentOrders.

#### API Version

52.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.MultipleFulfillmentOrderInvoicesOutputRepresentation createMultipleInvoices(ConnectApi.MultipleFulfillmentOrderInvoicesInputRepresentation invoicesInput)`



#### Parameters

- _invoicesInput_

    - : Type: [`ConnectApi.MultipleFulfillmentOrderInvoicesInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-multiple-fulfillment-order-invoices.md)

      The FulfillmentOrders to create Invoices for.

#### Return Value

Type: [`ConnectApi.MultipleFulfillmentOrderInvoicesOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-multiple-fulfillment-order-invoices-output.md)

