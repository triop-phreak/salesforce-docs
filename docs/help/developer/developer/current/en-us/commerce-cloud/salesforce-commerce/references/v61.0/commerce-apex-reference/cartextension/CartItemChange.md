---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a639c017b9d9e50d478f6ffe7d08f697aa6546d462fe5f6fb8945de44c8434f8
title: CartExtension.CartItemChange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/CartItemChange.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemChange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 610082ed5cf5c210b529a713ea8a0fd5e38a8dced3cc17c96ac0d91fac86b398
products:
  - B2B Commerce
---
# CartExtension.CartItemChange

Object that may contain data about a changed CartItem, that can be used to optimize the business logic in custom calculators.

## Constructors

### `global CartItemChange(OptionalCartItem optionalCartItem)`

Constructor for `CartItemChange' object to be used only in Apex unit test. All arguments are required.

#### Parameters

| Param              | Description               |
| ------------------ | ------------------------- |
| `OptionalCartItem` | Provides the changed item |

---

## Methods

### `global OptionalCartItem getChangedItem()`

Get the changed Cart Item

#### Returns

| Type               | Description      |
| ------------------ | ---------------- |
| `OptionalCartItem` | OptionalCartItem |

### `global Boolean isAdded()`

Checks if the Cart Item was added

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` | s Boolean   |

### `global Boolean isRemoved()`

Checks if the Cart Item was removed

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` | s Boolean   |

### `global Boolean isQuantityIncreased()`

Checks if the Cart Item quantity increased

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` | s Boolean   |

### `global Boolean isQuantityDecreased()`

Checks if the Cart Item quantity decreased

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` | s Boolean   |

---

## Classes

### Builder

Builds an instance of CartItemChange. This should only be used for Apex unit testing.

### Constructors

#### `global Builder()`

---

### Methods

#### `global Builder withChangedItem(OptionalCartItem optionalCartItem)`

#### `global Builder withAdded(boolean isAdded)`

#### `global Builder withRemoved(boolean isRemoved)`

#### `global Builder withQuantityIncreased(boolean isQuantityIncreased)`

#### `global Builder withQuantityDecreased(boolean isQuantityDecreased)`

#### `global CartItemChange build()`

---

---
