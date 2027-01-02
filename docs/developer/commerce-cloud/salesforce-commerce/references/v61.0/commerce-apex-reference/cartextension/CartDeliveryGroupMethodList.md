---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ccc52a7eac56747425778ac7695169348f78c201eefde068ab796e1846daac78
title: CartExtension.CartDeliveryGroupMethodList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v61.0/commerce-apex-reference/cartextension/CartDeliveryGroupMethodList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethodList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97cfd6eb6b2eb365c715a703b636597c68191760c3fe03a51b2ebeb1cb666068
products:
  - B2B Commerce
---
# CartExtension.CartDeliveryGroupMethodList

List of [CartExtension.CartDeliveryGroupMethod](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethod.md) objects.

## Methods

### `global CartDeliveryGroupMethod get(Integer index)`

Returns the list element stored at the specified index. return [CartExtension.CartDeliveryGroupMethod](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethod.md)

### `global Iterator<CartDeliveryGroupMethod> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                                | Description |
| ----------------------------------- | ----------- |
| `Iterator<CartDeliveryGroupMethod>` |             |

### `global Integer indexOf(CartDeliveryGroupMethod cartDeliveryGroupMethod)`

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
