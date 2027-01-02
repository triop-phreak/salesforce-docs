---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3d69976e0636295c9acc862e7a1590addb8661de6e48bc8087171785397e86e
title: CartExtension.CartItemAttributeList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/cartextension/CartItemAttributeList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemAttributeList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c95bf7ef6f677717613cdf3ba0692789a7dae043a057a376999fa7c75687e41c
products:
  - B2B Commerce
---
# CartExtension.CartItemAttributeList

List of [CartExtension.CartItemAttribute](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemAttribute.md) objects.

## Methods

### `global CartItemAttribute get(Integer index)`

Returns the list element stored at the specified index. return [CartExtension.CartItemAttribute](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemAttribute.md)

### `global Iterator<CartItemAttribute> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                          | Description |
| ----------------------------- | ----------- |
| `Iterator<CartItemAttribute>` |             |

### `global Integer indexOf(CartItemAttribute cartItemAttribute)`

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
