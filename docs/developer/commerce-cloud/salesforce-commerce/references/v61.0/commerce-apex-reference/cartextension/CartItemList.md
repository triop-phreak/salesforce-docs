---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d12547591f7b736b021c493623ea143c76f8303cfdb2bbdc2a49cf4ee4739d8d
title: CartExtension.CartItemList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/CartItemList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c10e91a7b63d2b33d0d6765bd4d5be65c15b0796dbc2c343e30da9adcffce66
products:
  - B2B Commerce
---
# CartExtension.CartItemList

List of [CartExtension.CartItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.md) objects.

## Methods

### `global CartItem get(Integer index)`

Returns the list element stored at the specified index. return [CartExtension.CartItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItem.md)

### `global Iterator<CartItem> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                 | Description |
| -------------------- | ----------- |
| `Iterator<CartItem>` |             |

### `global Integer indexOf(CartItem cartItem)`

Returns the index of the first occurrence of the specified element in this list. If this list does not contain the element, returns -1.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global Integer size()`

_Inherited_

Returns the number of elements in the list.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global Boolean isEmpty()`

_Inherited_

Returns true if the list has zero elements.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global void add(CommerceObject commerceObject)`

_Inherited_

Adds an element to the list.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void remove(CommerceObject commerceObject)`

_Inherited_

Removes an element from the list.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void clear()`

_Inherited_

Removes all elements from a list, consequently setting the list's length to zero.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

---
