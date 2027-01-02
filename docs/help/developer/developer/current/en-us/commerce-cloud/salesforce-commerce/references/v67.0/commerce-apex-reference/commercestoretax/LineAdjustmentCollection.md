---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ec8cc912803b58de4727bc2f4d0fbeceed1772dea2347e44641659798092edb
title: commercestoretax.LineAdjustmentCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v67.0/commerce-apex-reference/commercestoretax/LineAdjustmentCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/LineAdjustmentCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 620332f425141354bc70a7718d3213ac890ca1d808d5d0d6d14163004ff7d0ca
products:
  - B2B Commerce
---
# commercestoretax.LineAdjustmentCollection

Collection wrapper class for [commercestoretax.LineAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/LineAdjustment.md) wrapper

## Methods

### `global LineAdjustment get(Integer index)`

Returns the list element stored at the specified index. return [commercestoretax.LineAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/LineAdjustment.md)

### `global Iterator<LineAdjustment> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                       | Description |
| -------------------------- | ----------- |
| `Iterator<LineAdjustment>` |             |

### `global Integer indexOf(LineAdjustment lineAdjustment)`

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
