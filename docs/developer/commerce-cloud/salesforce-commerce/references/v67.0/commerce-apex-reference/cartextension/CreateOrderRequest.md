---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08882d0e94b977fe5d7880975663558597e50c5d96ebf787cb66d7940f6f9955
title: CartExtension.CreateOrderRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/cartextension/CreateOrderRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CreateOrderRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a58af4d3c219eb3a9dc58f5d969ffa6ddac7379e2723dc4ed3a067859cd7cf48
products:
  - B2B Commerce
---
# CartExtension.CreateOrderRequest

Request object that is passed into [CartExtension.CheckoutCreateOrder](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CheckoutCreateOrder.md).

## Constructors

### `global CreateOrderRequest(Cart cart, String orderReferenceNumber)`

Constructor for [CartExtension.CreateOrderRequest](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CreateOrderRequest.md).

#### Parameters

| Param                  | Description                                                                    |
| ---------------------- | ------------------------------------------------------------------------------ |
| `cart`                 | [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) object to contain in the request.              |
| `orderReferenceNumber` | Order Reference Number that is assigned to the Order. Cannot be null or empty. |

---

## Methods

### `global Cart getCart()`

Returns the [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) object contained in the request.

#### Returns

| Type   | Description                     |
| ------ | ------------------------------- |
| `Cart` | [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) |

### `global String getOrderReferenceNumber()`

Returns the orderReferenceNumber that is associated with the cart.

#### Returns

| Type     | Description          |
| -------- | -------------------- |
| `String` | OrderReferenceNumber |

---
