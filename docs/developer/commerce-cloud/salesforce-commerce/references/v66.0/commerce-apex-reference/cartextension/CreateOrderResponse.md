---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f4f14a6cae694fce98e4e1290cade99b4818a41a8934700dc50d99ec86fef1b
title: CartExtension.CreateOrderResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/cartextension/CreateOrderResponse.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CreateOrderResponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 127b35bab3eeb2809302135308faee5887aa7b14dc0c08f579c0ed051e7db3c1
products:
  - B2B Commerce
---
# CartExtension.CreateOrderResponse

Response object that is returned from [CheckoutCreateOrder.createOrder](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CheckoutCreateOrder.md).

## Constructors

### `global CreateOrderResponse(OrderGraph orderGraph)`

Constructor for [CartExtension.CreateOrderResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CreateOrderResponse.md). Creates new [CartExtension.CreateOrderResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CreateOrderResponse.md) object based on the [CartExtension.OrderGraph](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OrderGraph.md) object.

---

## Methods

### `global OrderGraph getOrderGraph()`

Get the [CartExtension.OrderGraph](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OrderGraph.md) object.

#### Returns

| Type         | Description                                                                              |
| ------------ | ---------------------------------------------------------------------------------------- |
| `OrderGraph` | [CartExtension.OrderGraph](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OrderGraph.md) object which contains Order related objects. |

---
