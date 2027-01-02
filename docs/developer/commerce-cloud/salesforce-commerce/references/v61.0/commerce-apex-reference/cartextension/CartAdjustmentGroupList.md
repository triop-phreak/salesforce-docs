---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be8f545622e93419b2949e4685c83bedf3fcd9175b1ab101cafdc4785926cdcf
title: CartExtension.CartAdjustmentGroupList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/CartAdjustmentGroupList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartAdjustmentGroupList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f66bd81f4b68e5bca0a57f29d4dc7811ae0e1bd9012162d9535052e8d19e3f02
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
