---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86d60835281d4b803afe1183c1d27e4d50e1a48a460ca519f52daa9340d87269
title: CartExtension.CartValidationOutputList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/cartextension/CartValidationOutputList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartValidationOutputList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e737b741f5c457e4646711a250ed84467ca80fe4c73091745de819ed2cc025c4
products:
  - B2B Commerce
---
# CartExtension.CartValidationOutputList

List of [CartExtension.CartValidationOutput](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartValidationOutput.md) objects.

## Methods

### `global CartValidationOutput get(Integer index)`

Returns the list element stored at the specified index. return [CartExtension.CartValidationOutput](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartValidationOutput.md)

### `global Iterator<CartValidationOutput> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                             | Description |
| -------------------------------- | ----------- |
| `Iterator<CartValidationOutput>` |             |

### `global Integer indexOf(CartValidationOutput cartValidationOutput)`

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
