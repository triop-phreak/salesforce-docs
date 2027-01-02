---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db590a04cb43f1ab4cd4738ca3aba2a94edbc209af706c53bc5ea4919c827395
title: CartExtension.CartTaxList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/CartTaxList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartTaxList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d8054ea7bd9a6dd72c52e81f33ba5b7b6b339409870695ac60804c2e40bc3ce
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
