---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06af05c5ef00db00391172d23dc85fe7420559586432ec150f7162f103bd5f1c
title: CartExtension.CartItemPriceAdjustmentList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cartextension/CartItemPriceAdjustmentList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemPriceAdjustmentList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ed7677c242b4d408045ca8a06bccb56ee46b042f8cc08afadbe174a49ff07f6
products:
  - B2B Commerce
---
# CartExtension.CartItemPriceAdjustmentList

List of [CartExtension.CartItemPriceAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemPriceAdjustment.md) objects.

## Methods

### `global CartItemPriceAdjustment get(Integer index)`

Returns the list element stored at the specified index. return [CartExtension.CartItemPriceAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemPriceAdjustment.md)

### `global Iterator<CartItemPriceAdjustment> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                                | Description |
| ----------------------------------- | ----------- |
| `Iterator<CartItemPriceAdjustment>` |             |

### `global Integer indexOf(CartItemPriceAdjustment cartItemPriceAdjustment)`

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
