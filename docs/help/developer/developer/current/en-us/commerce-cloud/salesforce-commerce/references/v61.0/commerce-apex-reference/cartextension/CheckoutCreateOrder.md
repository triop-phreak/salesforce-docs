---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01bacb8858b266d3c510a5da388e8ab0a18dd1e661abc54a16d0327f5d06fb8f
title: virtual CartExtension.CheckoutCreateOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/CheckoutCreateOrder.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CheckoutCreateOrder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f0fbd08db7b176da81c4e5762bfe24c26ce70c4cc9100f1114a1ef4a9b4ab62
products:
  - B2B Commerce
---
# virtual CartExtension.CheckoutCreateOrder

CheckoutCreateOrder class is the extension point which will be invoked by the connect Checkout
Place Order API when converting the cart to an order.

## Constructors

### `global CheckoutCreateOrder()`

Default constructor

---

## Methods

### `global virtual CreateOrderResponse createOrder(CreateOrderRequest request)`

Creates an [CartExtension.OrderGraph](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OrderGraph.md) from the cart. Can be overridden with custom logic. To access the default implementation in the extended class, call `super.createOrder()`.

#### Parameters

| Param     | Description                                                               |
| --------- | ------------------------------------------------------------------------- |
| `request` | the [CartExtension.CreateOrderRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CreateOrderRequest.md) to act on |

#### Returns

| Type                  | Description                                                                                                                                   |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `CreateOrderResponse` | the [CartExtension.CreateOrderResponse](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CreateOrderResponse.md) object which contains an [CartExtension.OrderGraph](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OrderGraph.md) object |

---
