---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20b4ac7e8ff265d6b0ff85211dfbb711925e8d2ff44266329fbebee0f3ba5681
title: CartExtension.CartAdjustmentBasisList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/CartAdjustmentBasisList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentBasisList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c83d2e0560d41e00e1562dd89008eb065b5789dbc36f1899318569bb41cc4bd8
products:
  - B2B Commerce
---
# CartExtension.CartAdjustmentBasisList

List of [CartExtension.CartAdjustmentBasis](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentBasis.md) objects.

## Methods

### `global CartAdjustmentBasis get(Integer index)`

Get the list element stored at the specified index.

#### Returns

| Type                  | Description                                                   |
| --------------------- | ------------------------------------------------------------- |
| `CartAdjustmentBasis` | [CartExtension.CartAdjustmentBasis](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentBasis.md) |

### `global Iterator<CartAdjustmentBasis> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                            | Description |
| ------------------------------- | ----------- |
| `Iterator<CartAdjustmentBasis>` |             |

### `global Integer indexOf(CartAdjustmentBasis cartAdjustmentBasis)`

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
