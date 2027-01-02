---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1bde6e93cf0b34a0c95153f3bf89542f1d0d19f92f8d7b3d0d2dcc83b65fb6d
title: CartExtension.CartCalculateOrchestratorRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/cartextension/CartCalculateOrchestratorRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculateOrchestratorRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79139c8a8d7772267065e412f6f2d4383110bd458d2c5a4de0fa278ea51428be
products:
  - B2B Commerce
---
# CartExtension.CartCalculateOrchestratorRequest

Request object that is passed into `[CartExtension.CartCalculate](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculate.md).calculate()`.

## Constructors

### `global CartCalculateOrchestratorRequest(Cart cart, BuyerActionsMock buyerActions, OptionalBuyerActionDetails optionalBuyerActionDetails)`

Constructor for `CartCalculateOrchestratorRequest`.

#### Parameters

| Param                        | Description                                                    |
| ---------------------------- | -------------------------------------------------------------- |
| `cart`                       | `Cart` object to contain in the request.                       |
| `buyerActions`               | `BuyerActionsMock` object to contain in the request.           |
| `optionalBuyerActionDetails` | `OptionalBuyerActionDetails` object to contain in the request. |

---

## Methods

### `global Cart getCart()`

Returns the [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) object contained in the request.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `Cart` | Cart        |

### `global BuyerActions getBuyerActions()`

Returns the [CartExtension.BuyerActions](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/BuyerActions.md) object contained in the request.

#### Returns

| Type           | Description  |
| -------------- | ------------ |
| `BuyerActions` | BuyerActions |

### `global OptionalBuyerActionDetails getOptionalBuyerActionDetails()`

Returns the [CartExtension.OptionalBuyerActionDetails](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OptionalBuyerActionDetails.md) object contained in the request.

#### Returns

| Type                         | Description                |
| ---------------------------- | -------------------------- |
| `OptionalBuyerActionDetails` | OptionalBuyerActionDetails |

---
