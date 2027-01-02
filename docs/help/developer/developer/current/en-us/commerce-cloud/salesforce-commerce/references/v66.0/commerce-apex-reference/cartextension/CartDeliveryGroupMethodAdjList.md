---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e48cb1d229be4a62461d257885d361e3f80b6d88ad25b607c8bcfef396039a3
title: CartExtension.CartDeliveryGroupMethodAdjList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/cartextension/CartDeliveryGroupMethodAdjList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethodAdjList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b1f6a65a178fd02bde6b46c221cb8c09576ae5517d969f42f030934d0dcfbc7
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
