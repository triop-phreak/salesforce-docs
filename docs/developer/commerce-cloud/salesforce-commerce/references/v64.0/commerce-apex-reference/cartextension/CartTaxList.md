---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 313edcda9d4fc7efb3c09cdd4195352597bfe4b3dbc305d59ed1e78356c720ac
title: CartExtension.CartTaxList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/cartextension/CartTaxList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartTaxList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79edb5642599cf94b0410e9963f08f9bb364fadf9e727ec3f154f01d1fec21f7
products:
  - B2B Commerce
---
# CartExtension.CartTaxList

List of [CartExtension.CartTax](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartTax.md) objects.

## Methods

### `global CartTax get(Integer index)`

Returns the list element stored at the specified index. return [CartExtension.CartTax](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartTax.md)

### `global Iterator<CartTax> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                | Description |
| ------------------- | ----------- |
| `Iterator<CartTax>` |             |

### `global Integer indexOf(CartTax cartTax)`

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
