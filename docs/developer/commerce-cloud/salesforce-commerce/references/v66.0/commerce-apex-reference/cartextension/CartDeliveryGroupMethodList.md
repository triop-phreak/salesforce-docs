---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 646e55ab212bf5db150b74b3611be0b29fd93760c0330f3d115c117f4cb41f1e
title: CartExtension.CartDeliveryGroupMethodList
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v66.0/commerce-apex-reference/cartextension/CartDeliveryGroupMethodList.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CartDeliveryGroupMethodList.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c11be1fc591f4544d688250efb45ab34507f4e4b7ff815ffc8577a881a00597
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
