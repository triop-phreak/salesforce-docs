---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9a48a2ba2df736c39d39a74c94b857cf32211abcd54b583a7709f564414c1c0
title: CartExtension.CartDeliveryGroupMethodAdjList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/CartDeliveryGroupMethodAdjList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethodAdjList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4587ca29b912d311028b53cca4dd28d22fa9d8d60f34bc94d52ceb55890cba35
products:
  - B2B Commerce
---
# CartExtension.CartDeliveryGroupMethodAdjList

List of [CartExtension.CartDeliveryGroupMethodAdj](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethodAdj.md) objects.

## Methods

### `global CartDeliveryGroupMethodAdj get(Integer index)`

Returns the list element stored at the specified index. return [CartExtension.CartDeliveryGroupMethodAdj](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethodAdj.md)

### `global Iterator<CartDeliveryGroupMethodAdj> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                                   | Description |
| -------------------------------------- | ----------- |
| `Iterator<CartDeliveryGroupMethodAdj>` |             |

### `global Integer indexOf(CartDeliveryGroupMethodAdj cartDeliveryGroupMethodAdjustment)`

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
