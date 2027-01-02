---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fa4cfcc84ba6d06e835cfac015cf52a27c16475432d14dd9cb2837097c6d969
title: CartExtension.CartValidationOutputList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/CartValidationOutputList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartValidationOutputList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 014701083c8f94bfafd6adb45a066d94e86e9a952bb65664f767f6490866a6a1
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
