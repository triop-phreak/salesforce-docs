---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b153b50db27ba8560b8844d57f764344e278a76ff6f29fb2de3f35ca8cb3d21
title: CartExtension.OptionalCartItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/cartextension/OptionalCartItem.md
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
