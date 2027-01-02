---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b490c7afabe4ebf0302cb75005e875b7b9ab3e4322acb4ca0f66730e36422db9
title: CartExtension.CartDeliveryGroupList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/CartDeliveryGroupList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ca988f437438c8df3d0f4b1a401ab93522c5a77ebb7451ef709df3d9634bd4d
products:
  - B2B Commerce
---
# CartExtension.CartDeliveryGroupList

List of [CartExtension.CartDeliveryGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroup.md) objects.

## Methods

### `global CartDeliveryGroup get(Integer index)`

Returns the list element stored at the specified index. return [CartExtension.CartDeliveryGroup](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroup.md)

### `global Iterator<CartDeliveryGroup> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                          | Description |
| ----------------------------- | ----------- |
| `Iterator<CartDeliveryGroup>` |             |

### `global Integer indexOf(CartDeliveryGroup cartDeliveryGroup)`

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
