---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9b5d830d20f424411ba6b5910d17950158578eb6d573284f1ccb73eb3e057e3
title: commercestoretax.CalculateTaxesRequestLineItemCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/commercestoretax/CalculateTaxesRequestLineItemCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesRequestLineItemCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb8a827e01d81dabbec6fa7ac119323b38c0651ea8ded99bda0b66de2e042954
products:
  - B2B Commerce
---
# commercestoretax.CalculateTaxesRequestLineItemCollection

Collection wrapper class for [commercestoretax.CalculateTaxesRequestLineItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesRequestLineItem.md)

## Methods

### `global CalculateTaxesRequestLineItem get(Integer index)`

Returns the list element stored at the specified index. return [commercestoretax.CalculateTaxesRequestLineItem](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/CalculateTaxesRequestLineItem.md)

### `global Iterator<CalculateTaxesRequestLineItem> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                                      | Description |
| ----------------------------------------- | ----------- |
| `Iterator<CalculateTaxesRequestLineItem>` |             |

### `global Integer indexOf(CalculateTaxesRequestLineItem lineItem)`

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

### `global Boolean equals(Object obj)`

### `global Integer hashCode()`

---
