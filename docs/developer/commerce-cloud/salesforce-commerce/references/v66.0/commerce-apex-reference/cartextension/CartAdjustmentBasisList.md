---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f68e795bf5d9acb1f55d9c659b4b7d3eb991cf883b9221d237a6f88445efba7c
title: CartExtension.CartAdjustmentBasisList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/cartextension/CartAdjustmentBasisList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentBasisList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eaf24130d050f989b4be13ab605c486dfe9041388d3d846dabb32a9092e9994a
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
