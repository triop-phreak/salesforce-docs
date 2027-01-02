---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3737120a19f75ea3e240888cc1595932f64a520f39ad812bba89ff6155c3de15
title: CartExtension.CartItemPriceAdjustmentList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v68.0/commerce-apex-reference/cartextension/CartItemPriceAdjustmentList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartItemPriceAdjustmentList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc24fb0aba36d1557eae5ac42449d6fe34b769abc260f2b49920f25a6dd8e653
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
