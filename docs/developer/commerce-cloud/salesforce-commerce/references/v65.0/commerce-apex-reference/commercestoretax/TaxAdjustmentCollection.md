---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 801f1bd6bf43be34a10584486ebbd0ad09b111857c3ffb71bcd18f82e8cfcdd9
title: commercestoretax.TaxAdjustmentCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v65.0/commerce-apex-reference/commercestoretax/TaxAdjustmentCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxAdjustmentCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a8e8e50cb0ae46523a3a68e2590276b205395ba88049920473c5428cd9c5023
products:
  - B2B Commerce
---
# commercestoretax.TaxAdjustmentCollection

Collection wrapper class for [commercestoretax.TaxAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxAdjustment.md)

## Methods

### `global TaxAdjustment get(Integer index)`

Returns the list element stored at the specified index. return [commercestoretax.TaxAdjustment](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxAdjustment.md)

### `global Iterator<TaxAdjustment> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                      | Description |
| ------------------------- | ----------- |
| `Iterator<TaxAdjustment>` |             |

### `global Integer indexOf(TaxAdjustment taxAdjustment)`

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
