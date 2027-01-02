---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae24ebe4011b6ba8360b747810e4bf751a6cd084871dc6fb45f82e8814d1e7b6
title: CartExtension.CartItemList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/cartextension/CartItemList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 279c3c29c632c36f1f26b30160d26554cf0a9622e6bd2aae1ea3237533817683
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

Returns the number of elements in the list.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Integer` |             |

### `global Boolean isEmpty()`

Returns true if the list has zero elements.

#### Returns

| Type      | Description |
| --------- | ----------- |
| `Boolean` |             |

### `global void add(CommerceObject commerceObject)`

Adds an element to the list.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void remove(CommerceObject commerceObject)`

Removes an element from the list.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

### `global void clear()`

Removes all elements from a list, consequently setting the list's length to zero.

#### Returns

| Type   | Description |
| ------ | ----------- |
| `void` |             |

---
