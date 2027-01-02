---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71dfe627f332e372daaa486a0ed5714a343989ade0b77382f4cc04528b800eb5
title: CartExtension.OrderGraph
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/OrderGraph.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OrderGraph.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 001b9eedd15269994409d9166b12fee489818a13b76479f01794e3aa9686fbd1
products:
  - B2B Commerce
---
# CartExtension.OrderGraph

The [CartExtension.OrderGraph](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OrderGraph.md) is a collection of order related SObjects which will be used to create an order in the database.
<br />You should set the SObject fields first, then call the 'addNode' method to add the SObject to the [CartExtension.OrderGraph](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OrderGraph.md).
When a SObject is added to the OrderGraph, the Id field is automatically populated with a temporary referenceId only if the value is null.
The referenceId will be replaced with database Id when the [CartExtension.OrderGraph](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OrderGraph.md) is returned in the [CartExtension.CreateOrderResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CreateOrderResponse.md) and saved in the database.
As the referenceId is not a real database Id, you cannot invoke the ID class method with it, but you can use it to set the foreign key
value in related entities, for example: orderItem.OrderId = order.Id.
<br />Do not try to modify the referenceId value; otherwise the [CartExtension.OrderGraph](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OrderGraph.md) cannot be saved in the database.

## Constructors

### `global OrderGraph()`

Constructor for [CartExtension.OrderGraph](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OrderGraph.md) An empty order object is created in the graph. Id field is populated with a referenceId value

---

## Methods

### `global Order getOrder()`

Get the Order object.

#### Returns

| Type    | Description |
| ------- | ----------- |
| `Order` | Order       |

### `global List<OrderDeliveryGroup> getOrderDeliveryGroups()`

Get all the related OrderDeliveryGroup objects.

#### Returns

| Type                       | Description              |
| -------------------------- | ------------------------ |
| `List<OrderDeliveryGroup>` | List<OrderDeliveryGroup> |

### `global OrderGraph addNode(OrderDeliveryGroup node)`

Add an OrderDeliveryGroup object to the graph. OrderId will be set if it is null.

#### Returns

| Type         | Description |
| ------------ | ----------- |
| `OrderGraph` | OrderGraph  |

### `global List<OrderItem> getOrderItems()`

Get all the related OrderItem objects.

#### Returns

| Type              | Description     |
| ----------------- | --------------- |
| `List<OrderItem>` | List<OrderItem> |

### `global OrderGraph addNode(OrderItem node)`

Add a OrderItem object to the graph. OrderId will be set if it null.

#### Returns

| Type         | Description |
| ------------ | ----------- |
| `OrderGraph` | OrderGraph  |

### `global List<OrderDeliveryMethod> getOrderDeliveryMethods()`

Get all the related OrderDeliveryMethod objects.

#### Returns

| Type                        | Description               |
| --------------------------- | ------------------------- |
| `List<OrderDeliveryMethod>` | List<OrderDeliveryMethod> |

### `global OrderGraph addNode(OrderDeliveryMethod node)`

Add an OrderDeliveryMethod object to the graph If the Id value of the OrderDeliveryMethod node is not null, the Id value will be kept; otherwise, the id field will be populated with a referenceId.

#### Returns

| Type         | Description |
| ------------ | ----------- |
| `OrderGraph` | OrderGraph  |

### `global List<OrderAdjustmentGroup> getOrderAdjustmentGroups()`

Get all the related OrderAdjustmentGroup objects.

#### Returns

| Type                         | Description                |
| ---------------------------- | -------------------------- |
| `List<OrderAdjustmentGroup>` | List<OrderAdjustmentGroup> |

### `global OrderGraph addNode(OrderAdjustmentGroup node)`

Add a OrderAdjustmentGroup object to the graph. OrderId will be set if it is null

#### Returns

| Type         | Description |
| ------------ | ----------- |
| `OrderGraph` | OrderGraph  |

### `global List<OrderItemAdjustmentLineItem> getOrderItemAdjustmentLineItems()`

Get all the related OrderItemAdjustmentLineItem objects.

#### Returns

| Type                                | Description                       |
| ----------------------------------- | --------------------------------- |
| `List<OrderItemAdjustmentLineItem>` | List<OrderItemAdjustmentLineItem> |

### `global OrderGraph addNode(OrderItemAdjustmentLineItem node)`

Add a OrderItemAdjustmentLineItem object to the graph

#### Returns

| Type         | Description |
| ------------ | ----------- |
| `OrderGraph` | OrderGraph  |

### `global List<OrderItemTaxLineItem> getOrderItemTaxLineItems()`

Get all the related OrderItemTaxLineItem objects.

#### Returns

| Type                         | Description                |
| ---------------------------- | -------------------------- |
| `List<OrderItemTaxLineItem>` | List<OrderItemTaxLineItem> |

### `global OrderGraph addNode(OrderItemTaxLineItem node)`

Add an OrderItemTaxLineItem object to the graph

#### Returns

| Type         | Description |
| ------------ | ----------- |
| `OrderGraph` | OrderGraph  |

### `global OrderSummaryAdditionalInfo getOrderSummaryAdditionalInfo()`

Get the related OrderSummaryAdditionalInfo object, and it could be null.

#### Returns

| Type                         | Description                |
| ---------------------------- | -------------------------- |
| `OrderSummaryAdditionalInfo` | OrderSummaryAdditionalInfo |

### `global OrderGraph addNode(OrderSummaryAdditionalInfo node)`

Add an OrderSummaryAdditionalInfo object to the graph. The existing OrderSummaryAdditionalInfo object will be replaced, as only one OrderSummaryAdditionalInfo object can be associated with a [CartExtension.OrderGraph](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OrderGraph.md)

#### Returns

| Type         | Description |
| ------------ | ----------- |
| `OrderGraph` | OrderGraph  |

---
