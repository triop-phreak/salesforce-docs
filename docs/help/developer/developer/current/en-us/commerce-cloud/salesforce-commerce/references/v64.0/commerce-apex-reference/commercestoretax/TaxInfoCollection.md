---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4495a8bb10b193b9f2893ee47e852d83ccb0bda56bc2650c92b57d296eaf2051
title: commercestoretax.TaxInfoCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v64.0/commerce-apex-reference/commercestoretax/TaxInfoCollection.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxInfoCollection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f3118c7372db62a5d97b86dcb0ab18842a4d015b851ab34dc27f9ce0ce4fe71
products:
  - B2B Commerce
---
# commercestoretax.TaxInfoCollection

Collection wrapper class for [commercestoretax.TaxInfo](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxInfo.md) List

## Methods

### `global TaxInfo get(Integer index)`

Returns the list element stored at the specified index. return [commercestoretax.TaxInfo](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/TaxInfo.md)

### `global Iterator<TaxInfo> iterator()`

Returns an instance of an iterator for this list.

#### Returns

| Type                | Description |
| ------------------- | ----------- |
| `Iterator<TaxInfo>` |             |

### `global Integer indexOf(TaxInfo taxInfo)`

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
