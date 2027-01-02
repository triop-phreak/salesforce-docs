---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43e321150485e4fa79659d4a65dcdf7e68341ee60d3c35d00a6487d032822ea1
title: CartExtension.OptionalCartItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/cartextension/OptionalCartItem.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/OptionalCartItem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 046a2383d8112cee0e722bbf656bdbfc9bdb66ec77ec016c3b6602391b736497
products:
  - B2B Commerce
---
# CartExtension.OptionalCartItem

This object may provide information about a specific [CartExtension.CartItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.md).

## Methods

### `global static OptionalCartItem of(CartItem cartItem)`

Set specified CartItem

#### Returns

| Type               | Description      |
| ------------------ | ---------------- |
| `OptionalCartItem` | OptionalCartItem |

### `global static OptionalCartItem empty()`

Set empty CartItem

#### Returns

| Type               | Description      |
| ------------------ | ---------------- |
| `OptionalCartItem` | OptionalCartItem |

### `global CartItem get()`

Get CartItem

#### Returns

| Type       | Description |
| ---------- | ----------- |
| `CartItem` | CartItem    |

#### Throws

| Exception                     | Description                                                             |
| ----------------------------- | ----------------------------------------------------------------------- |
| `OptionalNotCheckedException` | If the `isPresent()` method was not called prior to calling this method |

### `global Boolean isPresent()`

Checks if CartItem exists (not null)

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` | Boolean     |

---
