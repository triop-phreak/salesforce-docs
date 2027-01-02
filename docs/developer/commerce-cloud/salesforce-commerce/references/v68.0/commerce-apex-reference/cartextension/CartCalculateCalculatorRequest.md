---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d16aac3403d2ff6a0794b06c8a50b8d04017118ef711a363f7647b0278fc7020
title: virtual CartExtension.CartCalculateCalculatorRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v68.0/commerce-apex-reference/cartextension/CartCalculateCalculatorRequest.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartCalculateCalculatorRequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33dec4d743f14e7eff219f28cf79686d50c9592130db142e497a2d6931917d41
products:
  - B2B Commerce
---
# virtual CartExtension.CartCalculateCalculatorRequest

Request object that is passed into the `calculate` method of the various calculators.

## Constructors

### `global CartCalculateCalculatorRequest(Cart cart, OptionalBuyerActionDetails optionalBuyerActionDetails)`

Constructor for `CartCalculateCalculatorRequest` with a Cart and BuyerActionDetails.

#### Parameters

| Param                        | Description                                       |
| ---------------------------- | ------------------------------------------------- |
| `Cart`                       | `Cart` object to contain in the request.          |
| `OptionalBuyerActionDetails` | 'BuyerActionDetails' object to contain in request |

---

## Methods

### `global Cart getCart()`

Returns the [CartExtension.Cart](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/Cart.md) object contained in the request.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `Cart` | Cart        |

### `global OptionalBuyerActionDetails getOptionalBuyerActionDetails()`

Returns the [CartExtension.OptionalBuyerActionDetails](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OptionalBuyerActionDetails.md) object contained in the request.

#### Returns

| Type                         | Description                |
| ---------------------------- | -------------------------- |
| `OptionalBuyerActionDetails` | OptionalBuyerActionDetails |

---
