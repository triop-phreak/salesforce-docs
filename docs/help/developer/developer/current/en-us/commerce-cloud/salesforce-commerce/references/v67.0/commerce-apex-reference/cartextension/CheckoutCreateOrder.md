---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c2a75fd9a18da46125c28748e20666a03a522496f0d7bea0c3a960393279839
title: virtual CartExtension.CheckoutCreateOrder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/cartextension/CheckoutCreateOrder.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CheckoutCreateOrder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ef09ea2e8d3b848e4b217f7db2f1510aa1219d118224d86282e07c2fa56c788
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

**See Also**

- [_B2B Commerce Developer Guide_: Create Order Service Extension Example](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/extension-provider-examples.html)
