---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 864a00e9fefbf8d8cb6a32bda9a809b1de9994af82a718f9fb93ccd9a66d13eb
title: CartExtension.CartAdjustmentGroupList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v68.0/commerce-apex-reference/cartextension/CartAdjustmentGroupList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentGroupList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 75511f0413e41569fb306312f5d8634aa301d343a55d0cc8a1e2862d866f82f5
products:
  - B2B Commerce
---
# CartExtension.CartAdjustmentGroupList

List of [CartExtension.CartAdjustmentGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentGroup.md) objects.

## Methods

### `global CartAdjustmentGroup get(Integer index)`

Returns the list element stored at the specified index. return [CartExtension.CartAdjustmentGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentGroup.md)

### `global Iterator<CartAdjustmentGroup> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                            | Description |
| ------------------------------- | ----------- |
| `Iterator<CartAdjustmentGroup>` |             |

### `global Integer indexOf(CartAdjustmentGroup cartAdjustmentGroup)`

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
