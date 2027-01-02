---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88cd5d4d68c164c15effe67a90d1925851bd6f6922a59c2726047219340eedd6
title: CartExtension.CartDeliveryGroupList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/cartextension/CartDeliveryGroupList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c70ffa292f329ff21e09c9e7fbeaf40b323181c478a1f8b908143047d97b527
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
