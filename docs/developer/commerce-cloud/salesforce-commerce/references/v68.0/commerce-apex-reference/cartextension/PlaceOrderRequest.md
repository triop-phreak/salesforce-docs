---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82ddebf58cc283f0157c1e8b82c8a20ac6279f69f837c3afd25de9fbff0181ab
title: CartExtension.PlaceOrderRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v68.0/commerce-apex-reference/cartextension/PlaceOrderRequest.md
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
