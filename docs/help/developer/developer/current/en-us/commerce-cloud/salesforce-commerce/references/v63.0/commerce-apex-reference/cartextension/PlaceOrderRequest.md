---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0309d192b9a56068c096b7d1c739bb8acc4b17dcfa0d4b2acbf84b96e1023da8
title: CartExtension.PlaceOrderRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v63.0/commerce-apex-reference/cartextension/PlaceOrderRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PlaceOrderRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8d664dcebe1b8380cd920a24cea8d78c8579717747adeb97e87458888d43c6d
products:
  - B2B Commerce
---
# CartExtension.PlaceOrderRequest

Request object that is passed into [CartExtension.CheckoutPlaceOrder](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CheckoutPlaceOrder.md).

## Constructors

### `global PlaceOrderRequest(Cart cart)`

Constructor for [CartExtension.PlaceOrderRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/PlaceOrderRequest.md).

#### Parameters

| Param  | Description                                                       |
| ------ | ----------------------------------------------------------------- |
| `cart` | [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) object to contain in the request. |

---

## Methods

### `global Cart getCart()`

Returns the [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) object contained in the request.

#### Returns

| Type   | Description                     |
| ------ | ------------------------------- |
| `Cart` | [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) |

---
